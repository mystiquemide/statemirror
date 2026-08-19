import path from "node:path";
import { prisma } from "../lib/db";
import { getVendor, resetVendor } from "../lib/persistence";
import { buildObjective, requirementHash } from "./requirement";
import { invokeKane } from "./kane";
import { PARSER_VERSION, parseKaneOutput } from "./parser";
import { EvidenceIntegrityError, safeEvidencePath } from "./evidence";
import { decideVerification } from "./verify-gate";

export type RerunSummary = {
  cycleId: string;
  runId: string;
  classification: string;
  exitCode: number;
  decision: "VERIFIED" | "BLOCKED";
  cycleStatus: string;
  durableValue: string;
  expectedValue: string;
  reason: string;
};

/**
 * Slice 4: rerun the SAME immutable Kane objective against the repaired app,
 * then gate VERIFIED on a passing rerun plus an independent durable read.
 */
export async function runVerifyRerun(
  appUrl: string,
  opts: { timeoutSec?: number; maxSteps?: number } = {}
): Promise<RerunSummary> {
  const cycle = await prisma.verificationCycle.findFirst({
    where: { status: "VERIFYING" },
    orderBy: { createdAt: "desc" },
  });
  if (!cycle) {
    throw new Error("No VERIFYING cycle available to rerun.");
  }

  // BR-004: the objective must be unchanged within the cycle.
  const requirementHashMatches = cycle.requirementHash === requirementHash();

  // Deterministic baseline before the rerun (same starting point as the failed run).
  await resetVendor();

  const runDir = path.join(process.cwd(), "runner", ".runs", cycle.id);
  const invocation = await invokeKane({
    objective: buildObjective(appUrl),
    runDir,
    phase: "verification",
    timeoutSec: opts.timeoutSec,
    maxSteps: opts.maxSteps,
  });

  const parsed = parseKaneOutput(invocation.stdout, invocation.exitCode);

  let integrityError: string | null = null;
  let sessionDir: string | null = null;
  let runDirEvidence: string | null = null;
  try {
    sessionDir = safeEvidencePath(parsed.sessionDir);
    runDirEvidence = safeEvidencePath(parsed.runDir);
  } catch (err) {
    if (err instanceof EvidenceIntegrityError) integrityError = err.message;
    else throw err;
  }

  const run = await prisma.kaneRun.create({
    data: {
      cycleId: cycle.id,
      phase: "verification",
      classification: parsed.classification,
      status: parsed.status,
      exitCode: parsed.exitCode,
      resultCode: parsed.resultCode,
      reasonCode: parsed.reasonCode,
      summary: parsed.summary,
      oneLiner: parsed.oneLiner,
      reason: parsed.reason,
      durationSec: parsed.durationSec,
      credits: parsed.credits,
      sessionDir,
      runDir: runDirEvidence,
      testUrl: parsed.testUrl,
      rawOutputPath: invocation.rawOutputPath,
      parserVersion: PARSER_VERSION,
      integrityError,
    },
  });

  // Independent, server-side durable read (not Kane's word alone).
  const durable = await getVendor();

  const { decision, reason } = decideVerification({
    classification: integrityError ? "INFRA_ERROR" : parsed.classification,
    requirementHashMatches,
    durableValue: durable.paymentDestination,
    expectedValue: cycle.expectedValue,
  });

  const cycleStatus = decision === "VERIFIED" ? "VERIFIED" : "BLOCKED";
  await prisma.verificationCycle.update({
    where: { id: cycle.id },
    data: { status: cycleStatus, passedRunId: decision === "VERIFIED" ? run.id : null },
  });

  return {
    cycleId: cycle.id,
    runId: run.id,
    classification: parsed.classification,
    exitCode: parsed.exitCode,
    decision,
    cycleStatus,
    durableValue: durable.paymentDestination,
    expectedValue: cycle.expectedValue,
    reason,
  };
}
