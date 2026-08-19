import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { rmSync } from "node:fs";
import path from "node:path";

// BR-006: only these application paths may be modified by the adapter.
export const REPAIR_ALLOWLIST = ["lib/persistence.ts"];

export type ChangedPath = { path: string; status: string };

// All changed paths per git (tracked modifications, renames, deletions, and
// untracked additions) so an adapter creating new files is also caught.
export function getChangedPaths(repoRoot: string): ChangedPath[] {
  const out = execFileSync("git", ["status", "--porcelain"], { cwd: repoRoot }).toString();
  const changed: ChangedPath[] = [];
  for (const line of out.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const status = line.slice(0, 2).trim();
    let p = line.slice(3).trim();
    if (p.includes(" -> ")) p = p.split(" -> ")[1]; // rename target
    p = p.replace(/^"|"$/g, "");
    changed.push({ path: p, status });
  }
  return changed;
}

export function validateScope(changed: ChangedPath[], allowlist: string[] = REPAIR_ALLOWLIST) {
  const forbidden = changed.filter((c) => !allowlist.includes(c.path)).map((c) => c.path);
  return { ok: forbidden.length === 0, forbidden };
}

export function diffHash(repoRoot: string): string {
  const diff = execFileSync("git", ["diff", "--"], { cwd: repoRoot }).toString();
  return createHash("sha256").update(diff).digest("hex").slice(0, 16);
}

// Fail-closed revert of a rejected/failed attempt (RISK-SEC-007).
export function revertPaths(repoRoot: string, changed: ChangedPath[]): void {
  for (const c of changed) {
    if (c.status === "??") {
      rmSync(path.join(repoRoot, c.path), { force: true });
    } else {
      execFileSync("git", ["checkout", "--", c.path], { cwd: repoRoot });
    }
  }
}
