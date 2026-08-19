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

// Build the sanitized repair prompt. Contains the failed criterion, already
// sanitized Kane text, and the exact current source of the allowlisted file
// (application source, no secrets) so the adapter patches against real lines.
export function buildRepairPacket(input: {
  requirementTitle: string;
  expectedBehavior: string;
  expectedValue: string;
  failure: FailureEvidence;
  targetPath: string;
  currentSource: string;
}): RepairPacket {
  const { requirementTitle, expectedBehavior, expectedValue, failure, targetPath, currentSource } =
    input;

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
    "Root cause:",
    `  ${targetPath} — approveDestinationChange() validates the request and returns`,
    '  an "approved" result, but never writes the new destination to the durable',
    "  database record, so a fresh read after reload returns the old value.",
    "",
    `Task: make a minimal edit INSIDE approveDestinationChange in ${targetPath} so it`,
    "persists the normalized destination to the durable Vendor row (the record whose",
    "id is VENDOR_ID): set paymentDestination to the new value and increment version,",
    "then return the approved result reflecting the persisted record. Base your patch",
    "on the EXACT current contents shown below — do not invent field or symbol names.",
    "",
    `Current contents of ${targetPath}:`,
    "=================================================================",
    currentSource,
    "=================================================================",
    "",
    "Hard constraints:",
    `  - Edit ONLY the file ${targetPath}. Do not modify any other file`,
    "    (no tests, no prisma schema, no config, no other source files).",
    "  - Do not change the function signature or the shape of the returned object.",
    "  - Do not reformat the file; make the smallest change that fixes the bug.",
    "  - Do not run shell commands; only make the code edit.",
  ].join("\n");

  const promptHash = createHash("sha256").update(prompt).digest("hex").slice(0, 16);
  return { adapter: "codex-exec", allowlist: REPAIR_ALLOWLIST, prompt, promptHash };
}
