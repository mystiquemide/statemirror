import { sanitize } from "./sanitize";

export const PARSER_VERSION = "1.0.0";

export type Classification =
  | "PASSED"
  | "FAILED"
  | "INFRA_ERROR"
  | "RETRYABLE"
  | "MALFORMED";

export type ParsedRun = {
  classification: Classification;
  status: string | null;
  exitCode: number;
  resultCode: number | null;
  reasonCode: string | null;
  summary: string | null;
  oneLiner: string | null;
  reason: string | null;
  durationSec: number | null;
  credits: number | null;
  sessionDir: string | null;
  runDir: string | null;
  testUrl: string | null;
  parserVersion: string;
};

type RunEnd = Record<string, unknown>;

function findRunEndEvents(stdout: string): RunEnd[] {
  const events: RunEnd[] = [];
  for (const line of stdout.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const obj = JSON.parse(trimmed) as RunEnd;
      if (obj && obj.type === "run_end") events.push(obj);
    } catch {
      // progress / non-JSON lines are display-only; ignore.
    }
  }
  return events;
}

function str(v: unknown): string | null {
  return typeof v === "string" ? v : null;
}
function num(v: unknown): number | null {
  return typeof v === "number" ? v : null;
}

// Infra/setup reason codes must never be treated as application defects.
const INFRA_REASON = /^(setup|auth|login|infra|tool|browser|chrome|network)/i;

/**
 * Parse Kane `--agent` NDJSON. Automation is driven only by the terminal
 * `run_end` event plus the process exit code (reinforced by result/reason
 * codes). Anything ambiguous fails closed as non-repairable.
 */
export function parseKaneOutput(stdout: string, exitCode: number): ParsedRun {
  const empty = {
    status: null,
    resultCode: null,
    reasonCode: null,
    summary: null,
    oneLiner: null,
    reason: null,
    durationSec: null,
    credits: null,
    sessionDir: null,
    runDir: null,
    testUrl: null,
    parserVersion: PARSER_VERSION,
  };

  // Exit-code-first: setup (2) and timeout/cancel (3) are never app defects.
  if (exitCode === 2) return { ...empty, classification: "INFRA_ERROR", exitCode };
  if (exitCode === 3) return { ...empty, classification: "RETRYABLE", exitCode };

  const events = findRunEndEvents(stdout);
  if (events.length !== 1) {
    return {
      ...empty,
      classification: "MALFORMED",
      exitCode,
      reason: events.length === 0 ? "No run_end event found." : "Multiple run_end events found.",
    };
  }

  const e = events[0];
  const fields = {
    status: str(e.status),
    resultCode: num(e.result_code),
    reasonCode: str(e.reason_code),
    summary: sanitize(str(e.summary)),
    oneLiner: sanitize(str(e.one_liner)),
    reason: sanitize(str(e.reason)),
    durationSec: num(e.duration),
    credits: num(e.credits_consumed),
    sessionDir: str(e.session_dir),
    runDir: str(e.run_dir),
    testUrl: str(e.test_url),
    parserVersion: PARSER_VERSION,
  };

  if (!fields.status) {
    return { ...fields, classification: "MALFORMED", exitCode };
  }

  // Defensive: an infra/setup reason code is not an application defect.
  if (fields.reasonCode && INFRA_REASON.test(fields.reasonCode)) {
    return { ...fields, classification: "INFRA_ERROR", exitCode };
  }

  if (exitCode === 0 && fields.status === "passed") {
    return { ...fields, classification: "PASSED", exitCode };
  }
  if (exitCode === 1 && fields.status === "failed") {
    return { ...fields, classification: "FAILED", exitCode };
  }

  // Exit code / status mismatch → fail closed.
  return { ...fields, classification: "MALFORMED", exitCode };
}
