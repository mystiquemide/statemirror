import path from "node:path";
import { prisma } from "../lib/db";
import { resetVendor } from "../lib/persistence";
import {
  REQUIREMENT_ID,
  TEST_SUBMITTED_VALUE,
  buildObjective,
  requirementHash,
} from "./requirement";
import { invokeKane } from "./kane";
import { PARSER_VERSION, parseKaneOutput } from "./parser";
import { EvidenceIntegrityError, safeEvidencePath } from "./evidence";

const ACTIVE_STATUSES = ["RUNNING", "REPAIRING", "VERIFYING"];

export type VerificationSummary = {
  cycleId: string;
  status: string;
  classification: string;
  exitCode: number;
  reasonCode: string | null;
  oneLiner: string | null;
  reason: string | null;
  runId: string;
};

/**
 * Slice 2 baseline flow: reset to a clean baseline, run the real Kane test
 * against the defective app, classify the terminal result, persist a KaneRun
 * with safe evidence references, and transition the cycle. Infrastructure or
 * timeout results never produce a BLOCKED (repair-eligible) state.
 */
export async function runVerification(
  appUrl: string,
  opts: { timeoutSec?: number; maxSteps?: number } = {}
): Promise<VerificationSummary> {
  const active = await prisma.verificationCycle.findFirst({
    where: { status: { in: ACTIVE_STATUSES } },
    orderBy: { createdAt: "desc" },
  });
  if (active) {
    throw new Error(
      `An active verification cycle already exists: ${active.id} (${active.status}). Resolve it before starting a new one.`
    );
  }

  const baseline = await resetVendor();

  const cycle = await prisma.verificationCycle.create({
    data: {
      requirementId: REQUIREMENT_ID,
      requirementHash: requirementHash(),
      status: "RUNNING",
      expectedValue: TEST_SUBMITTED_VALUE,
      baselineValue: baseline.paymentDestination,
      requestedValue: TEST_SUBMITTED_VALUE,
    },
  });

  const runDir = path.join(process.cwd(), "runner", ".runs", cycle.id);
  const invocation = await invokeKane({
    objective: buildObjective(appUrl),
    runDir,
    phase: "baseline",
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
    if (err instanceof EvidenceIntegrityError) {
      integrityError = err.message;
    } else {
      throw err;
    }
  }

  const run = await prisma.kaneRun.create({
    data: {
      cycleId: cycle.id,
      phase: "baseline",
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

  let status: string;
  let failedRunId: string | null = null;
  if (integrityError) {
    status = "INFRA_ERROR";
  } else if (parsed.classification === "FAILED") {
    status = "BLOCKED";
    failedRunId = run.id;
  } else if (parsed.classification === "PASSED") {
    status = "NO_DEFECT";
  } else if (parsed.classification === "RETRYABLE") {
    status = "RETRYABLE";
  } else {
    status = "INFRA_ERROR";
  }

  await prisma.verificationCycle.update({
    where: { id: cycle.id },
    data: { status, failedRunId },
  });

  return {
    cycleId: cycle.id,
    status,
    classification: parsed.classification,
    exitCode: parsed.exitCode,
    reasonCode: parsed.reasonCode,
    oneLiner: parsed.oneLiner,
    reason: parsed.reason,
    runId: run.id,
  };
}
