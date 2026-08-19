import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

export type KaneInvocation = {
  exitCode: number;
  stdout: string;
  stderr: string;
  rawOutputPath: string;
};

export type InvokeKaneOptions = {
  objective: string;
  runDir: string; // runner-local dir for raw output (gitignored)
  phase: string;
  timeoutSec?: number;
  maxSteps?: number;
};

/**
 * Invoke `kane-cli run <objective> --agent` with an argument array (no shell)
 * so untrusted objective text can never be interpreted by a shell (NFR-002,
 * RISK-SEC-001). stdout/stderr are captured separately and preserved raw
 * (NFR-004).
 */
export function invokeKane(opts: InvokeKaneOptions): Promise<KaneInvocation> {
  const { objective, runDir, phase } = opts;
  const timeoutSec = opts.timeoutSec ?? 180;
  const maxSteps = opts.maxSteps ?? 30;
  mkdirSync(runDir, { recursive: true });

  const args = [
    "run",
    objective,
    "--agent",
    "--headless",
    "--mode",
    "testing",
    "--timeout",
    String(timeoutSec),
    "--max-steps",
    String(maxSteps),
  ];

  return new Promise((resolve, reject) => {
    const child = spawn("kane-cli", args, {
      cwd: runDir,
      shell: false,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d: Buffer) => (stdout += d.toString()));
    child.stderr.on("data", (d: Buffer) => (stderr += d.toString()));
    child.on("error", reject);
    child.on("close", (code) => {
      const rawOutputPath = path.join(runDir, `${phase}.stdout.ndjson`);
      writeFileSync(rawOutputPath, stdout);
      writeFileSync(path.join(runDir, `${phase}.stderr.log`), stderr);
      resolve({ exitCode: code ?? -1, stdout, stderr, rawOutputPath });
    });
  });
}
