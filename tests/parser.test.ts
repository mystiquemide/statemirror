import { describe, expect, it } from "vitest";
import { parseKaneOutput } from "@/runner/parser";

const passEnd = JSON.stringify({
  type: "run_end",
  status: "passed",
  result_code: 100,
  reason_code: "success.complete",
  summary: "ok",
  one_liner: "ok",
  duration: 5,
  credits_consumed: 1,
  session_dir: "/root/.testmuai/kaneai/sessions/x",
  run_dir: "/root/.testmuai/kaneai/sessions/x/runs/0",
});

const failEnd = JSON.stringify({
  type: "run_end",
  status: "failed",
  result_code: 710,
  reason_code: "assertion_error.final_verification",
  reason: "Final verification failed",
  one_liner: "nope",
});

const progress = JSON.stringify({ step: 1, note: "navigating" }); // no `type`

describe("parseKaneOutput", () => {
  it("classifies exit 0 + passed as PASSED and keeps evidence dirs", () => {
    const r = parseKaneOutput([progress, passEnd].join("\n"), 0);
    expect(r.classification).toBe("PASSED");
    expect(r.status).toBe("passed");
    expect(r.sessionDir).toContain(".testmuai");
  });

  it("classifies exit 1 + failed as FAILED (repair-eligible)", () => {
    const r = parseKaneOutput([progress, failEnd].join("\n"), 1);
    expect(r.classification).toBe("FAILED");
    expect(r.reasonCode).toBe("assertion_error.final_verification");
  });

  it("classifies exit 2 as INFRA_ERROR without a run_end", () => {
    expect(parseKaneOutput("", 2).classification).toBe("INFRA_ERROR");
  });

  it("classifies exit 3 as RETRYABLE", () => {
    expect(parseKaneOutput("", 3).classification).toBe("RETRYABLE");
  });

  it("fails closed when run_end is missing", () => {
    expect(parseKaneOutput(progress, 0).classification).toBe("MALFORMED");
  });

  it("fails closed when multiple run_end events are present", () => {
    expect(parseKaneOutput([passEnd, passEnd].join("\n"), 0).classification).toBe("MALFORMED");
  });

  it("fails closed on exit/status mismatch", () => {
    expect(parseKaneOutput(passEnd, 1).classification).toBe("MALFORMED");
  });

  it("treats an infra reason_code as INFRA_ERROR even on exit 1", () => {
    const setupEnd = JSON.stringify({
      type: "run_end",
      status: "failed",
      reason_code: "setup.login_failed",
    });
    expect(parseKaneOutput(setupEnd, 1).classification).toBe("INFRA_ERROR");
  });

  it("redacts secret-looking values in text fields", () => {
    const withSecret = JSON.stringify({
      type: "run_end",
      status: "failed",
      summary: "leaked abcdef0123456789abcdef0123456789 here",
    });
    const r = parseKaneOutput(withSecret, 1);
    expect(r.summary).toContain("[REDACTED]");
  });
});
