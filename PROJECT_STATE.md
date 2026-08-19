# StateMirror Project State

## Project

- Plan file: `PROJECT_PLAN.md`
- Status: In progress — Phase 1 (Slice 0) toolchain proven; awaiting stack/repo decision before Phase 2
- Current phase: Phase 1: External toolchain proven — Slice 0 COMPLETE
- Current checkpoint: CP-001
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

- Phase: Transitioning Phase 1 → Phase 2 (Slice 1: false-success workflow).
- Checkpoint: CP-001 complete; CP-002 not started (blocked on one decision, below).
- Goal: Slice 0 toolchain proof is complete — real Kane and real `codex exec` validated on this VPS. Next objective (CP-002 / Slice 1) is the smallest real web app in which submitting a new vendor payment destination shows `Approved` but does NOT persist, with a genuine server-backed read on reload and a deterministic reset.
- Blocking decision before CP-002: persistence/deployment approach (plan DEC-003/DEC-004) and initialization of a fresh, dedicated git repository for eligibility (plan ASM-003).
- Expected files or assets (CP-002, pending decision): Next.js app scaffold, one seeded vendor record + durable store, destination submit route with the deliberate persistence defect, server read on load, reset endpoint/script, integration tests.
- Acceptance criteria (CP-002): Slice 1 criteria in `PROJECT_PLAN.md`.
- Required verification (CP-002): integration tests + manual fresh-browser reproduction of visible-success-without-persistence.

## Current Status

### Completed

- Approved StateMirror concept normalized into a Lean hackathon plan.
- Kane and hackathon facts researched from official sources on 2026-08-19.
- Functional vertical-slice sequence, winning invariant, proof paths, threat model, requirements, and submission gates planned.
- `PROJECT_PLAN.md` and `PROJECT_STATE.md` created as the only project artifacts.
- CP-001 (Slice 0) — Kane toolchain PROVEN on this VPS (`ubuntu-8gb-fsn1-2`, headless): `kane-cli` 0.8.4, authenticated (profile `Mide`, env `prod`, method `basic`, user `mide27145`, token valid), headless Google Chrome 149.0.7827.155. Two real `--agent` runs produced parseable terminal `run_end`: a passing assertion (exit 0, `status: passed`, `result_code: 100`, `reason_code: success.complete`) and a deliberately failing assertion (exit 1, `status: failed`, `result_code: 710`, `reason_code: assertion_error.final_verification`). Evidence retained under the Kane session root and viewable with `kane-cli evidence serve`.
- CP-001 (Slice 0) — Coding-agent adapter PROVEN: `codex exec` (Codex CLI 0.147.0, logged in) runs non-interactively, scoped by `-C/--cd`, sandboxed by `-s workspace-write`, returns a machine-readable result via `--json` (JSONL events) and `-o <file>` (final message), and respected file scope in a controlled edit (changed only the target file; left a sibling file untouched).

### In Progress

- Awaiting one decision on persistence/deployment (DEC-003/DEC-004) and fresh dedicated repo initialization before scaffolding Slice 1.

### Blocked

- RESOLVED at CP-001 — Kane account/login/credits and a real browser run are now evidenced (two real `--agent` runs).
- RESOLVED at CP-001 — The non-interactive coding-agent adapter and its safe, machine-readable, scope-limited result contract are now evidenced (`codex exec`).
- OPEN (user-owned; scoring only, not a code blocker) — Hackathon conference registration is an external administrative action that cannot be verified from this environment and must be completed by MystiqueMide. TestMu signup is effectively satisfied because an authenticated Kane account exists.

### Not Started

- Fresh, dedicated repository initialization for `/root/projects/statemirror` (currently an untracked subfolder of the git repo rooted at `/root/projects`).
- Web application scaffold or dependency installation.
- Deliberate false-success workflow.
- Kane `_test.md` authoring or the StateMirror runner.
- Repair adapter integration (contract validated; product wiring not built).
- Evidence/proof view, deployment, demo recording, or submission.

## Checkpoint Log

### CP-000: Planning completed

- Status: Complete
- Date: 2026-08-19
- Agent: Planner
- Phase: Planning
- Objective: Produce and audit the StateMirror project plan and execution state without implementation.
- Work completed:
  - Classified StateMirror as a constrained hackathon developer tool and stateful web application.
  - Locked the approved problem, primary actor, natural interaction surfaces, Kane dependency, winning invariant, positive proof, and negative proof.
  - Verified current Kane agent-mode commands, terminal `run_end` fields, exit codes, evidence/session paths, `testmd` replay behavior, Chrome/auth prerequisites, and integration cautions from official TestMu AI documentation.
  - Verified the hackathon deadline, judging criteria, eligibility gates, repository-age rule, three-minute demo, README, and live/one-command expectations from the current event page.
  - Sequenced implementation as functional vertical slices: toolchain proof, false-success workflow, Kane negative proof, constrained repair, unchanged rerun, judgeability, and submission freeze.
  - Defined requirements, state model, data sources, architecture, security controls, risks, open decisions, acceptance criteria, and handoff protocol.
- Files created:
  - `PROJECT_PLAN.md`
  - `PROJECT_STATE.md`
- Commands or checks run:
  - Read the approved StateMirror idea brief.
  - Read the official Kane CLI agent integration documentation.
  - Read the official Kane CLI introduction documentation.
  - Read the current Kane CLI Online Hackathon event page.
  - Inspected `/root/projects/statemirror`; it was empty before planning.
  - Confirmed no StateMirror implementation or prior project plan/state existed in the target directory.
- Test results: No implementation tests, Kane runs, builds, dependency installs, account actions, deployments, or external submissions were performed.
- Acceptance criteria verified:
  - Planning gates completed.
  - Required plan sections and hackathon vertical-slice sections are present.
  - Core requirements map to phases, acceptance criteria, and verification methods.
  - State file contains source-of-truth order, execution rules, CP-000, amendment protocol, and next exact action.
  - No production code, scaffold, implementation file, or implementation claim was created.
- Decisions:
  - Use Lean planning and Light research.
  - Keep the MVP to one vendor destination approval workflow.
  - Treat Kane `run_end` plus process exit code as the automation boundary.
  - Keep Kane runner local/VPS and the web app deployable separately.
  - Permit one constrained coding-agent repair attempt in V1.
  - Do not build generic QA, real payments, multi-repository support, or selector healing.
- Deviations: None.
- Risks introduced: None; planning artifacts only.
- Known issues:
  - Actual Kane account, Chrome, credits, and agent adapter are unverified in this environment.
  - Runner-local evidence versus deployed proof synchronization is an open design decision.
  - `StateMirror` is a working name and not uniqueness-validated.
- Blockers:
  - BLK-001: Kane toolchain proof is required before Slice 1 implementation.
  - BLK-002: A safe non-interactive coding-agent adapter is required before claiming Closed loop.
  - BLK-003: TestMu signup, actual Kane run, and conference registration are required for scoring.
- Next exact action: Run Phase 1 toolchain validation: verify `kane-cli` installation/login/Chrome/`--agent` output and validate one constrained non-interactive coding-agent invocation, then append the executed evidence as CP-001.

### CP-001: Phase 1 Slice 0 — external toolchain proven

- Status: Complete
- Date: 2026-08-19
- Agent: Executor
- Phase: Phase 1 — External toolchain proven (Slice 0)
- Objective: Prove, with real executed evidence on the target host, that Kane CLI and a non-interactive coding-agent adapter can support the planned closed loop before building the product.
- Environment observed:
  - Host `ubuntu-8gb-fsn1-2` (Hetzner VPS), Ubuntu 24.04, Node v22.23.0, npm 10.9.8, pnpm + npx present. Headless (`DISPLAY` empty) → Kane runs require `--headless`.
  - Git identity present and correct: `MystiqueMide <splashmediahub@gmail.com>`.
  - `/root/projects/statemirror` is NOT its own git repo; it is an untracked subfolder of a repo rooted at `/root/projects` (branch `master`, no commits yet, many unrelated sibling projects). Fresh dedicated repo still required for eligibility.
- Work completed:
  - Verified `kane-cli` 0.8.4 CLI surface: `run "<objective>"`, `testmd run`, `login`/`whoami`, `evidence validate|serve|merge`, and RUN FLAGS `--agent` (NDJSON), `--headless`, `--timeout`, `--max-steps`, `--mode action|testing`, `--variables`.
  - Confirmed Kane authentication via `kane-cli whoami` (profile `Mide`, prod, basic, user `mide27145`, token valid).
  - Executed a real passing `--agent` run against `https://example.com` (deterministic heading assertion). Captured stdout/stderr separately.
  - Executed a real failing `--agent` run (wrong expected heading) to confirm the negative-proof classification.
  - Locked the terminal `run_end` schema from real output (see Evidence).
  - Verified Codex CLI 0.147.0 is logged in and `codex exec` provides the constrained-adapter controls (`--cd`, `-s workspace-write`, `--json`, `-o`, `--output-schema`, `--ephemeral`, `--ignore-rules`, `--skip-git-repo-check`).
  - Ran a controlled `codex exec` edit in an isolated disposable git repo under `/tmp`: instructed to change only `note.txt`; it changed only `note.txt` and left `other.txt` untouched, exiting 0 with a machine-readable final message.
- Files or assets changed:
  - No repository/product files created or modified. Raw validation artifacts live OUTSIDE the repo under `/tmp/statemirror-slice0/` (Kane `run1.stdout`/`run2.stdout` NDJSON, `codex.jsonl`, `last.txt`, disposable `agent-scope/` git repo). These are scratch evidence, not project artifacts.
- Commands or checks run (secrets redacted; no tokens printed):
  - `kane-cli --version` → 0.8.4; `kane-cli --help`.
  - `kane-cli whoami` → Authenticated (identity only; no token value shown).
  - `google-chrome --version` → 149.0.7827.155; `DISPLAY` empty.
  - Kane pass run: `kane-cli run "Navigate to https://example.com and confirm that the main page heading text is exactly 'Example Domain'." --agent --headless --mode testing --timeout 180 --max-steps 20` → exit 0.
  - Kane fail run: same command with expected heading `'Totally Wrong Heading 12345'` → exit 1.
  - `codex exec --cd <tmp-scope> -s workspace-write --skip-git-repo-check --ephemeral --ignore-rules --json -o <file> "Edit note.txt: brokenvalue → fixedvalue; only modify note.txt."` → exit 0; `git diff --name-only` = `note.txt` only.
- Test results / observed contract:
  - Kane PASS `run_end`: `type:"run_end"`, `status:"passed"`, `result_code:100`, `reason_code:"success.complete"`, `reason:"Objective completed"`, `duration:15.9`, `credits_consumed:~5.93`, `final_state:{url, main_page_heading_text:"Example Domain"}`, `session_dir`/`run_dir` under `/root/.testmuai/kaneai/sessions/<id>/...`, `context.variables.*.secret:false`, and a shareable `test_url` (LambdaTest; token intentionally not stored here).
  - Kane FAIL `run_end`: `status:"failed"`, `result_code:710`, `reason_code:"assertion_error.final_verification"`, `reason:"Final verification failed: ..."`, `final_state:{}`.
  - Event stream: progress/step events carry NO `type` field; only the terminal event has `type:"run_end"`. Parser must locate `type === "run_end"` and treat everything else as display-only progress (matches plan FR-005).
  - Codex: exit 0, final message "Updated note.txt from `brokenvalue` to `fixedvalue`. No other files changed."; scope respected.
- Acceptance criteria verified (Slice 0):
  - `kane-cli --version`, authentication status, and Chrome launch succeed — YES.
  - A real `--agent` run ends with a parseable `run_end` and observed exit code — YES (pass and fail).
  - A failed objective produces inspectable local evidence — YES (exit 1, failed `run_end`, session evidence dir; `kane-cli evidence serve`).
  - The coding-agent invocation can be constrained to an explicit directory and return a determinable success/failure result — YES (`codex exec`).
  - No secret is printed or stored in project artifacts — YES (raw output kept in `/tmp`; identity-only whoami; Kane marks secret vars).
- Decisions:
  - DEC-005 (execution): Adopt `codex exec` as the initial validated coding-agent adapter (plan ADR-005/DEC-002). Rationale: distinct non-interactive tool with directory scoping, sandbox, and machine-readable output; avoids running Qwen inside Qwen. Qwen remains an available fallback.
  - DEC-006 (execution): Parser will key automation off the located `type === "run_end"` event plus process exit code, and will use `result_code`/`reason_code` (100/success.complete vs 710/assertion_error.*) to strengthen pass/fail/infra classification.
- Deviations: None from approved plan scope.
- Risks introduced: None (validation only; no product code, no repo mutation, no external submission).
- Known issues:
  - Kane exit codes 2 (infrastructure) and 3 (timeout) were NOT empirically forced yet; classification for them will be covered by parser fixtures + a bounded real timeout check during Phase 3 (Slice 2), per plan.
  - Codex `-s workspace-write` treats the `--cd` dir as workspace root; when the real repo is used, the adapter must be pointed at the app subtree and diff-validated against the file allowlist (BR-006) — to be enforced in Slice 3.
- Blockers:
  - BLK-003 (partial, user-owned): Conference registration must be completed by MystiqueMide; cannot be verified here. Scoring-only, not a code blocker.
- Next exact action: Obtain the persistence/deployment decision (DEC-003/DEC-004) and approval to initialize a fresh dedicated git repo in `/root/projects/statemirror`, then execute Slice 1 (CP-002): scaffold the minimal Next.js app with a durable store, one seeded vendor, a submit route with the deliberate non-persistence defect, a real server read on load, deterministic reset, and integration + fresh-browser reproduction.

## Decisions Made During Execution

| ID | Date | Decision | Reason | Plan impact |
|---|---|---|---|---|
| DEC-001 | 2026-08-19 | Kane toolchain validation precedes product implementation | Kane is the required sponsor and eligibility dependency | Phase 1 is a blocking prerequisite |
| DEC-002 | 2026-08-19 | Use one vendor payment-destination workflow | Smallest complete proof of durable state versus visible success | Prevents generic QA/product expansion |
| DEC-003 | 2026-08-19 | Treat the terminal `run_end` event and process exit code as the automation contract | Official docs identify `run_end` as stable and progress events as display-only | Parser and runner design are constrained to this boundary |
| DEC-004 | 2026-08-19 | Keep the Kane runner outside Vercel serverless | Kane requires local Chrome/auth behavior; hosted serverless execution is not documented | Separate runner and web-app components |
| DEC-005 | 2026-08-19 | Adopt `codex exec` as the initial validated coding-agent adapter | Proven non-interactive, directory-scoped, sandboxed, machine-readable; avoids Qwen-in-Qwen recursion | Slice 3 adapter targets `codex exec`; Qwen is fallback |
| DEC-006 | 2026-08-19 | Parser keys off located `run_end` + exit code, reinforced by `result_code`/`reason_code` | Real runs show progress events lack a `type` field and result/reason codes cleanly separate pass/fail | Strengthens FR-005/FR-006 parser design |

## Plan Deviations

| ID | Date | Original plan | Change | Reason | Approval status |
|---|---|---|---|---|---|
| None | 2026-08-19 | No deviations recorded | None | Planning baseline maintained through CP-001 | Not applicable |

## Verification Evidence

| Checkpoint | Command or check | Result | Evidence |
|---|---|---|---|
| CP-000 | Official Kane agent integration documentation read | Passed as research | `PROJECT_PLAN.md` RF-001 through RF-003 |
| CP-000 | Official hackathon event page read | Passed as research | `PROJECT_PLAN.md` RF-004 through RF-005 |
| CP-000 | Target directory inspection | Passed; directory was empty before planning | Planning session inspection |
| CP-001 | `kane-cli --version` / `--help` | Passed; 0.8.4, agent-mode flags confirmed | Executor shell output 2026-08-19 |
| CP-001 | `kane-cli whoami` | Passed; authenticated (profile Mide, prod, token valid) | Identity panel (no token stored) |
| CP-001 | Real Kane `--agent` pass run (example.com) | Passed; exit 0, `run_end.status=passed`, result_code 100 | `/tmp/statemirror-slice0/run1.stdout`; session dir under `/root/.testmuai/kaneai/sessions/<id>` |
| CP-001 | Real Kane `--agent` fail run (wrong heading) | Passed as negative check; exit 1, `run_end.status=failed`, result_code 710 | `/tmp/statemirror-slice0/run2.stdout` |
| CP-001 | `codex exec` constrained edit (isolated /tmp repo) | Passed; exit 0, only `note.txt` changed, machine-readable result | `/tmp/statemirror-slice0/agent-scope/` (`last.txt`, `codex.jsonl`, `git diff`) |
| CP-001 | Kane exit codes 2 (infra) and 3 (timeout) | Not yet forced | To cover via parser fixtures + bounded real check in Slice 2 |

## Known Issues

| ID | Severity | Description | Workaround | Required fix |
|---|---|---|---|---|
| KI-001 | Low | Kane evidence schema beyond terminal `run_end` is not formally versioned in docs | Normalize only observed fields; preserve raw output | Continue validating against real runs and fail closed on missing fields |
| KI-002 | Medium | Vercel serverless cannot run local Kane/Chrome | Keep runner local/VPS and app separately accessible | Prove the judge path during Slice 5 |
| KI-003 | Low | StateMirror working name not uniqueness-validated | Continue under working title | Validate after Functional Core Gate if time permits |
| KI-004 | Medium | Kane exit 2/3 not yet empirically observed | Design parser fixtures; force one bounded timeout in Slice 2 | Confirm real exit 2/3 classification before Slice 2 exit gate |
| KI-005 | Low | `/root/projects` is itself a (commitless) git repo; StateMirror will be a nested dedicated repo | Initialize a fresh repo inside `statemirror` | Confirm approach at repo-init decision |

## Blockers

| ID | Description | Impact | Required resolution |
|---|---|---|---|
| BLK-001 | RESOLVED (CP-001): Kane login/credits/Chrome and a real `--agent` run | Was blocking Slice 1 onward | Evidenced with two real runs |
| BLK-002 | RESOLVED (CP-001): non-interactive coding-agent adapter + safe result contract | Was blocking Closed loop | Evidenced via `codex exec` |
| BLK-003 | Conference registration (and any remaining eligibility form steps) are user-owned | Blocks hackathon scoring eligibility, not code | MystiqueMide completes registration externally and confirms |
| BLK-004 | Persistence/deployment approach + fresh dedicated repo init not yet decided | Blocks Slice 1 scaffold | Obtain decision (see Current Objective) |

## Next Exact Action

Obtain the DEC-003/DEC-004 persistence-and-deployment decision and approval to initialize a fresh, dedicated git repository in `/root/projects/statemirror`; then execute Slice 1 (CP-002): scaffold the minimal Next.js app with a durable store, seed one vendor record, implement the destination submit route with the deliberate non-persistence defect, implement a genuine server-side read on page load, add a deterministic reset, and prove visible-success-without-persistence via integration tests plus a manual fresh-browser reproduction.

## Checkpoint Protocol

After every setup, vertical slice, external integration, security-sensitive change, failed attempt, test run, review, deployment preparation, or work session, append a checkpoint with:

- Status: Complete | Partial | Blocked | Failed
- Date
- Agent
- Phase
- Objective
- Work completed
- Files or assets changed
- Commands or checks run
- Test results
- Acceptance criteria verified
- Decisions
- Deviations
- Risks introduced
- Known issues
- Blockers
- Next exact action

Do not store hidden reasoning, casual narration, token usage, raw secrets, or unverified claims.

## Plan Amendment Protocol

After execution begins, `PROJECT_PLAN.md` may change only through an amendment with an `AMD-[number]` identifier. The amendment must state the original plan, proposed change, evidence and reason, affected requirements/phases/tests/costs/risks, and approval status. Required approval must be obtained before updating the plan. The amendment must also be appended to this state file while preserving all prior checkpoint entries.
