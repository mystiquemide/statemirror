import { describe, expect, it } from "vitest";
import { decideVerification } from "@/runner/verify-gate";

const base = {
  requirementHashMatches: true,
  durableValue: "acct-NEW-2002",
  expectedValue: "acct-NEW-2002",
};

describe("decideVerification (VERIFIED gate)", () => {
  it("VERIFIED only when passed + hash matches + durable read matches", () => {
    expect(decideVerification({ ...base, classification: "PASSED" }).decision).toBe("VERIFIED");
  });

  it("BLOCKED when the rerun did not pass", () => {
    expect(decideVerification({ ...base, classification: "FAILED" }).decision).toBe("BLOCKED");
    expect(decideVerification({ ...base, classification: "INFRA_ERROR" }).decision).toBe("BLOCKED");
  });

  it("BLOCKED when the durable read does not match, even if Kane passed", () => {
    expect(
      decideVerification({ ...base, classification: "PASSED", durableValue: "acct-OLD-1001" }).decision
    ).toBe("BLOCKED");
  });

  it("BLOCKED when the requirement objective changed within the cycle", () => {
    expect(
      decideVerification({ ...base, classification: "PASSED", requirementHashMatches: false }).decision
    ).toBe("BLOCKED");
  });
});
