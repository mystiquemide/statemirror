import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export type CodexResult = {
  exitCode: number;
  lastMessage: string | null;
  stdoutPath: string;
};

/**
 * Invoke `codex exec` non-interactively, scoped to the repo with the
 * workspace-write sandbox. The database secret is stripped from the child
 * environment (NFR-001); Codex auth comes from ~/.codex, not env vars.
 */
export function invokeCodex(opts: {
  prompt: string;
  repoRoot: string;
  runDir: string;
  timeoutSec?: number;
}): Promise<CodexResult> {
  const { prompt, repoRoot, runDir } = opts;
  const timeoutSec = opts.timeoutSec ?? 240;
  mkdirSync(runDir, { recursive: true });
  const lastMessagePath = path.join(runDir, "codex.last.txt");
  const jsonlPath = path.join(runDir, "codex.jsonl");

  const env = { ...process.env };
  delete env.DATABASE_URL;

  const args = [
    "exec",
    "--cd",
    repoRoot,
    "-s",
    "workspace-write",
    "--skip-git-repo-check",
    "--ephemeral",
    "--ignore-rules",
    "--json",
    "-o",
    lastMessagePath,
    prompt,
  ];

  return new Promise((resolve, reject) => {
    const child = spawn("codex", args, {
      cwd: repoRoot,
      env,
      shell: false,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), timeoutSec * 1000);

    child.stdout.on("data", (d: Buffer) => (stdout += d.toString()));
    child.stderr.on("data", (d: Buffer) => (stderr += d.toString()));
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      writeFileSync(jsonlPath, stdout);
      writeFileSync(path.join(runDir, "codex.stderr.log"), stderr);
      let lastMessage: string | null = null;
      try {
        lastMessage = readFileSync(lastMessagePath, "utf8").trim() || null;
      } catch {
        lastMessage = null;
      }
      resolve({ exitCode: code ?? -1, lastMessage, stdoutPath: jsonlPath });
    });
  });
}
