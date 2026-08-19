export type VerificationDecision = "VERIFIED" | "BLOCKED";

/**
 * Gate for `VERIFIED`. A release becomes VERIFIED only when the SAME requirement
 * objective (hash unchanged) passes on rerun (exit 0 + run_end.status=passed →
 * classification PASSED) AND an independent durable read equals the requested
 * value. Any other combination stays BLOCKED. There is no API/UI path to set
 * VERIFIED without these conditions (FR-011, BR-002, BR-004).
 */
export function decideVerification(input: {
  classification: string;
  requirementHashMatches: boolean;
  durableValue: string | null;
  expectedValue: string;
}): { decision: VerificationDecision; reason: string } {
  if (!input.requirementHashMatches) {
    return { decision: "BLOCKED", reason: "Requirement objective changed within the cycle." };
  }
  if (input.classification !== "PASSED") {
    return { decision: "BLOCKED", reason: `Rerun did not pass (classification=${input.classification}).` };
  }
  if (input.durableValue !== input.expectedValue) {
    return {
      decision: "BLOCKED",
      reason: `Durable value after reload (${input.durableValue ?? "null"}) != expected (${input.expectedValue}).`,
    };
  }
  return { decision: "VERIFIED", reason: "Passing rerun of the same requirement plus a matching durable read." };
}
