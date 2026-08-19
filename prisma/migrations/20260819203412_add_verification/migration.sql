-- CreateTable
CREATE TABLE "VerificationCycle" (
    "id" TEXT NOT NULL,
    "requirementId" TEXT NOT NULL,
    "requirementHash" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "expectedValue" TEXT NOT NULL,
    "baselineValue" TEXT NOT NULL,
    "requestedValue" TEXT NOT NULL,
    "failedRunId" TEXT,
    "repairAttemptId" TEXT,
    "passedRunId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificationCycle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KaneRun" (
    "id" TEXT NOT NULL,
    "cycleId" TEXT NOT NULL,
    "phase" TEXT NOT NULL,
    "classification" TEXT NOT NULL,
    "status" TEXT,
    "exitCode" INTEGER NOT NULL,
    "resultCode" INTEGER,
    "reasonCode" TEXT,
    "summary" TEXT,
    "oneLiner" TEXT,
    "reason" TEXT,
    "durationSec" DOUBLE PRECISION,
    "credits" DOUBLE PRECISION,
    "sessionDir" TEXT,
    "runDir" TEXT,
    "testUrl" TEXT,
    "rawOutputPath" TEXT,
    "parserVersion" TEXT NOT NULL,
    "integrityError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KaneRun_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "KaneRun" ADD CONSTRAINT "KaneRun_cycleId_fkey" FOREIGN KEY ("cycleId") REFERENCES "VerificationCycle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
