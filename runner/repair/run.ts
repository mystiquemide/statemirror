import path from "node:path";
import { prisma } from "../../lib/db";
import { EXPECTED_BEHAVIOR, REQUIREMENT_TITLE } from "../requirement";
import { sanitize } from "../sanitize";
import { invokeCodex } from "./adapter";
import { buildRepairPacket } from "./packet";
import { diffHash, getChangedPaths, revertPaths, validateScope } from "./scope";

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
 * repair via the coding-agent adapter. One attempt per cycle (BR-005); only
 * allowlisted files may change (BR-006); anything else is reverted and the
 * attempt is rejected (fail closed).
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

  const existing = await prisma.repairAttempt.findFirst({ where: { cycleId: cycle.id } });
  if (existing) {
    throw new Error(
      `Cycle ${cycle.id} already has a repair attempt (${existing.status}). One attempt per cycle in V1.`
    );
  }

  const failedRun = cycle.failedRunId
    ? await prisma.kaneRun.findUnique({ where: { id: cycle.failedRunId } })
    : null;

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
  });

  await prisma.verificationCycle.update({
    where: { id: cycle.id },
    data: { status: "REPAIRING" },
  });

  const runDir = path.join(repoRoot, "runner", ".runs", cycle.id, "repair");
  const codex = await invokeCodex({
    prompt: packet.prompt,
    repoRoot,
    runDir,
    timeoutSec: opts.timeoutSec,
  });

  const changed = getChangedPaths(repoRoot);
  const scope = validateScope(changed, packet.allowlist);

  let attemptStatus: "applied" | "rejected" | "failed";
  let note: string | null = null;
  let hash: string | null = null;
  let changedFiles = changed.map((c) => c.path);

  if (codex.exitCode !== 0) {
    attemptStatus = "failed";
    note = `codex exited ${codex.exitCode}`;
    revertPaths(repoRoot, changed);
    changedFiles = [];
  } else if (changed.length === 0) {
    attemptStatus = "failed";
    note = "adapter produced no source change";
  } else if (!scope.ok) {
    attemptStatus = "rejected";
    note = `forbidden paths: ${scope.forbidden.join(", ")}`;
    revertPaths(repoRoot, changed);
    changedFiles = [];
  } else {
    attemptStatus = "applied";
    hash = diffHash(repoRoot);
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

  const cycleStatus = attemptStatus === "applied" ? "VERIFYING" : "REPAIR_FAILED";
  await prisma.verificationCycle.update({
    where: { id: cycle.id },
    data: { status: cycleStatus, repairAttemptId: attempt.id },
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
