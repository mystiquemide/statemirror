# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Phases 1–5 (Slices 0–4) complete; Functional Core Gate PASSED; Phase 6 (Slice 5) next
- Current phase: Phase 5 complete → starting Phase 6: judgeability, README, deployment
- Current checkpoint: CP-005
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

- Phase: Phase 6 — Product credibility and judge amplification (Slice 5).
- Checkpoint: CP-006 (not started).
- Goal: Make the real workflow fresh-start reproducible and judgeable without expanding the product's job: a documented one-command local path, a real README (prerequisites, Kane login boundary, local run, runner verify/repair/rerun, reset, evidence, architecture, limitations, fallback), responsive/keyboard baseline, retained fallback failed/passed evidence, and — only if Neon credentials are provided — a deployed URL.
- Expected files or assets: README rewrite, one-command helper(s)/docs, minor accessibility/responsive polish, fallback evidence notes.
- Acceptance criteria: Slice 5 criteria in `PROJECT_PLAN.md` (FR-013..016, NFR-006..010).
- Required verification: fresh-start run following the README, responsive/keyboard checks, timed loop rehearsal, deploy checks if applicable.

## Current Status

### Completed

- Approved concept → Lean plan; `PROJECT_PLAN.md` + `PROJECT_STATE.md`.
- Kane and hackathon facts researched from official sources (2026-08-19).
- CP-001 (Slice 0) — Kane toolchain + `codex exec` adapter proven with real runs.
- CP-002 (Slice 1) — Next.js 16 + Prisma 7 (Postgres) app; non-persisting defect; server read; reset; tests; live HTTP reproduction.
- CP-003 (Slice 2) — Real Kane blocks the false release: runner/parser/evidence/cycle/proof view; genuine `BLOCKED` cycle.
- CP-004 (Slice 3) — Constrained real repair via `codex exec` (scoped, one attempt); real allowlisted change to `lib/persistence.ts`; scope validated; RepairAttempt recorded; cycle `VERIFYING`.
- CP-005 (Slice 4) — Repair proven: reran the SAME immutable Kane objective against the repaired app → exit 0 / `run_end.status=passed`; independent durable read == `acct-NEW-2002` (version 2); cycle `VERIFIED` linking failed run + repair + passed run; proof chain rendered. **Functional Core Gate PASSED.** 24/24 tests, build green.

### In Progress

- None. Functional core is complete; ready to begin Slice 5 (judgeability / README / deployment).

### Blocked

- RESOLVED (CP-001): Kane toolchain + coding-agent adapter.
- OPEN (user-owned, deploy/scoring only, not blocking Slice 5 local work):
  - Conference registration (BLK-003).
  - Neon connection string + Vercel auth (BLK-005) — needed only for a deployed URL.

### Not Started

- Judgeability, README rewrite, deployment (Neon+Vercel), demo recording, submission (Slices 5–7).

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete · Date: 2026-08-19 · Agent: Planner · Phase: Planning
- Work: Classified project; locked problem/actor/invariant/proofs; verified Kane + hackathon facts; sequenced slices; defined requirements/model/architecture/security/risks/handoff.
- Files: `PROJECT_PLAN.md`, `PROJECT_STATE.md`. Tests: none.
- Decisions: Lean planning; one vendor workflow; `run_end`+exit boundary; runner local/VPS; one repair attempt; no generic QA/payments/multi-repo. Blockers: BLK-001/002/003. Next: run Phase 1 validation.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 1 (Slice 0)
- Environment: Hetzner VPS `ubuntu-8gb-fsn1-2`, Node v22.23.0, headless. Git identity `MystiqueMide <splashmediahub@gmail.com>`.
- Work: `kane-cli` 0.8.4 + auth; real passing + failing `--agent` runs; `run_end` schema; `codex exec` controls; scoped codex edit respected scope.
- Test results: Kane PASS exit0/passed/100/success.complete; FAIL exit1/failed/710/assertion_error.final_verification; Codex exit0 (only target changed).
- Decisions: DEC-005, DEC-006. Blockers: BLK-003. Next: build Slice 1.

### CP-002: Phase 2 Slice 1 — false-success workflow observable

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 2 (Slice 1)
- Stack: Next.js 16.3.1 + Prisma 7.9.1 + `@prisma/adapter-pg`, Postgres. Dev DB container `statemirror-postgres` on `127.0.0.1:55432`; `DATABASE_URL` only in gitignored `.env`.
- Work: fresh repo (`bdde791`); Vendor model; non-persisting defect; `app/api/vendor` + `app/api/reset`; force-dynamic page; client form; seed; vitest; `turbopack.root` pinned.
- Test results: 5/5; build green; live HTTP divergence; invalid→400. (Commit `650fbe9`.) Decisions: DEC-007/008/009. Deviations: DV-001. Next: Slice 2.

### CP-003: Phase 3 Slice 2 — Kane blocks the false release

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 3 (Slice 2)
- Work: `runner/` (argv spawn; parser locate `run_end` + classify; sanitize; evidence path safety; cycle orchestration + guard; CLI + dotenv); VerificationCycle + KaneRun (migration `add_verification`); `/verification` proof view; neutral placeholder fix; fixtures.
- Test results: real Kane → BLOCKED/FAILED/exit1/`assertion_error.confirmed_product_bug`; DB cycle BLOCKED + KaneRun FAILED; `sessionDir` under `~/.testmuai`; 18/18; green. (Commit `5d1657e`.) Decisions: DEC-010. Deviations: DV-002. Next: Slice 3.

### CP-004: Phase 4 Slice 3 — Kane evidence drives a constrained repair

- Status: Complete · Date: 2026-08-19 · Agent: Executor · Phase: Phase 4 (Slice 3)
- Work: `runner/repair/` (scope allowlist `["lib/persistence.ts"]` + validate + diffHash + fail-closed revert; sanitized packet incl. exact target source; `codex exec` adapter, DATABASE_URL stripped; orchestration one-decisioned-attempt + retryable tool timeout); `RepairAttempt` (migration `add_repair`); `runner:repair`; proof-view repair section; scope fixture; executor test alignment.
- Test results / evidence: first `codex exec` timed out (guessed `apply_patch` lines, no change, retryable); after embedding exact source, second attempt APPLIED — only `lib/persistence.ts` changed (adds `prisma.vendor.update`), `diffHash 84d43c86fdc53cab`, cycle `VERIFYING`; 20/20; green. Commits `ff6f977`, `462cbd6`, `3ab64e1`, `81ed67b`. Decisions: DEC-011. Known issue: KI-009. Next: Slice 4.

### CP-005: Phase 5 Slice 4 — same Kane workflow proves durable repair

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 5 — prove the repair with an unchanged Kane rerun (Slice 4)
- Objective: Rerun the same immutable Kane objective against the repaired app and gate `VERIFIED` only on a passing rerun plus an independent durable read.
- Work completed:
  - `runner/verify-gate.ts` — pure `decideVerification` (VERIFIED only if requirement hash matches + classification PASSED + durable read == expected); `tests/verify-gate.test.ts` (4 cases).
  - `runner/rerun.ts` — `runVerifyRerun`: finds the `VERIFYING` cycle, checks the requirement hash is unchanged (BR-004), resets to baseline, reruns the same objective as a `verification`-phase KaneRun, does an independent `getVendor()` read, applies the gate, and sets `VERIFIED`/`BLOCKED` + `passedRunId`.
  - `runner:rerun` script; CLI `rerun` command; proof view now renders the failed→patch→passed chain and the passing run.
- Files or assets changed: commit `fdee169` (rerun.ts, verify-gate.ts + test, index.ts, package.json, proof view). Rerun writes DB only; no source files changed by the run.
- Commands or checks run: `npm run build` (green); `npm test` (24/24); `APP_URL=… npm run runner:rerun` against `next start` (one real Kane run); `psql` DB inspection.
- Test results / real evidence:
  - Rerun: `classification: PASSED`, `exitCode: 0`, `decision: VERIFIED`, `durableValue == expectedValue == acct-NEW-2002`.
  - DB cycle: `VERIFIED` with `failedRunId`, `repairAttemptId`, `passedRunId` all set (full chain).
  - DB runs: `baseline|FAILED|1` and `verification|PASSED|0` on the one cycle.
  - DB durable vendor: `acct-NEW-2002` version 2 (requested value persisted).
  - Proof view shows `VERIFIED`.
- Acceptance criteria verified (Slice 4): requirement hash matches the failed run; Kane exit 0 + passed; fresh read returns requested value; one cycle links failed run + patch + passed run; `VERIFIED` is gated server-side (no API/UI path) and unit-tested. (FR-010..012; BR-002/004/007.)
- Functional Core Gate: PASSED — real failed→repair→passed loop with correlated evidence, distinct infra/invariant handling, and reproducibility via reset.
- Decisions: none new. Deviations: none new. Risks introduced: none.
- Known issues: none new.
- Blockers: none new.
- Next exact action: Slice 5 — README + one-command local path + responsive/keyboard baseline + retained fallback evidence; optional Neon+Vercel deploy once credentials are provided.

## Decisions Made During Execution

| ID | Date | Decision | Reason | Plan impact |
|---|---|---|---|---|
| DEC-001 | 2026-08-19 | Kane toolchain validation precedes implementation | Required sponsor/eligibility dependency | Phase 1 prerequisite |
| DEC-002 | 2026-08-19 | One vendor payment-destination workflow | Smallest complete proof | Prevents scope expansion |
| DEC-003 | 2026-08-19 | Terminal `run_end` + exit code is the automation boundary | Official docs; progress display-only | Constrains parser/runner |
| DEC-004 | 2026-08-19 | Kane runner outside Vercel serverless | Kane needs local Chrome/auth | Separate runner and web app |
| DEC-005 | 2026-08-19 | Adopt `codex exec` as adapter | Non-interactive, scoped, sandboxed, machine-readable | Slice 3 uses `codex exec` |
| DEC-006 | 2026-08-19 | Parser keys off located `run_end` + exit + result/reason codes | Progress events lack `type` | FR-005/006 |
| DEC-007 | 2026-08-19 | Postgres, deploy Neon + Vercel | Durable cross-instance store (user choice) | Resolves DEC-003 |
| DEC-008 | 2026-08-19 | Dev uses a dedicated Postgres container; Neon at deploy | No Neon creds in-env; same engine | Neon at Phase 6 |
| DEC-009 | 2026-08-19 | Next 16.3.1 + Prisma 7.9.1 (adapter-pg) | Current majors; verified from bundled docs | Route handlers, prisma-client generator, adapter |
| DEC-010 | 2026-08-19 | Committed inline Kane objective (not `_test.md`) | FR-004 allows it | Rerun re-runs same hashed objective |
| DEC-011 | 2026-08-19 | Repair packet includes exact target source; codex tool timeout retryable | First attempt looped on guesses; exact source fixes it | Reliable Slice 3; BR-005 unaffected |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| DV-001 | 2026-08-19 | ADR-003 preferred SQLite/boilerplate DB | Postgres (Neon+Vercel), dev via local Postgres container | User selected documented ADR-003 alternative | Approved (kickoff) |
| DV-002 | 2026-08-19 | FR-004 mentions a committed `_test.md` | Committed inline agent objective | FR-004 explicitly allows it | Within plan (DEC-010) |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-001 | `kane-cli whoami` + real pass/fail `--agent` runs | Authenticated; exit0/passed and exit1/failed | `/tmp/statemirror-slice0/` |
| CP-001 | `codex exec` constrained edit | exit 0; only target changed | `/tmp/statemirror-slice0/agent-scope/` |
| CP-002 | migrate init + seed + test + build + live HTTP | 5/5; green; divergence; invalid→400 | commit `650fbe9` |
| CP-003 | migrate add_verification + build + test + real `runner:verify` | 18/18; green; BLOCKED/FAILED/exit1/assertion_error | commit `5d1657e`; `psql`; `runner/.runs/` |
| CP-004 | `runner:repair` (2nd attempt) | APPLIED; only `lib/persistence.ts`; diffHash `84d43c86fdc53cab`; VERIFYING | runner JSON; `git diff`; RepairAttempt |
| CP-005 | `runner:rerun` + durable read + gate | PASSED / exit 0; VERIFIED; durable `acct-NEW-2002` v2; chain linked | runner JSON; `psql`; `/verification` |
| CP-006 | Fresh-start, README, deploy checks | Not run | Slice 5 |

## Known Issues

| ID | Severity | Description | Workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond `run_end` not formally versioned | Normalize only observed fields; preserve raw | Keep validating vs real runs |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Runner local/VPS; app deployable separately | Prove judge path in Slice 5 |
| KI-003 | Low | `StateMirror` name not uniqueness-validated | Continue under working title | Validate after core |
| KI-004 | Low | Kane exit 2/3 not empirically forced | Covered by parser fixtures | Optional real timeout later |
| KI-005 | Low | Nested repo under commitless `/root/projects`; stray parent lock | Pinned `turbopack.root`; dedicated `.git` | None; monitor |
| KI-006 | Medium | `npm` reports 3 high-severity vulns | None yet | `npm audit` triage before submission |
| KI-007 | Medium | Next 16 / Prisma 7 newer than training data | Verified from bundled docs | Keep consulting bundled docs |
| KI-008 | Medium | Neon URL + Vercel auth not present | Local Postgres container for dev/judge path | Obtain Neon URL for Phase 6 |
| KI-009 | Low | codex `apply_patch` guesses without exact source | Packet embeds exact target source; bounded retryable timeout | Keep source context in packets |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome + real run | — | Evidenced |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter | — | Evidenced via `codex exec` |
| BLK-003 | Conference registration (user-owned) | Scoring eligibility, not code | MystiqueMide completes externally |
| BLK-004 | RESOLVED (CP-002): persistence/stack + repo init | — | Done |
| BLK-005 | Neon connection string + Vercel auth | Deployed URL only (Phase 6) | Provide at deploy |

## Next Exact Action

Begin Slice 5: write a real README (prerequisites, Kane login boundary, one-command local run, `runner:verify`/`repair`/`rerun`, reset, evidence, architecture, limitations, fallback); add/confirm a documented one-command local path; apply a small responsive/keyboard/accessibility pass on `/` and `/verification`; retain a fallback failed/passed evidence pack and note it; and, only if MystiqueMide provides a Neon `DATABASE_URL` + Vercel access, deploy the web app and verify the judge path. Then proceed to Slices 6–7 (final QA, demo recording, submission) — none of which push/deploy/submit without explicit authorization.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with: Status, Date, Agent, Phase, Objective, Work completed, Files or assets changed, Commands or checks run, Test results, Acceptance criteria verified, Decisions, Deviations, Risks introduced, Known issues, Blockers, Next exact action. Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an `AMD-[number]` amendment stating the original plan, proposed change, evidence/reason, affected requirements/phases/tests/costs/risks, and approval status. Approval must precede any plan change; the amendment is appended here while preserving all prior checkpoint entries.
