import { readFileSync } from "node:fs";
import path from "node:path";
import { prisma } from "../../lib/db";
import { EXPECTED_BEHAVIOR, REQUIREMENT_TITLE } from "../requirement";
import { sanitize } from "../sanitize";
import { invokeCodex } from "./adapter";
import { buildRepairPacket } from "./packet";
import { REPAIR_ALLOWLIST, diffHash, getChangedPaths, revertPaths, validateScope } from "./scope";

const TARGET_PATH = "lib/persistence.ts";

export type RepairSummary = {
  cycleId: string;
  repairId: string;
  attemptStatus: string;
  cycleStatus: string;
  changedFiles: string[];
  diffHash: string | null;
  note: string | null;
};

/**
 * Slice 3: turn the latest BLOCKED cycle into one constrained, allowlisted
 * repair via the coding-agent adapter. One decisioned attempt per cycle
 * (BR-005); only allowlisted files may change (BR-006); anything else is
 * reverted and the attempt is rejected. A codex tool failure/timeout is
 * retryable and does not consume the attempt.
 */
export async function runRepair(
  repoRoot: string,
  opts: { timeoutSec?: number } = {}
): Promise<RepairSummary> {
  const cycle = await prisma.verificationCycle.findFirst({
    where: { status: "BLOCKED" },
    orderBy: { createdAt: "desc" },
  });
  if (!cycle) {
    throw new Error("No BLOCKED cycle available to repair.");
  }

  const decided = await prisma.repairAttempt.findFirst({
    where: { cycleId: cycle.id, status: { in: ["applied", "rejected"] } },
  });
  if (decided) {
    throw new Error(
      `Cycle ${cycle.id} already has a completed repair attempt (${decided.status}). One attempt per cycle in V1.`
    );
  }

  const failedRun = cycle.failedRunId
    ? await prisma.kaneRun.findUnique({ where: { id: cycle.failedRunId } })
    : null;

  const currentSource = readFileSync(path.join(repoRoot, TARGET_PATH), "utf8");
  const packet = buildRepairPacket({
    requirementTitle: REQUIREMENT_TITLE,
    expectedBehavior: EXPECTED_BEHAVIOR,
    expectedValue: cycle.expectedValue,
    failure: {
      oneLiner: failedRun?.oneLiner ?? null,
      reason: failedRun?.reason ?? null,
      summary: failedRun?.summary ?? null,
      reasonCode: failedRun?.reasonCode ?? null,
    },
    targetPath: TARGET_PATH,
    currentSource,
  });

  await prisma.verificationCycle.update({ where: { id: cycle.id }, data: { status: "REPAIRING" } });

  const runDir = path.join(repoRoot, "runner", ".runs", cycle.id, "repair");
  const codex = await invokeCodex({
    prompt: packet.prompt,
    repoRoot,
    runDir,
    timeoutSec: opts.timeoutSec ?? 420,
  });

  const changed = getChangedPaths(repoRoot);
  const scope = validateScope(changed, REPAIR_ALLOWLIST);

  let attemptStatus: "applied" | "rejected" | "failed";
  let note: string | null = null;
  let hash: string | null = null;
  let changedFiles = changed.map((c) => c.path);
  let cycleStatus: string;

  if (codex.exitCode !== 0) {
    // Tool failure / timeout: retryable, does not consume the one attempt.
    attemptStatus = "failed";
    note = `codex tool failure (exit ${codex.exitCode})`;
    revertPaths(repoRoot, changed);
    changedFiles = [];
    cycleStatus = "BLOCKED";
  } else if (changed.length === 0) {
    attemptStatus = "failed";
    note = "adapter produced no source change";
    cycleStatus = "REPAIR_FAILED";
  } else if (!scope.ok) {
    attemptStatus = "rejected";
    note = `forbidden paths: ${scope.forbidden.join(", ")}`;
    revertPaths(repoRoot, changed);
    changedFiles = [];
    cycleStatus = "REPAIR_FAILED";
  } else {
    attemptStatus = "applied";
    hash = diffHash(repoRoot);
    cycleStatus = "VERIFYING";
  }

  const attempt = await prisma.repairAttempt.create({
    data: {
      cycleId: cycle.id,
      adapter: packet.adapter,
      promptHash: packet.promptHash,
      status: attemptStatus,
      changedFiles,
      summary: sanitize(codex.lastMessage),
      diffHash: hash,
      note,
    },
  });

  await prisma.verificationCycle.update({
    where: { id: cycle.id },
    data: { status: cycleStatus, repairAttemptId: attemptStatus === "applied" ? attempt.id : null },
  });

  return {
    cycleId: cycle.id,
    repairId: attempt.id,
    attemptStatus,
    cycleStatus,
    changedFiles,
    diffHash: hash,
    note,
  };
}
