import "dotenv/config";
import { prisma } from "../lib/db";
import { runVerification } from "./cycle";

async function main() {
  const command = process.argv[2];
  if (command !== "verify") {
    console.error("usage: tsx runner/index.ts verify   (env: APP_URL)");
    process.exitCode = 2;
    return;
  }
  const appUrl = process.env.APP_URL ?? "http://127.0.0.1:3000";
  console.error(`[runner] verifying against ${appUrl} …`);
  const summary = await runVerification(appUrl);
  console.log(JSON.stringify(summary, null, 2));
}

main()
  .catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
