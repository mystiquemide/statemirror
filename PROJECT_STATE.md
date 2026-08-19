# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Functional Core Gate PASSED; judgeable and published to GitHub; remaining work is submission-only (demo video, registration, optional deploy)
- Repository: https://github.com/mystiquemide/statemirror (public, default `main`)
- Current phase: Phase 6 (Slice 5) local work complete → Phase 7 (submission) is user-owned
- Current checkpoint: CP-006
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

- Phase: Phase 7 — submission evidence (user-owned; no autonomous external actions).
- Checkpoint: CP-007 (not started; gated on user actions).
- Goal: Freeze the submission: record the ≤3:00 demo (script in `docs/DEMO.md`), confirm links work incognito, complete the hackathon form, and confirm conference registration. Optionally deploy to Vercel + Neon once a `DATABASE_URL` and Vercel access are provided.
- Expected files or assets: none required in-repo beyond what exists; optional deploy config if credentials arrive.
- Acceptance criteria: submission requirements in `PROJECT_PLAN.md` (Phase 7); Definition of Done.
- Required verification: fresh-start run (done locally), timed demo (manual), incognito link check (manual), repo history check (done), optional live-route check if deployed.

## Current Status

### Completed

- Approved concept → Lean plan; `PROJECT_PLAN.md` + `PROJECT_STATE.md`.
- Kane and hackathon facts researched from official sources (2026-08-19).
- CP-001 (Slice 0) — Kane toolchain + `codex exec` adapter proven with real runs.
- CP-002 (Slice 1) — Next.js 16 + Prisma 7 (Postgres) app; non-persisting defect; server read; reset; tests; live HTTP reproduction.
- CP-003 (Slice 2) — Real Kane blocks the false release: runner/parser/evidence/cycle/proof view; genuine `BLOCKED` cycle.
- CP-004 (Slice 3) — Constrained real repair via `codex exec`; real allowlisted change to `lib/persistence.ts`; scope validated; cycle `VERIFYING`.
- CP-005 (Slice 4) — Repair proven by unchanged Kane rerun → `VERIFIED` (durable `acct-NEW-2002` v2); full failed→patch→passed chain. **Functional Core Gate PASSED.**
- CP-006 (Slice 5) — Judgeability (local): real README, `scripts/dev-db.sh` one-command Postgres, `npm run setup`, `runner:export` → sanitized `docs/PROOF.md`, `docs/DEMO.md` (3-min script + QA + submission gates), focus-visible a11y. Standards gate: lint clean, 24/24 tests, build green, `npm audit` triaged (dev-only accepted risk).
- Published to GitHub (user-authorized): public repo https://github.com/mystiquemide/statemirror, `main` == `origin/main` (14 commits); `.env`, `node_modules`, generated client, and `runner/.runs` excluded; secret scan clean before push.

### In Progress

- None (code/docs). Remaining items are user-owned submission actions.

### Blocked

- RESOLVED (CP-001): Kane toolchain + coding-agent adapter.
- OPEN (user-owned):
  - Conference registration (BLK-003) — external.
  - Neon `DATABASE_URL` + Vercel auth (BLK-005) — only for an optional public URL.
  - Demo video recording + submission form (Phase 7) — external/manual.

### Not Started

- Demo video recording; submission form; optional Vercel+Neon deploy.

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete · Date: 2026-08-19 · Agent: Planner · Phase: Planning
- Work: Classified project; locked problem/actor/invariant/proofs; verified Kane + hackathon facts; sequenced slices; defined requirements/model/architecture/security/risks/handoff.
- Decisions: Lean planning; one vendor workflow; `run_end`+exit boundary; runner local/VPS; one repair attempt; no generic QA/payments/multi-repo. Blockers: BLK-001/002/003.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete · Date: 2026-08-19 · Agent: Executor
- Environment: Hetzner VPS `ubuntu-8gb-fsn1-2`, Node v22.23.0, headless. Git identity `MystiqueMide <splashmediahub@gmail.com>`.
- Work/results: `kane-cli` 0.8.4 + auth; real pass (exit0/passed/100) + fail (exit1/failed/710) `--agent` runs; `run_end` schema; `codex exec` scoped edit respected scope.
- Decisions: DEC-005, DEC-006. Blockers: BLK-003.

### CP-002: Phase 2 Slice 1 — false-success workflow observable

- Status: Complete · Date: 2026-08-19 · Agent: Executor
- Stack: Next.js 16.3.1 + Prisma 7.9.1 + `@prisma/adapter-pg`, Postgres; dev DB container `statemirror-postgres` on `127.0.0.1:55432`; `DATABASE_URL` only in gitignored `.env`.
- Work/results: fresh repo (`bdde791`); Vendor model; non-persisting defect; API routes; force-dynamic page; seed; 5/5 tests; live HTTP divergence; invalid→400. (Commit `650fbe9`.) Decisions: DEC-007/008/009. Deviations: DV-001.

### CP-003: Phase 3 Slice 2 — Kane blocks the false release

- Status: Complete · Date: 2026-08-19 · Agent: Executor
- Work/results: runner (argv spawn; parser locate `run_end` + classify; sanitize; evidence path safety; cycle + guard; CLI); VerificationCycle + KaneRun (migration `add_verification`); `/verification`; neutral placeholder; real Kane → BLOCKED/FAILED/exit1/`assertion_error.confirmed_product_bug`; sessionDir under `~/.testmuai`; 18/18; green. (Commit `5d1657e`.) Decisions: DEC-010. Deviations: DV-002.

### CP-004: Phase 4 Slice 3 — Kane evidence drives a constrained repair

- Status: Complete · Date: 2026-08-19 · Agent: Executor
- Work/results: `runner/repair/` (allowlist + validate + diffHash + revert; sanitized packet incl. exact source; `codex exec` adapter, DATABASE_URL stripped; one-decisioned-attempt + retryable timeout); `RepairAttempt` (migration `add_repair`); first attempt timed out (guessed patches; retryable), second APPLIED — only `lib/persistence.ts` changed (adds `prisma.vendor.update`), `diffHash 84d43c86fdc53cab`, cycle `VERIFYING`; 20/20; green. Commits `ff6f977`,`462cbd6`,`3ab64e1`,`81ed67b`. Decisions: DEC-011. KI-009.

### CP-005: Phase 5 Slice 4 — same Kane workflow proves durable repair

- Status: Complete · Date: 2026-08-19 · Agent: Executor
- Work/results: `runner/verify-gate.ts` (pure gate) + test; `runner/rerun.ts`; `rerun` CLI; proof-chain view. Real rerun → PASSED/exit0; independent durable read == `acct-NEW-2002` (v2); cycle `VERIFIED` linking failed+repair+passed; runs `baseline|FAILED|1` + `verification|PASSED|0`; 24/24; green. (Commit `fdee169`.) **Functional Core Gate PASSED.**

### CP-006: Phase 6 Slice 5 — product credibility & judgeability (local)

- Status: Complete (local judgeability; deploy deferred to user)
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 6 — product credibility and judge amplification (Slice 5)
- Objective: Make the real workflow fresh-start reproducible and judgeable without expanding scope.
- Work completed:
  - `README.md` rewrite: problem, the loop, invariant, live proof, architecture, prerequisites (incl. Kane + codex login boundary), one-command quick start, run-the-loop commands, evidence locations, tests, limitations/reality checks, fallback regeneration.
  - `scripts/dev-db.sh` (dedicated loopback Postgres + writes `.env`); `npm run setup` (`prisma migrate deploy` + seed).
  - `runner/export.ts` + `runner:export` → sanitized `docs/PROOF.md` (real VERIFIED cycle; share token omitted, no secrets).
  - `docs/DEMO.md` (≤3:00 demo script + fresh-start QA checklist + user-owned submission gates).
  - `:focus-visible` outline for keyboard accessibility (NFR-007).
- Files or assets changed: commit `5824ca6` (README, scripts/, runner/export.ts, runner/index.ts export command, docs/DEMO.md, docs/PROOF.md, globals.css, package.json). `.env` still untracked.
- Commands or checks run: `npm run lint` (clean); `npm test` (24/24); `npm run build` (green); `npm audit --audit-level=high`; `runner:export` (wrote docs/PROOF.md).
- Test results: lint 0; 24/24 tests; build green; audit = 3 high, all `deepmerge-ts` via the Prisma CLI (`prisma`→`@prisma/config`).
- Acceptance criteria verified (Slice 5): fresh-start commands documented and mirror executed steps; app serves `/` in a few seconds (well under 30s, observed in Slices 1/2/4); no dead primary controls; failed+passed evidence inspectable (`/verification` + `docs/PROOF.md`); repo age/identity correct. Demo recording + form are user-owned (Phase 7).
- Decisions: none new.
- Deviations: none new.
- Risks introduced: none.
- Known issues: KI-006 reclassified as an accepted dev-only risk (see table).
- Blockers: none new (deploy = BLK-005; registration = BLK-003; both user-owned).
- Next exact action: user-owned Phase 7 — record the demo, complete registration + submission form, optionally provide Neon/Vercel credentials for a public URL.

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
| DEC-011 | 2026-08-19 | Repair packet includes exact target source; codex tool timeout retryable | First attempt looped on guesses | Reliable Slice 3; BR-005 unaffected |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| DV-001 | 2026-08-19 | ADR-003 preferred SQLite/boilerplate DB | Postgres (Neon+Vercel), dev via local Postgres container | User selected documented ADR-003 alternative | Approved (kickoff) |
| DV-002 | 2026-08-19 | FR-004 mentions a committed `_test.md` | Committed inline agent objective | FR-004 explicitly allows it | Within plan (DEC-010) |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-001 | `kane-cli whoami` + real pass/fail runs; `codex exec` edit | Authenticated; exit0/exit1; scoped edit | `/tmp/statemirror-slice0/` |
| CP-002 | migrate init + seed + test + build + live HTTP | 5/5; green; divergence; invalid→400 | commit `650fbe9` |
| CP-003 | add_verification + build + test + real `runner:verify` | 18/18; green; BLOCKED/FAILED/exit1 | commit `5d1657e`; `psql` |
| CP-004 | `runner:repair` (2nd) | APPLIED; only `lib/persistence.ts`; diffHash `84d43c86fdc53cab`; VERIFYING | runner JSON; `git diff` |
| CP-005 | `runner:rerun` + durable read + gate | PASSED/exit0; VERIFIED; durable `acct-NEW-2002` v2; chain linked | runner JSON; `psql`; `/verification` |
| CP-006 | lint + test + build + audit + export | lint 0; 24/24; green; audit 3-high (dev-only); `docs/PROOF.md` written | commit `5824ca6` |
| CP-007 | Demo recording + submission + optional deploy | Not run (user-owned) | Phase 7 |

## Known Issues

| ID | Severity | Description | Status / workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond `run_end` not formally versioned | Normalize only observed fields; preserve raw | Keep validating vs real runs |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Runner local/VPS; app deployable separately | Judge path documented (local) |
| KI-003 | Low | `StateMirror` name not uniqueness-validated | Continue under working title | Validate if time permits |
| KI-004 | Low | Kane exit 2/3 not empirically forced | Covered by parser fixtures | Optional real timeout later |
| KI-005 | Low | Nested repo under commitless `/root/projects`; stray parent lock | Pinned `turbopack.root`; dedicated `.git` | None; monitor |
| KI-006 | High (accepted) | 3 high vulns: `deepmerge-ts` via the Prisma **CLI** (`prisma`→`@prisma/config`), stack-exhaustion DoS on recursive merges | ACCEPTED: dev-only CLI dep, not in the app runtime bundle; config is static/trusted; `audit fix --force` downgrades to Prisma 6 (breaking) | Upgrade when Prisma ships a non-breaking `@prisma/config`/`deepmerge-ts` bump |
| KI-007 | Medium | Next 16 / Prisma 7 newer than training data | Verified from bundled docs | Keep consulting bundled docs |
| KI-008 | Medium | Neon URL + Vercel auth not present | Local Postgres for dev/judge path | Provide for optional deploy |
| KI-009 | Low | codex `apply_patch` guesses without exact source | Packet embeds exact source; bounded retryable timeout | Keep source context in packets |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome + real run | — | Evidenced |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter | — | Evidenced via `codex exec` |
| BLK-003 | Conference registration (user-owned) | Scoring eligibility, not code | MystiqueMide completes externally |
| BLK-004 | RESOLVED (CP-002): persistence/stack + repo init | — | Done |
| BLK-005 | Neon connection string + Vercel auth | Optional public URL only | Provide at deploy |

## Next Exact Action

User-owned Phase 7 (no autonomous external actions): record the ≤3:00 demo using `docs/DEMO.md`, verify links in incognito, complete the hackathon submission form, and confirm conference registration. Optional: provide a Neon `DATABASE_URL` + Vercel access to publish a live URL (the executor can then wire and verify the deploy). The functional product and its proof are complete and reproducible locally/VPS.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with: Status, Date, Agent, Phase, Objective, Work completed, Files or assets changed, Commands or checks run, Test results, Acceptance criteria verified, Decisions, Deviations, Risks introduced, Known issues, Blockers, Next exact action. Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an `AMD-[number]` amendment stating the original plan, proposed change, evidence/reason, affected requirements/phases/tests/costs/risks, and approval status. Approval must precede any plan change; the amendment is appended here while preserving all prior checkpoint entries.
