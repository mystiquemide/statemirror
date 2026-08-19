import Link from "next/link";
import { getLatestCycle, getRepairForCycle } from "@/lib/verification";
import { EXPECTED_BEHAVIOR, REQUIREMENT_TITLE } from "@/runner/requirement";

export const dynamic = "force-dynamic";

const box: React.CSSProperties = {
  background: "#111820",
  border: "1px solid #1e2a36",
  borderRadius: 10,
  padding: 20,
};
const mono: React.CSSProperties = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
  wordBreak: "break-all",
};

const STATUS_COLOR: Record<string, string> = {
  BLOCKED: "#f85149",
  INFRA_ERROR: "#d29922",
  RETRYABLE: "#d29922",
  RUNNING: "#4ea1ff",
  NO_DEFECT: "#d29922",
  VERIFYING: "#4ea1ff",
  VERIFIED: "#3fb950",
  REPAIRING: "#4ea1ff",
  REPAIR_FAILED: "#f85149",
};

const unavailable = <span style={{ color: "#6b7681" }}>unavailable</span>;

function Row({ label, value, isMono }: { label: string; value: React.ReactNode; isMono?: boolean }) {
  const empty = value === null || value === undefined || value === "";
  return (
    <>
      <dt style={{ color: "#8b98a5" }}>{label}</dt>
      <dd style={{ margin: 0, ...(isMono ? mono : {}) }}>{empty ? unavailable : value}</dd>
    </>
  );
}

export default async function VerificationPage() {
  const cycle = await getLatestCycle();
  const repair = cycle ? await getRepairForCycle(cycle.id) : null;
  const failedRun = cycle
    ? cycle.runs.find((r) => r.id === cycle.failedRunId) ?? cycle.runs[0] ?? null
    : null;
  const color = cycle ? STATUS_COLOR[cycle.status] ?? "#8b98a5" : "#8b98a5";

  return (
    <main
      style={{
        width: "100%",
        maxWidth: 720,
        margin: "0 auto",
        padding: "40px 20px 64px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22 }}>Verification proof</h1>
          <p style={{ margin: "6px 0 0", color: "#8b98a5", fontSize: 14 }}>
            Real Kane run and repair metadata. Nothing here is synthesized.
          </p>
        </div>
        <Link href="/" style={{ color: "#4ea1ff", fontSize: 14 }}>
          ← Operator view
        </Link>
      </header>

      {!cycle ? (
        <section style={box}>
          <p style={{ margin: 0, color: "#8b98a5" }}>
            No verification cycle yet. Start the app and run{" "}
            <code style={mono}>npm run runner:verify</code>.
          </p>
        </section>
      ) : (
        <>
          <section style={box}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span
                data-testid="cycle-status"
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: 999,
                  border: `1px solid ${color}`,
                  color,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 0.3,
                }}
              >
                {cycle.status}
              </span>
              <span style={{ color: "#8b98a5", fontSize: 13, ...mono }}>{cycle.id}</span>
            </div>
            <p style={{ margin: "0 0 4px", fontSize: 15 }}>{REQUIREMENT_TITLE}</p>
            <p style={{ margin: 0, color: "#8b98a5", fontSize: 13 }}>{EXPECTED_BEHAVIOR}</p>
            <dl style={{ margin: "16px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: 14 }}>
              <Row label="Expected (durable)" value={cycle.expectedValue} isMono />
              <Row label="Baseline value" value={cycle.baselineValue} isMono />
              <Row label="Requested value" value={cycle.requestedValue} isMono />
              <Row label="Requirement hash" value={cycle.requirementHash} isMono />
            </dl>
          </section>

          <section style={box}>
            <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Kane run (baseline)</h2>
            {!failedRun ? (
              <p style={{ margin: 0, color: "#6b7681" }}>No run recorded.</p>
            ) : (
              <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: 14 }}>
                <Row label="Classification" value={failedRun.classification} isMono />
                <Row label="run_end.status" value={failedRun.status} isMono />
                <Row label="Exit code" value={failedRun.exitCode} isMono />
                <Row label="result_code" value={failedRun.resultCode} isMono />
                <Row label="reason_code" value={failedRun.reasonCode} isMono />
                <Row label="One-liner" value={failedRun.oneLiner} />
                <Row label="Reason" value={failedRun.reason} />
                <Row
                  label="Summary"
                  value={failedRun.summary ? <span style={{ whiteSpace: "pre-wrap" }}>{failedRun.summary}</span> : null}
                />
                <Row label="Duration (s)" value={failedRun.durationSec} isMono />
                <Row label="Credits" value={failedRun.credits} isMono />
                <Row label="Session dir" value={failedRun.sessionDir} isMono />
                <Row label="Run dir" value={failedRun.runDir} isMono />
                <Row
                  label="Test URL"
                  value={
                    failedRun.testUrl ? (
                      <a href={failedRun.testUrl} style={{ color: "#4ea1ff" }} target="_blank" rel="noreferrer">
                        open evidence
                      </a>
                    ) : null
                  }
                />
                {failedRun.integrityError ? (
                  <Row label="Integrity error" value={<span style={{ color: "#f85149" }}>{failedRun.integrityError}</span>} />
                ) : null}
              </dl>
            )}
          </section>

          <section style={box}>
            <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Coding-agent repair</h2>
            {!repair ? (
              <p style={{ margin: 0, color: "#6b7681" }}>No repair attempt yet.</p>
            ) : (
              <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: 14 }}>
                <Row label="Adapter" value={repair.adapter} isMono />
                <Row label="Attempt status" value={repair.status} isMono />
                <Row
                  label="Changed files"
                  value={
                    repair.changedFiles.length ? (
                      <span style={mono}>{repair.changedFiles.join(", ")}</span>
                    ) : null
                  }
                />
                <Row label="Diff hash" value={repair.diffHash} isMono />
                <Row label="Prompt hash" value={repair.promptHash} isMono />
                <Row label="Note" value={repair.note} />
                <Row
                  label="Adapter summary"
                  value={repair.summary ? <span style={{ whiteSpace: "pre-wrap" }}>{repair.summary}</span> : null}
                />
              </dl>
            )}
          </section>
        </>
      )}
    </main>
  );
}
