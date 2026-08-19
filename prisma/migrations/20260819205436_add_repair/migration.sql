-- CreateTable
CREATE TABLE "RepairAttempt" (
    "id" TEXT NOT NULL,
    "cycleId" TEXT NOT NULL,
    "adapter" TEXT NOT NULL,
    "promptHash" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "changedFiles" TEXT[],
    "summary" TEXT,
    "diffHash" TEXT,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RepairAttempt_pkey" PRIMARY KEY ("id")
);
