# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Phases 1–3 (Slices 0–2) complete; Phase 4 (Slice 3) next
- Current phase: Phase 3 complete → starting Phase 4: constrained coding-agent repair
- Current checkpoint: CP-003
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

- Phase: Phase 4 — Kane evidence drives a constrained source repair (Slice 3).
- Checkpoint: CP-004 (not started).
- Goal: Turn a `BLOCKED` cycle into a real, allowlisted repair. Build the sanitized repair-packet builder (failed criterion + safe Kane summary/reason + permitted evidence refs + repository scope + explicit objective; no secrets, no raw unrestricted evidence), invoke the validated `codex exec` adapter non-interactively scoped to the app persistence path only, enforce one attempt + a file allowlist (BR-005/BR-006), validate the changed-file scope + diff hash, and transition `BLOCKED → REPAIRING → VERIFYING` (or `REPAIR_FAILED`).
- Expected files or assets: `runner/repair/` (packet builder + `codex exec` adapter + diff-scope validator), `RepairAttempt` persistence (extend schema), a forbidden-path negative fixture, and proof-view repair metadata.
- Acceptance criteria: Slice 3 criteria in `PROJECT_PLAN.md`.
- Required verification: real `codex exec` invocation, pre/post diff inspection restricted to the allowlist, and a negative test proving a forbidden-path edit is rejected.

## Current Status

### Completed

- Approved StateMirror concept normalized into a Lean hackathon plan; `PROJECT_PLAN.md` + `PROJECT_STATE.md` created.
- Kane and hackathon facts researched from official sources on 2026-08-19.
- CP-001 (Slice 0) — Kane toolchain proven (auth, headless Chrome, real `--agent` pass/fail runs, `run_end` schema, exit codes). `codex exec` adapter proven (scoped, sandboxed, machine-readable, scope-respecting).
- CP-002 (Slice 1) — Fresh dedicated git repo; Next.js 16 + Prisma 7 (Postgres) app; seeded vendor; submit route that reports `Approved` but does not persist (defect); server read on load; deterministic reset; 5 integration tests; build green; live HTTP reproduction of the divergence.
- CP-003 (Slice 2) — Real Kane blocks the false release. Runner (argv spawn, separate stdout/stderr, `run_end`+exit classification), NDJSON parser, evidence-path safety, VerificationCycle/KaneRun persistence, and a `/verification` proof view. One real Kane run produced a genuine `BLOCKED` cycle (exit 1, `assertion_error.confirmed_product_bug`); 13 new parser/evidence fixtures; total 18 tests passing; build green.

### In Progress

- None. Ready to begin Slice 3.

### Blocked

- RESOLVED (CP-001): Kane toolchain + coding-agent adapter.
- OPEN (user-owned, deploy/scoring only, not blocking Slice 3/4):
  - Conference registration (BLK-003) — external administrative action for MystiqueMide.
  - Neon connection string + Vercel auth (BLK-005) — needed only for the deployed URL in Phase 6.

### Not Started

- Repair-packet builder + `codex exec` adapter wiring + diff-scope validation + RepairAttempt (Slice 3).
- Unchanged rerun, `Verified` gating, proof chain (Slice 4).
- Judgeability, README rewrite, deployment (Neon+Vercel), demo recording, submission (Slices 5–7).

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete
- Date: 2026-08-19
- Agent: Planner
- Phase: Planning
- Objective: Produce and audit the StateMirror plan and state without implementation.
- Work completed: Classified project; locked problem/actor/invariant/proofs; verified Kane agent-mode contract + hackathon rules; sequenced functional slices; defined requirements/model/architecture/security/risks/handoff.
- Files created: `PROJECT_PLAN.md`, `PROJECT_STATE.md`.
- Commands or checks run: Read brief, Kane docs, event page; inspected empty target dir.
- Test results: None (planning only).
- Acceptance criteria verified: Planning gates; sections present; requirements mapped; no implementation created.
- Decisions: Lean planning; one vendor workflow; `run_end`+exit boundary; runner local/VPS; one repair attempt V1; no generic QA/payments/multi-repo.
- Deviations: None. Risks introduced: None.
- Known issues: Kane/agent unverified in-env; evidence sync open; name not validated.
- Blockers: BLK-001, BLK-002, BLK-003.
- Next exact action: Run Phase 1 toolchain validation; append CP-001.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 1 — External toolchain proven (Slice 0)
- Objective: Prove Kane CLI and a non-interactive coding-agent adapter support the closed loop before building.
- Environment: Host `ubuntu-8gb-fsn1-2` (Hetzner VPS), Ubuntu 24.04, Node v22.23.0, headless. Git identity `MystiqueMide <splashmediahub@gmail.com>`.
- Work completed: Verified `kane-cli` 0.8.4 + auth; real passing and failing `--agent` runs; locked `run_end` schema; verified Codex 0.147.0 `exec` controls; controlled scoped `codex exec` edit.
- Files changed: None in repo; scratch under `/tmp/statemirror-slice0/`.
- Commands: `kane-cli --version|--help|whoami`; two `kane-cli run --agent --headless` runs; `codex exec --cd … -s workspace-write --json -o …`.
- Test results: Kane PASS exit0/passed/100/success.complete; Kane FAIL exit1/failed/710/assertion_error.final_verification; Codex exit0, only target file changed.
- Acceptance criteria verified: All Slice 0 criteria; no secrets stored.
- Decisions: DEC-005 (`codex exec` adapter); DEC-006 (parser keys off located `run_end` + exit code + result/reason codes).
- Deviations: None. Risks introduced: None.
- Known issues: Kane exit 2/3 not forced (KI-004).
- Blockers: BLK-003.
- Next exact action: Get persistence/repo decision, then build Slice 1.

### CP-002: Phase 2 Slice 1 — false-success workflow independently observable

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 2 — False-success workflow (Slice 1)
- Objective: Smallest real web app where submitting a new destination reports `Approved` but does not persist, with a genuine server read on load and deterministic reset.
- Stack: Next.js 16.3.1 (App Router, TS, Tailwind v4), Prisma 7.9.1 + `@prisma/adapter-pg`, Postgres. Dev DB = dedicated container `statemirror-postgres` on `127.0.0.1:55432`; `DATABASE_URL` only in gitignored `.env`.
- Work completed: fresh repo (commit `bdde791`); scaffold merged from temp dir; `prisma/schema.prisma` (Vendor), `prisma.config.ts`, `lib/db.ts`, `lib/config.ts`, `lib/persistence.ts` (the intentional non-persisting defect); `app/api/vendor`, `app/api/reset`, `app/page.tsx` (force-dynamic), `app/DestinationForm.tsx`; dark theme; `prisma/seed.ts`; vitest tests; `turbopack.root` pinned.
- Files changed: 35 tracked files (commit `650fbe9`).
- Commands: `docker run` dev Postgres; `prisma migrate dev --name init`; `db:seed`; `npm test` (5/5); `npm run build` (green); live `next start` curl reproduction.
- Test results: 5/5 integration; build green; live HTTP: POST→approved, fresh GET→still `acct-OLD-1001`, invalid→400.
- Acceptance criteria verified (Slice 1): visible Approved; durable unchanged; fresh request shows old value; reset restores baseline; invalid rejected. (FR-001..003, FR-013; BR-001.)
- Decisions: DEC-007/008/009. Deviations: DV-001 (Postgres vs SQLite default; ADR-003 alternative).
- Risks introduced: new deps → 3 npm high vulns (KI-006).
- Known issues: KI-006, KI-007, KI-008.
- Blockers: none blocking; BLK-005 for deploy.
- Next exact action: Begin Slice 2.

### CP-003: Phase 3 Slice 2 — Kane blocks the false release with real evidence

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 3 — Kane blocks the false release (Slice 2)
- Objective: Prove real Kane catches the persistence mismatch after reload and records a `Blocked` cycle with inspectable, safe evidence; classify all exit/path cases; never let infrastructure failures trigger repair.
- Work completed:
  - `runner/requirement.ts` (fixed requirement + immutable objective template + `requirementHash`); `runner/kane.ts` (argv spawn, no shell, separate stdout/stderr, raw output preserved); `runner/parser.ts` (locate terminal `run_end`, classify PASSED/FAILED/INFRA_ERROR/RETRYABLE/MALFORMED via exit + result/reason codes, fail closed); `runner/sanitize.ts` (secret redaction); `runner/evidence.ts` (canonicalize + require path under `~/.testmuai`); `runner/cycle.ts` (reset → run → parse → persist → transition, one-active-cycle guard); `runner/index.ts` (CLI, loads dotenv).
  - Prisma `VerificationCycle` + `KaneRun` models; migration `20260819203412_add_verification`.
  - `lib/verification.ts` + `app/verification/page.tsx` (compact `Blocked` proof view; absent evidence shown as unavailable).
  - UI fix: neutral input placeholder so the reload assertion only passes on true persistence (removes a false-pass path). Link from `/` to `/verification`. `runner:verify` script.
  - Parser + evidence fixtures (`tests/parser.test.ts`, `tests/evidence.test.ts`).
- Files or assets changed: commit `5d1657e` (runner/*, lib/verification.ts, app/verification/*, schema + migration, tests, UI/link/script edits, lib/db.ts + lib/persistence.ts switched to relative imports for tsx portability). Raw Kane output under gitignored `runner/.runs/`.
- Commands or checks run: `prisma migrate dev --name add_verification`; `npm run build` (green); `npm test` (18/18); `APP_URL=… npm run runner:verify` against `next start` (one real Kane run); DB inspection via `psql`.
- Test results / real evidence:
  - Real Kane run → `status: BLOCKED`, `classification: FAILED`, `exitCode: 1`, `reason_code: assertion_error.confirmed_product_bug`; Kane one-liner: "The page says the payment destination change was approved, but after a reload the saved destination is still not the new account."
  - DB: VerificationCycle BLOCKED (requirementHash `6f4e26e044abee44`, expected `acct-NEW-2002`, baseline `acct-OLD-1001`, `failedRunId` set); KaneRun FAILED, exit 1, result_code 740, session/run/testUrl present, no integrity error, parser v1.0.0; `sessionDir` canonicalized under `/root/.testmuai/kaneai/sessions/…`.
  - Fixtures: 9 parser cases (exit 0/1/2/3, missing/multiple `run_end`, mismatch, infra reason_code, redaction) + 4 evidence path-safety cases; build green.
- Acceptance criteria verified (Slice 2): Kane performed submit + visible-success + reload + durable assertion; defective app produced real exit 1 / failed `run_end`; StateMirror recorded summary/reason/exit/run roots + requirement hash; proof view shows failed metadata and keeps `Blocked`; exit 2/3/malformed/unsafe-path cases produce non-repair states. (FR-004..007, FR-012, FR-014; BR-002/003/004; NFR-001..004.)
- Decisions: DEC-010 (use a committed inline agent objective rather than a Kane `_test.md` file — plan FR-004 explicitly allows "or approved agent objective"; keeps authoring deterministic and version-controlled).
- Deviations: Objective-file approach (recorded as DEC-010, allowed by FR-004; not an amendment).
- Risks introduced: each real Kane run consumes credits (~6). Kane result_code varies by assertion type (710 vs 740); parser correctly treats any exit1+failed non-infra as FAILED.
- Known issues: KI-004 now covered by parser fixtures for exit 2/3 (not forced as real runs — acceptable per plan).
- Blockers: none new.
- Next exact action: Begin Slice 3 — build the sanitized repair packet, invoke `codex exec` scoped to the persistence path with a file allowlist and one attempt, validate the diff scope, and transition the cycle toward `VERIFYING`.

## Decisions Made During Execution

| ID | Date | Decision | Reason | Plan impact |
|---|---|---|---|---|
| DEC-001 | 2026-08-19 | Kane toolchain validation precedes implementation | Required sponsor/eligibility dependency | Phase 1 blocking prerequisite |
| DEC-002 | 2026-08-19 | One vendor payment-destination workflow | Smallest complete proof | Prevents scope expansion |
| DEC-003 | 2026-08-19 | Terminal `run_end` + exit code is the automation boundary | Official docs; progress display-only | Constrains parser/runner |
| DEC-004 | 2026-08-19 | Kane runner stays outside Vercel serverless | Kane needs local Chrome/auth | Separate runner and web app |
| DEC-005 | 2026-08-19 | Adopt `codex exec` as the coding-agent adapter | Proven non-interactive, scoped, sandboxed, machine-readable | Slice 3 targets `codex exec`; Qwen fallback |
| DEC-006 | 2026-08-19 | Parser keys off located `run_end` + exit code, reinforced by result/reason codes | Progress events lack `type` | Strengthens FR-005/006 |
| DEC-007 | 2026-08-19 | Persistence = Postgres, deploy target Neon + Vercel (user choice) | Durable cross-instance store | Resolves plan DEC-003; SQLite not used |
| DEC-008 | 2026-08-19 | Dev/local uses a dedicated Postgres container (127.0.0.1:55432); Neon at deploy | No Neon creds in-env; same engine | Unblocks Slice 1; Neon at Phase 6 |
| DEC-009 | 2026-08-19 | Next 16.3.1 + Prisma 7.9.1 (adapter-pg) as scaffolded | Current majors; conventions verified from bundled docs | Route handlers, prisma-client generator, driver adapter |
| DEC-010 | 2026-08-19 | Use a committed inline Kane objective (runner/requirement.ts) instead of a `_test.md` file | FR-004 allows "or approved agent objective"; deterministic + version-controlled; avoids Kane authoring-format risk | Rerun (Slice 4) re-runs the same immutable objective (hash-checked) |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| DV-001 | 2026-08-19 | ADR-003 preferred SQLite/boilerplate DB; DEC-003 open | Use Postgres (Neon+Vercel), dev via local Postgres container | User selected the documented ADR-003 alternative | Approved by user (kickoff); decision, not amendment |
| DV-002 | 2026-08-19 | FR-004 mentions a committed `_test.md` | Use a committed inline agent objective instead | FR-004 explicitly allows "or approved agent objective" | Within plan; recorded as DEC-010 |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-000 | Official Kane + hackathon docs read | Passed as research | `PROJECT_PLAN.md` RF-001..RF-005 |
| CP-001 | `kane-cli whoami` | Authenticated (Mide, prod, valid) | Identity panel (no token stored) |
| CP-001 | Real Kane `--agent` pass/fail runs | exit 0/passed/100 and exit 1/failed/710 | `/tmp/statemirror-slice0/run1.stdout`, `run2.stdout` |
| CP-001 | `codex exec` constrained edit | exit 0; only target file changed | `/tmp/statemirror-slice0/agent-scope/` |
| CP-002 | `prisma migrate dev --name init` | Applied `20260819201618_init` | `prisma/migrations/` |
| CP-002 | `npm test` (vitest) | 5/5 passing | test run |
| CP-002 | `npm run build` | Green; routes dynamic | build output |
| CP-002 | Live HTTP reproduction | Approved but fresh GET unchanged; invalid→400 | `next start` curl session |
| CP-003 | `prisma migrate dev --name add_verification` | Applied `20260819203412_add_verification` | `prisma/migrations/` |
| CP-003 | `npm run build` + `npm test` | Green; 18/18 | build + vitest output |
| CP-003 | Real Kane `runner:verify` vs defective app | BLOCKED / FAILED / exit 1 / assertion_error.confirmed_product_bug | runner JSON summary; `runner/.runs/<cycleId>/` (gitignored) |
| CP-003 | DB inspection (psql) | Cycle BLOCKED + KaneRun FAILED; sessionDir canonicalized under `~/.testmuai`; no integrity error | `VerificationCycle` / `KaneRun` rows |
| CP-004 | Real `codex exec` repair + diff-scope validation | Not run | Slice 3 |

## Known Issues

| ID | Severity | Description | Workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond `run_end` not formally versioned | Normalize only observed fields; preserve raw | Keep validating vs real runs; fail closed |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Runner local/VPS; app deployable separately | Prove judge path in Slice 5 |
| KI-003 | Low | `StateMirror` name not uniqueness-validated | Continue under working title | Validate after Functional Core Gate |
| KI-004 | Low | Kane exit 2/3 not empirically forced | Covered by parser fixtures | Optional: force one real timeout later |
| KI-005 | Low | Nested repo under commitless `/root/projects`; stray parent package-lock | Pinned `turbopack.root`; dedicated `.git` | None; monitor tooling warnings |
| KI-006 | Medium | `npm` reports 3 high-severity vulns | None yet | `npm audit` triage before submission |
| KI-007 | Medium | Next 16 / Prisma 7 newer than training data | Verified from bundled docs / observed behavior | Continue consulting bundled docs |
| KI-008 | Medium | Neon connection string + Vercel auth not present | Local Postgres container for dev/judge path | Obtain Neon URL for Phase 6 deploy |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome + real run | — | Evidenced |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter | — | Evidenced via `codex exec` |
| BLK-003 | Conference registration (user-owned) | Scoring eligibility, not code | MystiqueMide completes externally and confirms |
| BLK-004 | RESOLVED (CP-002): persistence/stack decision + repo init | — | Postgres; repo initialized; app scaffolded |
| BLK-005 | Neon connection string + Vercel auth | Deployed URL only (Phase 6) | Provide Neon `DATABASE_URL` + Vercel access at deploy |

## Next Exact Action

Begin Slice 3: build the sanitized repair-packet builder (failed acceptance criterion + safe Kane summary/reason + permitted evidence refs + repository scope + explicit objective; no secrets, no raw unrestricted evidence). Invoke the validated `codex exec` adapter non-interactively, scoped by `--cd`/`-s workspace-write` to the app persistence path only, with a file allowlist and exactly one attempt (BR-005/BR-006). Validate the changed-file set against the allowlist and compute a diff hash; reject and stop on any forbidden-path edit. Persist a `RepairAttempt`, transition `BLOCKED → REPAIRING → VERIFYING` (or `REPAIR_FAILED`), and add a forbidden-path negative fixture.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with: Status, Date, Agent, Phase, Objective, Work completed, Files or assets changed, Commands or checks run, Test results, Acceptance criteria verified, Decisions, Deviations, Risks introduced, Known issues, Blockers, Next exact action.

Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an amendment with an `AMD-[number]` identifier stating the original plan, proposed change, evidence and reason, affected requirements/phases/tests/costs/risks, and approval status. Required approval must be obtained before updating the plan, and the amendment appended here while preserving all prior checkpoint entries.
