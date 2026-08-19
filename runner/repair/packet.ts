import { createHash } from "node:crypto";
import { REPAIR_ALLOWLIST } from "./scope";

export type RepairPacket = {
  adapter: string;
  allowlist: string[];
  prompt: string;
  promptHash: string;
};

export type FailureEvidence = {
  oneLiner: string | null;
  reason: string | null;
  summary: string | null;
  reasonCode: string | null;
};

// Build the sanitized repair prompt. Contains only the failed criterion and
// already-sanitized Kane text — no secrets and no raw unrestricted evidence.
export function buildRepairPacket(input: {
  requirementTitle: string;
  expectedBehavior: string;
  expectedValue: string;
  failure: FailureEvidence;
}): RepairPacket {
  const { requirementTitle, expectedBehavior, expectedValue, failure } = input;

  const evidence =
    [
      failure.oneLiner ? `  - one_liner: ${failure.oneLiner}` : null,
      failure.reason ? `  - reason: ${failure.reason}` : null,
      failure.reasonCode ? `  - reason_code: ${failure.reasonCode}` : null,
      failure.summary ? `  - summary: ${failure.summary}` : null,
    ]
      .filter(Boolean)
      .join("\n") || "  - (no additional detail)";

  const prompt = [
    "You are fixing one persistence bug in a Next.js + Prisma application.",
    "",
    "Failing acceptance criterion:",
    `  ${requirementTitle}`,
    `  ${expectedBehavior}`,
    `  Expected durable value after reload: ${expectedValue}`,
    "",
    "Observed failure from an automated real-browser test (sanitized):",
    evidence,
    "",
    "Root cause location:",
    '  lib/persistence.ts — approveDestinationChange() validates the request and',
    '  returns an "approved" result, but never writes the new destination to the',
    "  durable database record, so a fresh read after reload returns the old value.",
    "",
    "Task:",
    "  Edit ONLY lib/persistence.ts so that approveDestinationChange persists the",
    "  normalized destination to the durable Vendor row (the record with VENDOR_ID):",
    "  set paymentDestination to the new value and increment version, then return",
    "  the approved result reflecting the persisted record.",
    "",
    "Hard constraints:",
    "  - Edit ONLY the file lib/persistence.ts. Do not modify any other file",
    "    (no tests, no prisma schema, no config, no other source files).",
    "  - Do not change the function signature or the shape of the returned object.",
    "  - Do not run shell commands; only make the code edit.",
  ].join("\n");

  const promptHash = createHash("sha256").update(prompt).digest("hex").slice(0, 16);
  return { adapter: "codex-exec", allowlist: REPAIR_ALLOWLIST, prompt, promptHash };
}
