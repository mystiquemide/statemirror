import { describe, expect, it } from "vitest";
import { validateScope } from "@/runner/repair/scope";

describe("validateScope (repair file allowlist)", () => {
  it("accepts a change limited to the allowlisted persistence file", () => {
    const r = validateScope([{ path: "lib/persistence.ts", status: "M" }], ["lib/persistence.ts"]);
    expect(r.ok).toBe(true);
    expect(r.forbidden).toEqual([]);
  });

  it("rejects edits to tests, schema, or any file outside the allowlist", () => {
    const r = validateScope(
      [
        { path: "lib/persistence.ts", status: "M" },
        { path: "tests/persistence.test.ts", status: "M" },
        { path: "prisma/schema.prisma", status: "M" },
        { path: "runner/evil.ts", status: "??" },
      ],
      ["lib/persistence.ts"]
    );
    expect(r.ok).toBe(false);
    expect(r.forbidden).toContain("tests/persistence.test.ts");
    expect(r.forbidden).toContain("prisma/schema.prisma");
    expect(r.forbidden).toContain("runner/evil.ts");
    expect(r.forbidden).not.toContain("lib/persistence.ts");
  });
});
