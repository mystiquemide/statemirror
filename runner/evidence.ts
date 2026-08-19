import { existsSync, realpathSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export class EvidenceIntegrityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EvidenceIntegrityError";
  }
}

// Root under which all Kane evidence must live (RISK-SEC-002 / NFR-003).
export function evidenceRoot(): string {
  const root = path.join(os.homedir(), ".testmuai");
  return existsSync(root) ? realpathSync(root) : path.resolve(root);
}

/**
 * Canonicalize an evidence path and require it to stay under the Kane
 * evidence root. Rejects traversal / symlink escapes; returns the resolved
 * absolute path, or null for an empty input.
 */
export function safeEvidencePath(
  candidate: string | null | undefined,
  root: string = evidenceRoot()
): string | null {
  if (!candidate) return null;
  const resolved = existsSync(candidate) ? realpathSync(candidate) : path.resolve(candidate);
  const rel = path.relative(root, resolved);
  if (rel === "" ) return resolved;
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new EvidenceIntegrityError(`Evidence path escapes allowed root: ${candidate}`);
  }
  return resolved;
}
