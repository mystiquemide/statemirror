import { prisma } from "./db";

export type CycleWithRuns = Awaited<ReturnType<typeof getLatestCycle>>;

// Latest verification cycle with its runs (newest run first).
export function getLatestCycle() {
  return prisma.verificationCycle.findFirst({
    orderBy: { createdAt: "desc" },
    include: { runs: { orderBy: { createdAt: "desc" } } },
  });
}
