import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { EvidenceIntegrityError, safeEvidencePath } from "@/runner/evidence";

const root = path.join(os.tmpdir(), "sm-evidence-root");

describe("safeEvidencePath", () => {
  it("accepts a path under the allowed root", () => {
    const p = path.join(root, "kaneai/sessions/abc/runs/0");
    expect(safeEvidencePath(p, root)).toBe(path.resolve(p));
  });

  it("rejects traversal that escapes the root", () => {
    expect(() => safeEvidencePath(path.join(root, "../../etc/passwd"), root)).toThrow(
      EvidenceIntegrityError
    );
  });

  it("rejects an unrelated absolute path", () => {
    expect(() => safeEvidencePath("/etc/passwd", root)).toThrow(EvidenceIntegrityError);
  });

  it("returns null for empty input", () => {
    expect(safeEvidencePath(null, root)).toBeNull();
    expect(safeEvidencePath(undefined, root)).toBeNull();
  });
});
