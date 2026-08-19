import "dotenv/config";
import { prisma } from "../lib/db";
import { runVerification } from "./cycle";
import { runRepair } from "./repair/run";
import { runVerifyRerun } from "./rerun";
import { exportProof } from "./export";

async function main() {
  const command = process.argv[2];

  if (command === "verify") {
    const appUrl = process.env.APP_URL ?? "http://127.0.0.1:3000";
    console.error(`[runner] verifying against ${appUrl} …`);
    console.log(JSON.stringify(await runVerification(appUrl), null, 2));
    return;
  }

  if (command === "repair") {
    console.error("[runner] repairing latest BLOCKED cycle …");
    console.log(JSON.stringify(await runRepair(process.cwd(), { timeoutSec: 240 }), null, 2));
    return;
  }

  if (command === "rerun") {
    const appUrl = process.env.APP_URL ?? "http://127.0.0.1:3000";
    console.error(`[runner] rerunning verification against ${appUrl} …`);
    console.log(JSON.stringify(await runVerifyRerun(appUrl), null, 2));
    return;
  }

  if (command === "export") {
    const out = await exportProof(process.cwd());
    console.error(`[runner] wrote sanitized proof to ${out}`);
    return;
  }

  console.error("usage: tsx runner/index.ts <verify|repair|rerun|export>   (verify/rerun env: APP_URL)");
  process.exitCode = 2;
}

main()
  .catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
