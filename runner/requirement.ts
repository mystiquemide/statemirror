import { createHash } from "node:crypto";
import { SUGGESTED_NEW_DESTINATION, VENDOR_BASELINE } from "../lib/config";

// The single fixed verification requirement (durable-persistence invariant).
export const REQUIREMENT_ID = "vendor-destination-durability";
export const REQUIREMENT_TITLE =
  "A saved vendor payment destination must survive an independent reload.";
export const EXPECTED_BEHAVIOR =
  "After approving a new destination and reloading, the saved payment destination equals the submitted value.";

// Fixed test values.
export const TEST_SUBMITTED_VALUE = SUGGESTED_NEW_DESTINATION; // acct-NEW-2002
export const BASELINE_VALUE = VENDOR_BASELINE.paymentDestination; // acct-OLD-1001

// Objective template. {APP_URL} is environment config and is excluded from the
// requirement hash so the assertion stays immutable across environments.
export const OBJECTIVE_TEMPLATE = [
  "Open {APP_URL} in the browser.",
  `In the field labelled "New payment destination", type "${TEST_SUBMITTED_VALUE}".`,
  `Click the "Approve change" button.`,
  `Confirm the page shows the text "Approved".`,
  "Reload the page.",
  `After the reload, confirm that the saved payment destination shown on the page is exactly "${TEST_SUBMITTED_VALUE}".`,
].join(" ");

export function buildObjective(appUrl: string): string {
  return OBJECTIVE_TEMPLATE.replace("{APP_URL}", appUrl);
}

// Stable short hash of the immutable objective (detects mid-cycle mutation).
export function requirementHash(): string {
  return createHash("sha256").update(OBJECTIVE_TEMPLATE).digest("hex").slice(0, 16);
}
