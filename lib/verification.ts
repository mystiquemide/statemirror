import { prisma } from "./db";

export type CycleWithRuns = Awaited<ReturnType<typeof getLatestCycle>>;

// Latest verification cycle with its runs (newest run first).
export function getLatestCycle() {
  return prisma.verificationCycle.findFirst({
    orderBy: { createdAt: "desc" },
    include: { runs: { orderBy: { createdAt: "desc" } } },
  });
}

// Latest repair attempt for a cycle, if any.
export function getRepairForCycle(cycleId: string) {
  return prisma.repairAttempt.findFirst({
    where: { cycleId },
    orderBy: { createdAt: "desc" },
  });
}
