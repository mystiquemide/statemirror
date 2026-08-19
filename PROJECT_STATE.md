# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Phase 1 (Slice 0) and Phase 2 (Slice 1) complete; Phase 3 (Slice 2) next
- Current phase: Phase 2 complete → starting Phase 3: Kane blocks the false release
- Current checkpoint: CP-002
- Last updated: 2026-08-19
- Last agent: Executor
- Planning confidence: 84/100, Medium

## Source of Truth Order

1. Repository or observable system state
2. Executed verification evidence
3. Approved `PROJECT_PLAN.md`
4. `PROJECT_STATE.md`
5. Unverified notes

The repository proves what exists.

The plan defines intended scope, design, phases, and acceptance criteria.

The state file records execution history, current status, decisions, deviations, blockers, evidence, and handoff context.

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

- Phase: Phase 3 — Kane blocks the false release with real evidence (Slice 2).
- Checkpoint: CP-003 (not started).
- Goal: Author one committed Kane `_test.md` (or agent objective) that submits a new destination, observes visible `Approved`, reloads/revisits, and asserts the durable server-backed destination — proving Kane catches the persistence mismatch (real exit 1 / `run_end.status=failed`). Build the StateMirror runner (argument-array spawn, separate stdout/stderr, exit-code + `result_code`/`reason_code` classification, evidence-path canonicalization under the Kane session root) and a `Blocked` verification cycle + compact failed proof view.
- Expected files or assets: `kane/vendor-destination_test.md`, `runner/` orchestrator + Kane invoker + NDJSON parser, verification-cycle + KaneRun persistence (extend Prisma schema), parser fixtures for exit 0/1/2/3 and unsafe paths, a `Blocked` proof view.
- Acceptance criteria: Slice 2 criteria in `PROJECT_PLAN.md`.
- Required verification: one real Kane failed run against the defective app + parser/exit/path fixtures; infrastructure failures must not trigger repair.

## Current Status

### Completed

- Approved StateMirror concept normalized into a Lean hackathon plan.
- Kane and hackathon facts researched from official sources on 2026-08-19.
- `PROJECT_PLAN.md` and `PROJECT_STATE.md` created.
- CP-001 (Slice 0) — Kane toolchain proven (auth, headless Chrome, real `--agent` pass/fail runs, `run_end` schema, exit codes). Codex adapter proven (`codex exec`, scoped, sandboxed, machine-readable, scope-respecting).
- CP-002 (Slice 1) — Fresh dedicated git repo initialized (`main`); Next.js 16 + Prisma 7 (Postgres) app scaffolded; single seeded vendor; destination submit route that reports `Approved` but does NOT persist (the false-success defect); genuine server-side read on load; deterministic reset; integration tests (5 passing); production build green; live HTTP reproduction confirmed the divergence.

### In Progress

- None. Ready to begin Slice 2.

### Blocked

- RESOLVED (CP-001): Kane toolchain + coding-agent adapter.
- OPEN (user-owned, deploy/scoring only, not blocking Slice 2/3/4):
  - Conference registration (BLK-003) — external administrative action for MystiqueMide.
  - Neon connection string + Vercel auth (BLK-005) — needed only for the deployed URL in Phase 6; local/VPS build proceeds on the dedicated dev Postgres.

### Not Started

- Kane `_test.md` authoring and the StateMirror runner/parser (Slice 2).
- Repair-packet builder + `codex exec` adapter wiring + diff scope validation (Slice 3).
- Unchanged rerun, `Verified` gating, and proof chain (Slice 4).
- Judgeability, README rewrite, deployment (Neon+Vercel), demo recording, submission (Slices 5–7).

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete
- Date: 2026-08-19
- Agent: Planner
- Phase: Planning
- Objective: Produce and audit the StateMirror project plan and execution state without implementation.
- Work completed: Classified the project; locked problem/actor/invariant/proofs; verified Kane agent-mode contract and hackathon rules from official docs; sequenced functional vertical slices; defined requirements, data/state model, architecture, security controls, risks, and handoff protocol.
- Files created: `PROJECT_PLAN.md`, `PROJECT_STATE.md`.
- Commands or checks run: Read idea brief, Kane docs, hackathon event page; inspected empty target directory.
- Test results: None (planning only).
- Acceptance criteria verified: Planning gates; required sections present; requirements mapped to phases; no implementation created.
- Decisions: Lean planning; one vendor workflow; `run_end`+exit code as automation boundary; runner local/VPS; one repair attempt V1; no generic QA/payments/multi-repo.
- Deviations: None.
- Risks introduced: None.
- Known issues: Kane/agent unverified in-env; evidence sync open; name not validated.
- Blockers: BLK-001 (Kane), BLK-002 (adapter), BLK-003 (signup/registration/actual run).
- Next exact action: Run Phase 1 toolchain validation and append CP-001.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 1 — External toolchain proven (Slice 0)
- Objective: Prove Kane CLI and a non-interactive coding-agent adapter can support the closed loop before building the product.
- Environment observed: Host `ubuntu-8gb-fsn1-2` (Hetzner VPS), Ubuntu 24.04, Node v22.23.0, headless (`DISPLAY` empty). Git identity `MystiqueMide <splashmediahub@gmail.com>`.
- Work completed: Verified `kane-cli` 0.8.4 surface; confirmed Kane auth (profile `Mide`, prod, valid); real passing `--agent` run (example.com) and real failing run; locked `run_end` schema; verified Codex 0.147.0 logged in and `codex exec` controls; controlled `codex exec` edit respected file scope.
- Files or assets changed: None in repo. Scratch validation artifacts under `/tmp/statemirror-slice0/`.
- Commands or checks run: `kane-cli --version|--help|whoami`; `google-chrome --version`; two `kane-cli run "..." --agent --headless` runs; `codex exec --cd <tmp> -s workspace-write --json -o <file> "..."`.
- Test results: Kane PASS exit 0 / `run_end.status=passed` / `result_code 100` / `success.complete`. Kane FAIL exit 1 / `failed` / `result_code 710` / `assertion_error.final_verification`. Codex exit 0, only target file changed.
- Acceptance criteria verified: All Slice 0 criteria met; no secrets stored.
- Decisions: DEC-005 (adopt `codex exec` adapter); DEC-006 (parser keys off located `run_end` + exit code, reinforced by result/reason codes).
- Deviations: None.
- Risks introduced: None (validation only).
- Known issues: Kane exit 2/3 not yet forced (KI-004).
- Blockers: BLK-003 (registration, user-owned).
- Next exact action: Get persistence/repo decision, then build Slice 1.

### CP-002: Phase 2 Slice 1 — false-success workflow independently observable

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 2 — False-success workflow (Slice 1)
- Objective: Build the smallest real web app where submitting a new vendor payment destination reports `Approved` but does not persist, with a genuine server-side read on load and deterministic reset.
- Stack decisions realized: Next.js 16.3.1 (App Router, TS, Tailwind v4), Prisma 7.9.1 with the `@prisma/adapter-pg` driver adapter, Postgres. Dev database is a dedicated Docker container `statemirror-postgres` on `127.0.0.1:55432` (isolated from other projects' Postgres on 5432/5433). `DATABASE_URL` lives only in gitignored `.env`.
- Work completed:
  - Initialized a fresh dedicated git repo on `main` (first commit `bdde791`).
  - Scaffolded Next.js into a temp dir and merged (avoids create-next-app non-empty-dir conflict with planning docs).
  - `prisma/schema.prisma` (Vendor model), `prisma.config.ts` (Prisma 7 config + dotenv), `lib/db.ts` (adapter singleton), `lib/config.ts`, `lib/persistence.ts` (getVendor / resetVendor / normalizeDestination / **approveDestinationChange = the intentional non-persisting defect**).
  - Route handlers `app/api/vendor/route.ts` (GET durable read, POST approve) and `app/api/reset/route.ts`; server page `app/page.tsx` (`force-dynamic`, renders durable value + `data-testid`s); client `app/DestinationForm.tsx`; dark theme; `prisma/seed.ts`.
  - Vitest integration tests (`tests/persistence.test.ts`), `vitest.config.ts`.
  - `next.config.ts` pins `turbopack.root` to the project (parent `/root/projects` has a stray package-lock.json).
- Files or assets changed: 35 tracked files (commit `650fbe9`). `.env` (gitignored) holds the dev DB URL; `generated/`, `.next/`, `node_modules/` gitignored.
- Commands or checks run:
  - `docker run` dedicated `statemirror-postgres` on 127.0.0.1:55432; verified `select 1`.
  - `prisma migrate dev --name init` → migration `20260819201618_init` applied.
  - `npm run db:seed` → seeded `demo-vendor acct-OLD-1001`.
  - `npm test` → 5/5 passing.
  - `npm run build` → compiled, TypeScript passed; `/`, `/api/vendor`, `/api/reset` all dynamic.
  - Live `next start` HTTP reproduction (fresh curl client).
- Test results:
  - Integration: 5/5 pass (durable read; approved-but-not-persisted; invalid-input rejection; normalization; reset).
  - Build: green.
  - Live HTTP: reset→`acct-OLD-1001`; POST→`{status:"approved",requestedDestination:"acct-NEW-2002"}`; fresh GET→still `acct-OLD-1001` (divergence); page renders old durable value; invalid input→HTTP 400.
- Acceptance criteria verified (Slice 1): visible `Approved`; durable record unchanged in defective baseline; fresh request shows old value; reset restores baseline (no evidence deleted); invalid input rejected before mutation. (FR-001, FR-002, FR-003, FR-013; BR-001.)
- Decisions: DEC-007, DEC-008, DEC-009 (see table).
- Deviations: Persistence uses Postgres (plan default preferred SQLite). This selects ADR-003's documented alternative under its "cross-instance durability / deployment" trigger and the user's explicit choice; recorded as a decision (DEC-007), not a plan amendment. No scope/requirement/invariant change.
- Risks introduced: New dependencies (Prisma 7, adapter-pg, tailwind, vitest, tsx, dotenv) — `npm` reports 3 high-severity vulns to audit before submission (KI-006).
- Known issues: KI-006 (npm high vulns), KI-007 (Next 16 / Prisma 7 are newer-than-training majors — verified conventions from bundled docs/observed init), KI-008 (Neon creds required for the deployed URL).
- Blockers: None blocking Slice 2. BLK-005 (Neon/Vercel) affects only Phase 6 deploy.
- Next exact action: Begin Slice 2 — author the Kane `_test.md`, build the runner/parser, and produce a real `Blocked` cycle with inspectable evidence.

## Decisions Made During Execution

| ID | Date | Decision | Reason | Plan impact |
|---|---|---|---|---|
| DEC-001 | 2026-08-19 | Kane toolchain validation precedes product implementation | Kane is the required sponsor/eligibility dependency | Phase 1 blocking prerequisite |
| DEC-002 | 2026-08-19 | One vendor payment-destination workflow | Smallest complete proof of durable vs visible success | Prevents scope expansion |
| DEC-003 | 2026-08-19 | Terminal `run_end` + exit code is the automation boundary | Official docs; progress events display-only | Constrains parser/runner |
| DEC-004 | 2026-08-19 | Kane runner stays outside Vercel serverless | Kane needs local Chrome/auth | Separate runner and web app |
| DEC-005 | 2026-08-19 | Adopt `codex exec` as the coding-agent adapter | Proven non-interactive, scoped, sandboxed, machine-readable | Slice 3 targets `codex exec`; Qwen is fallback |
| DEC-006 | 2026-08-19 | Parser keys off located `run_end` + exit code, reinforced by `result_code`/`reason_code` | Progress events lack `type`; result/reason codes separate pass/fail cleanly | Strengthens FR-005/FR-006 |
| DEC-007 | 2026-08-19 | Persistence = Postgres, deploy target Neon + Vercel (user choice) | Durable cross-instance store for a deployed app; matches ADR-003 alternative | Resolves plan DEC-003; SQLite not used |
| DEC-008 | 2026-08-19 | Dev/local uses a dedicated Postgres Docker container (127.0.0.1:55432); Neon wired at deploy | No Neon creds in-env; same engine → switching is a DATABASE_URL change | Unblocks Slice 1 now; Neon at Phase 6 |
| DEC-009 | 2026-08-19 | Use Next 16.3.1 + Prisma 7.9.1 (adapter-pg) as scaffolded | Current `create-next-app`/Prisma majors; conventions verified from bundled docs | Route handlers, `prisma-client` generator, driver adapter required |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| DV-001 | 2026-08-19 | ADR-003 preferred SQLite/boilerplate DB; DEC-003 open | Use Postgres (Neon+Vercel), dev via local Postgres container | User selected the documented ADR-003 alternative for deployable durability | Approved by user (kickoff answer); recorded as decision, not amendment |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-000 | Official Kane + hackathon docs read | Passed as research | `PROJECT_PLAN.md` RF-001..RF-005 |
| CP-001 | `kane-cli whoami` | Authenticated (Mide, prod, valid) | Identity panel (no token stored) |
| CP-001 | Real Kane `--agent` pass/fail runs | exit 0/passed/100 and exit 1/failed/710 | `/tmp/statemirror-slice0/run1.stdout`, `run2.stdout` |
| CP-001 | `codex exec` constrained edit | exit 0; only target file changed | `/tmp/statemirror-slice0/agent-scope/` |
| CP-002 | `prisma migrate dev --name init` | Applied `20260819201618_init` | `prisma/migrations/` |
| CP-002 | `npm run db:seed` | Seeded `demo-vendor acct-OLD-1001` | seed stdout |
| CP-002 | `npm test` (vitest) | 5/5 passing | test run 2026-08-19 |
| CP-002 | `npm run build` | Green; routes dynamic | build output |
| CP-002 | Live HTTP reproduction | Approved but fresh GET unchanged (`acct-OLD-1001`); invalid→400 | `next start` curl session |
| CP-003 | Real Kane failed run vs defective app | Not run | Slice 2 |

## Known Issues

| ID | Severity | Description | Workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond `run_end` not formally versioned | Normalize only observed fields; preserve raw | Keep validating vs real runs; fail closed on missing fields |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Runner stays local/VPS; app deployable separately | Prove judge path in Slice 5 |
| KI-003 | Low | `StateMirror` name not uniqueness-validated | Continue under working title | Validate after Functional Core Gate |
| KI-004 | Medium | Kane exit 2/3 not yet empirically observed | Parser fixtures + one bounded timeout in Slice 2 | Confirm real exit 2/3 before Slice 2 exit gate |
| KI-005 | Low | `/root/projects` is a commitless git repo; StateMirror is a nested dedicated repo; stray parent package-lock.json | Pinned `turbopack.root`; dedicated `.git` | None needed; monitor tooling warnings |
| KI-006 | Medium | `npm` reports 3 high-severity vulns after adding Prisma toolchain | None yet | Run `npm audit`, triage before submission (security gate) |
| KI-007 | Medium | Next 16 / Prisma 7 are newer than training data | Verified from bundled Next docs + observed Prisma init | Continue consulting `node_modules/next/dist/docs` and Prisma errors |
| KI-008 | Medium | Neon connection string + Vercel auth not present in-env | Local Postgres container for dev/judge path | Obtain Neon URL for Phase 6 deploy |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome + real `--agent` run | — | Evidenced |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter | — | Evidenced via `codex exec` |
| BLK-003 | Conference registration (user-owned) | Scoring eligibility, not code | MystiqueMide completes externally and confirms |
| BLK-004 | RESOLVED (CP-002): persistence/stack decision + repo init | — | Postgres chosen; repo initialized; app scaffolded |
| BLK-005 | Neon connection string + Vercel auth | Deployed URL only (Phase 6) | Provide Neon `DATABASE_URL` and Vercel access when deploying |

## Next Exact Action

Begin Slice 2: author `kane/vendor-destination_test.md` (submit → observe `Approved` → reload → assert durable server-backed destination), build the StateMirror runner (argument-array spawn of `kane-cli ... --agent`, separate stdout/stderr capture, locate terminal `run_end`, classify exit 0/1/2/3 with `result_code`/`reason_code`, canonicalize evidence paths under the Kane session root), extend the Prisma schema with VerificationCycle + KaneRun, persist a real `Blocked` cycle from a genuine failing Kane run against the defective app, and render a compact failed proof view. Add parser fixtures for exit 0/1/2/3 and unsafe/traversal paths; ensure infrastructure failures never trigger repair.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with: Status, Date, Agent, Phase, Objective, Work completed, Files or assets changed, Commands or checks run, Test results, Acceptance criteria verified, Decisions, Deviations, Risks introduced, Known issues, Blockers, Next exact action.

Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an amendment with an `AMD-[number]` identifier stating the original plan, proposed change, evidence and reason, affected requirements/phases/tests/costs/risks, and approval status. Required approval must be obtained before updating the plan, and the amendment appended here while preserving all prior checkpoint entries.
