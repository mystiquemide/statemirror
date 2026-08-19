# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Phases 1–4 (Slices 0–3) complete; Phase 5 (Slice 4) next
- Current phase: Phase 4 complete → starting Phase 5: prove the repair with an unchanged Kane rerun
- Current checkpoint: CP-004
- Last updated: 2026-08-19
- Last agent: Executor
- Planning confidence: 84/100, Medium

## Source of Truth Order

1. Repository or observable system state
2. Executed verification evidence
3. Approved `PROJECT_PLAN.md`
4. `PROJECT_STATE.md`
5. Unverified notes

The repository proves what exists. The plan defines intended scope/design/phases/acceptance. This file records execution history, status, decisions, deviations, blockers, evidence, and handoff context.

## Execution Rules

1. Read the plan and state before changing project assets.
2. Inspect the actual environment before trusting prior state.
3. Follow the functional vertical-slice order and acceptance criteria.
4. Update this file after every checkpoint and every work session.
5. Do not mark tests, Kane runs, or eligibility checks as passed unless they ran successfully and evidence is recorded.
6. Record deviations, decisions, failed attempts, risks, and blockers.
7. Never erase checkpoint history; append corrections or new evidence.
8. End every session with one exact next action.
9. Keep entries factual and concise; never store secrets or hidden reasoning.
10. Change `PROJECT_PLAN.md` only through the amendment protocol.
11. Do not expose Kane, coding-agent, browser, deployment, or repository credentials in state or evidence.
12. Do not claim `Verified` without a real Kane passed rerun and an independent durable-state read.
13. Do not allow a coding-agent adapter to modify tests, evidence, planner/state files, dependency locks, Git metadata, or files outside the explicit application allowlist.
14. Do not push, deploy, publish, upload, or submit external artifacts without the required explicit authorization.

## Current Objective

- Phase: Phase 5 — Same Kane workflow proves durable repair (Slice 4).
- Checkpoint: CP-005 (not started).
- Goal: Rebuild/restart the repaired app and rerun the SAME immutable Kane objective (requirement hash unchanged). Correlate the passing run with the cycle, confirm the requested value survives a fresh durable read, and gate `VERIFIED` only on exit 0 + `run_end.status=passed` + durable-read match. Handle a still-failing rerun (remain `BLOCKED`/retain evidence). Render the full failed→patch→passed proof chain.
- Expected files or assets: extend the runner with a `verify-rerun` phase (verification KaneRun on the same cycle), `VERIFIED` gating logic, and proof-view passed-run + chain rendering.
- Acceptance criteria: Slice 4 criteria in `PROJECT_PLAN.md` (and the Functional Core Gate).
- Required verification: real Kane passed rerun, independent durable read, state-transition correctness, evidence-chain inspection.

## Current Status

### Completed

- Approved concept → Lean plan; `PROJECT_PLAN.md` + `PROJECT_STATE.md`.
- Kane and hackathon facts researched from official sources (2026-08-19).
- CP-001 (Slice 0) — Kane toolchain + `codex exec` adapter proven with real runs.
- CP-002 (Slice 1) — Next.js 16 + Prisma 7 (Postgres) app; non-persisting defect; server read; reset; tests; live HTTP reproduction.
- CP-003 (Slice 2) — Real Kane blocks the false release: runner/parser/evidence/cycle/proof view; genuine `BLOCKED` cycle from a real failing Kane run.
- CP-004 (Slice 3) — Constrained real repair: sanitized repair packet → `codex exec` (scoped, one attempt) → real allowlisted change to `lib/persistence.ts` (adds a durable `prisma.vendor.update`); scope validated (only the allowlisted file changed); RepairAttempt recorded; cycle now `VERIFYING`; tests updated to the corrected invariant; 20/20 tests, build green.

### In Progress

- None. Ready to begin Slice 4.

### Blocked

- RESOLVED (CP-001): Kane toolchain + coding-agent adapter.
- OPEN (user-owned, deploy/scoring only, not blocking Slice 4):
  - Conference registration (BLK-003).
  - Neon connection string + Vercel auth (BLK-005) — for the deployed URL in Phase 6.

### Not Started

- Unchanged Kane rerun, `VERIFIED` gating, and proof chain (Slice 4).
- Judgeability, README rewrite, deployment (Neon+Vercel), demo recording, submission (Slices 5–7).

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete · Date: 2026-08-19 · Agent: Planner · Phase: Planning
- Objective: Produce and audit the plan + state without implementation.
- Work: Classified project; locked problem/actor/invariant/proofs; verified Kane + hackathon facts; sequenced slices; defined requirements/model/architecture/security/risks/handoff.
- Files: `PROJECT_PLAN.md`, `PROJECT_STATE.md`. Tests: none.
- Decisions: Lean planning; one vendor workflow; `run_end`+exit boundary; runner local/VPS; one repair attempt; no generic QA/payments/multi-repo.
- Blockers: BLK-001/002/003. Next: run Phase 1 validation.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 1 (Slice 0)
- Environment: Hetzner VPS `ubuntu-8gb-fsn1-2`, Ubuntu 24.04, Node v22.23.0, headless. Git identity `MystiqueMide <splashmediahub@gmail.com>`.
- Work: `kane-cli` 0.8.4 + auth verified; real passing + failing `--agent` runs; `run_end` schema locked; `codex exec` controls verified; scoped codex edit respected scope.
- Test results: Kane PASS exit0/passed/100/success.complete; FAIL exit1/failed/710/assertion_error.final_verification; Codex exit0 (only target changed).
- Decisions: DEC-005, DEC-006. Blockers: BLK-003. Next: get decision, build Slice 1.

### CP-002: Phase 2 Slice 1 — false-success workflow observable

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 2 (Slice 1)
- Stack: Next.js 16.3.1 + Prisma 7.9.1 + `@prisma/adapter-pg`, Postgres. Dev DB container `statemirror-postgres` on `127.0.0.1:55432`; `DATABASE_URL` only in gitignored `.env`.
- Work: fresh repo (`bdde791`); scaffold merged; Vendor model; `lib/persistence.ts` non-persisting defect; `app/api/vendor` + `app/api/reset`; force-dynamic page; client form; dark theme; seed; vitest; `turbopack.root` pinned.
- Test results: 5/5 integration; build green; live HTTP: POST→approved, fresh GET→still `acct-OLD-1001`, invalid→400. (Commit `650fbe9`.)
- Decisions: DEC-007/008/009. Deviations: DV-001. Blockers: BLK-005 (deploy). Next: Slice 2.

### CP-003: Phase 3 Slice 2 — Kane blocks the false release

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 3 (Slice 2)
- Work: `runner/` (kane.ts argv spawn; parser.ts locate `run_end` + classify; sanitize.ts; evidence.ts path safety; cycle.ts orchestration + one-active-cycle guard; index.ts CLI + dotenv); VerificationCycle + KaneRun models (migration `add_verification`); `/verification` proof view; neutral placeholder fix; parser/evidence fixtures.
- Test results / evidence: real Kane run → BLOCKED / FAILED / exit 1 / `assertion_error.confirmed_product_bug`; DB cycle BLOCKED + KaneRun FAILED, `sessionDir` canonicalized under `~/.testmuai`, no integrity error; 18/18 tests; build green. (Commit `5d1657e`.)
- Decisions: DEC-010. Deviations: DV-002. Blockers: none new. Next: Slice 3.

### CP-004: Phase 4 Slice 3 — Kane evidence drives a constrained repair

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 4 — constrained coding-agent repair (Slice 3)
- Objective: Turn the BLOCKED cycle into one constrained, allowlisted, real source repair via `codex exec`, driven by the Kane failure evidence.
- Work completed:
  - `runner/repair/`: `scope.ts` (file allowlist `["lib/persistence.ts"]`, `getChangedPaths` via `git status --porcelain`, `validateScope`, `diffHash`, fail-closed `revertPaths`); `packet.ts` (sanitized repair packet incl. exact current source of the target file); `adapter.ts` (`codex exec` argv, `--cd`/`-s workspace-write`/`--json`/`-o`, DATABASE_URL stripped from child env); `run.ts` (orchestration: guard one decisioned attempt, REPAIRING → applied/rejected/failed, tool-timeout retryable).
  - `RepairAttempt` model (migration `add_repair`); `runner:repair` script; proof-view repair section (adapter/status/changedFiles/diffHash/promptHash/summary); scope validator fixture.
  - Executor-owned test alignment: `tests/persistence.test.ts` now asserts durable persistence (the repaired invariant), since the Slice 1 test encoded the defect. The coding agent did NOT modify tests (scope enforced).
- Files or assets changed: commits `ff6f977` (repair infra + schema + tests/scope), `462cbd6` (packet source-context + retryable timeout), `3ab64e1` (the agent's repair to `lib/persistence.ts`), `81ed67b` (persistence test update). Codex raw logs under gitignored `runner/.runs/<cycleId>/repair/`.
- Commands or checks run: `prisma migrate dev --name add_repair`; `npm run build` (green); `npm test` (20/20); two `npm run runner:repair` invocations (see results); `psql` DB inspection.
- Test results / real evidence:
  - First real `codex exec` attempt TIMED OUT (exit -1) — codex repeatedly failed `apply_patch` because it guessed non-existent lines; no file changed (tree stayed clean). Handled as a retryable tool failure (cycle kept BLOCKED; attempt not consumed).
  - Fix: repair packet now includes the exact current source of `lib/persistence.ts`; adapter timeout bounded (240s) and retryable.
  - Second attempt APPLIED: `changedFiles: ["lib/persistence.ts"]` only; diff replaces the stub with `prisma.vendor.update({ where: { id: VENDOR_ID }, data: { paymentDestination: destination, version: { increment: 1 } } })`; `diffHash 84d43c86fdc53cab`; cycle → `VERIFYING`; RepairAttempt(status=applied, adapter=codex-exec) recorded.
  - Scope proven: `git diff --name-only` = `lib/persistence.ts` only. 20/20 tests, build green after repair.
- Acceptance criteria verified (Slice 3): failed criterion + sanitized Kane evidence in the agent input; no credentials/raw evidence in prompt (DATABASE_URL stripped); only the allowlisted file changed; tests/schema/config/git untouched by the agent; proof view records changed files + diff hash. (FR-008/009; BR-005/006/007; RISK-SEC-003/007.)
- Decisions: DEC-011 (repair packet includes exact target source; codex tool timeout is retryable and does not consume the one attempt).
- Deviations: None beyond DV-001/DV-002.
- Risks introduced: repair currently lives in the working tree/commits but is unproven until the Slice 4 Kane rerun.
- Known issues: KI-009 (codex `apply_patch` needs exact source context to avoid guess-and-retry loops).
- Blockers: none new.
- Next exact action: Slice 4 — rebuild the repaired app, rerun the same immutable Kane objective, correlate a passing run + durable read, and gate `VERIFIED`.

## Decisions Made During Execution

| ID | Date | Decision | Reason | Plan impact |
|---|---|---|---|---|
| DEC-001 | 2026-08-19 | Kane toolchain validation precedes implementation | Required sponsor/eligibility dependency | Phase 1 prerequisite |
| DEC-002 | 2026-08-19 | One vendor payment-destination workflow | Smallest complete proof | Prevents scope expansion |
| DEC-003 | 2026-08-19 | Terminal `run_end` + exit code is the automation boundary | Official docs; progress display-only | Constrains parser/runner |
| DEC-004 | 2026-08-19 | Kane runner outside Vercel serverless | Kane needs local Chrome/auth | Separate runner and web app |
| DEC-005 | 2026-08-19 | Adopt `codex exec` as adapter | Proven non-interactive, scoped, sandboxed, machine-readable | Slice 3 uses `codex exec`; Qwen fallback |
| DEC-006 | 2026-08-19 | Parser keys off located `run_end` + exit code + result/reason codes | Progress events lack `type` | FR-005/006 |
| DEC-007 | 2026-08-19 | Persistence = Postgres, deploy Neon + Vercel | Durable cross-instance store (user choice) | Resolves DEC-003; SQLite not used |
| DEC-008 | 2026-08-19 | Dev uses a dedicated Postgres container; Neon at deploy | No Neon creds in-env; same engine | Neon at Phase 6 |
| DEC-009 | 2026-08-19 | Next 16.3.1 + Prisma 7.9.1 (adapter-pg) | Current majors; verified from bundled docs | Route handlers, prisma-client generator, adapter |
| DEC-010 | 2026-08-19 | Committed inline Kane objective (not `_test.md`) | FR-004 allows "or approved agent objective" | Rerun re-runs same hashed objective |
| DEC-011 | 2026-08-19 | Repair packet includes exact target source; codex tool timeout is retryable | First attempt looped on `apply_patch` guesses; exact source fixes it; timeout ≠ used attempt | Reliable Slice 3 repair; BR-005 unaffected |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| DV-001 | 2026-08-19 | ADR-003 preferred SQLite/boilerplate DB | Postgres (Neon+Vercel), dev via local Postgres container | User selected the documented ADR-003 alternative | Approved (kickoff); decision |
| DV-002 | 2026-08-19 | FR-004 mentions a committed `_test.md` | Committed inline agent objective instead | FR-004 explicitly allows it | Within plan (DEC-010) |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-001 | `kane-cli whoami` + real pass/fail `--agent` runs | Authenticated; exit0/passed and exit1/failed | `/tmp/statemirror-slice0/run1.stdout`, `run2.stdout` |
| CP-001 | `codex exec` constrained edit | exit 0; only target changed | `/tmp/statemirror-slice0/agent-scope/` |
| CP-002 | migrate init + seed + `npm test` + build + live HTTP | 5/5; green; divergence reproduced; invalid→400 | commit `650fbe9`; curl session |
| CP-003 | migrate add_verification + build + test + real `runner:verify` | 18/18; green; BLOCKED / FAILED / exit 1 / assertion_error | commit `5d1657e`; `psql`; `runner/.runs/<id>/` |
| CP-004 | migrate add_repair + build + test | Green; 20/20 | commit `ff6f977` |
| CP-004 | `runner:repair` #1 | Tool timeout (exit -1); no change; cycle kept BLOCKED (retryable) | `runner/.runs/<id>/repair/codex.stderr.log` |
| CP-004 | `runner:repair` #2 | APPLIED; only `lib/persistence.ts` changed; diffHash `84d43c86fdc53cab`; cycle VERIFYING | runner JSON summary; `git diff`; RepairAttempt row |
| CP-005 | Real Kane passed rerun + durable read + VERIFIED gating | Not run | Slice 4 |

## Known Issues

| ID | Severity | Description | Workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond `run_end` not formally versioned | Normalize only observed fields; preserve raw | Keep validating vs real runs |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Runner local/VPS; app deployable separately | Prove judge path in Slice 5 |
| KI-003 | Low | `StateMirror` name not uniqueness-validated | Continue under working title | Validate after Functional Core Gate |
| KI-004 | Low | Kane exit 2/3 not empirically forced | Covered by parser fixtures | Optional real timeout later |
| KI-005 | Low | Nested repo under commitless `/root/projects`; stray parent lock | Pinned `turbopack.root`; dedicated `.git` | None; monitor warnings |
| KI-006 | Medium | `npm` reports 3 high-severity vulns | None yet | `npm audit` triage before submission |
| KI-007 | Medium | Next 16 / Prisma 7 newer than training data | Verified from bundled docs / observed behavior | Keep consulting bundled docs |
| KI-008 | Medium | Neon URL + Vercel auth not present | Local Postgres container for dev/judge path | Obtain Neon URL for Phase 6 |
| KI-009 | Low | codex `apply_patch` guesses/looped without exact source | Packet now embeds exact target source; bounded retryable timeout | Keep source context in future packets |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome + real run | — | Evidenced |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter | — | Evidenced via `codex exec` |
| BLK-003 | Conference registration (user-owned) | Scoring eligibility, not code | MystiqueMide completes externally |
| BLK-004 | RESOLVED (CP-002): persistence/stack decision + repo init | — | Done |
| BLK-005 | Neon connection string + Vercel auth | Deployed URL only (Phase 6) | Provide at deploy |

## Next Exact Action

Begin Slice 4: rebuild/restart the repaired app; add a `verify-rerun` runner path that reruns the SAME immutable Kane objective (requirement hash unchanged) as a `verification`-phase KaneRun on the existing cycle; correlate a passing run (exit 0 + `run_end.status=passed`) with an independent durable read equal to the requested value; gate `VERIFIED` only when all hold (else remain `BLOCKED`, retain both runs); render the failed→patch→passed proof chain in `/verification`.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with: Status, Date, Agent, Phase, Objective, Work completed, Files or assets changed, Commands or checks run, Test results, Acceptance criteria verified, Decisions, Deviations, Risks introduced, Known issues, Blockers, Next exact action. Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an `AMD-[number]` amendment stating the original plan, proposed change, evidence/reason, affected requirements/phases/tests/costs/risks, and approval status. Approval must precede any plan change; the amendment is appended here while preserving all prior checkpoint entries.
