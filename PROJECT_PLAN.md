# StateMirror Project Plan

## Document Control

- Status: Approved concept, planning baseline; implementation not started
- Version: 1.0.0
- Created date: 2026-08-19
- Last updated date: 2026-08-19
- Planning mode: Lean, calibrated for a three-day solo hackathon
- Research depth: Light, limited to current Kane CLI and hackathon contracts
- Planning confidence: 84/100, Medium
- Intended audience: MystiqueMide and the future project executor
- Source request summary: Plan the approved StateMirror concept as a functional vertical-slice hackathon build in which Kane detects visible-success versus durable-state divergence, returns evidence to the coding agent, and proves the targeted repair.

### Classification

| Dimension | Classification |
|---|---|
| Primary category | Hackathon developer tool and stateful web application |
| Secondary categories | AI coding-agent workflow, browser verification, release evidence |
| Intended outcome | A working, judge-runnable closed loop that catches and repairs one persistence defect |
| Primary actor | Developer shipping a stateful web application with an AI coding agent |
| Secondary actors | Application operator in the sample workflow; hackathon judges |
| Main deliverable | One StateMirror web app, one Kane verification workflow, one coding-agent repair loop, and retained before/after evidence |
| Delivery surface | Web application plus a local/VPS orchestration command that runs Kane and the coding-agent adapter |
| Complexity | Medium, constrained to one vertical workflow |
| Risk | Medium: deadline, external tool authentication, browser automation, subprocess safety, and evidence integrity |
| Software architecture | Required, but limited to a modular monolith plus local runner |
| UX planning | Required for the operator action and developer proof flow |
| Security and privacy | Required for subprocess boundaries, secrets, logs, and evidence |
| Compliance | Not applicable beyond hackathon eligibility and platform terms |
| Business planning | Not applicable |
| External research | Light and decision-specific |

### Planning confidence

The 84/100 score comprises requirement clarity 19/20, research quality 13/15, technical feasibility 11/15, scope realism 15/15, risk coverage 9/10, dependency clarity 7/10, verification quality 8/10, and open-decision severity 2/5. The concept and rubric fit are strong. Confidence is capped until Kane installs, authenticates, launches Chrome, emits the verified `run_end` contract, and a non-interactive coding-agent invocation is proven in the execution environment.

## Executive Summary

StateMirror is a proof-first developer tool for one defect class: an application reports success even though the intended state mutation does not survive an independent reload or read. The hackathon implementation uses a vendor payment-destination approval workflow because it is consequential, visually legible, and requires no real payment rail.

The smallest complete product is a hybrid developer workflow. An operator changes a vendor destination in the StateMirror web application. The deliberately defective version displays `Approved` but does not durably update the server-side record. A local StateMirror runner invokes real Kane CLI against the real app, parses only the terminal `run_end` NDJSON event as the stable automation contract, reads the referenced evidence, and creates a structured repair packet. A constrained coding-agent adapter consumes that packet and changes application source. StateMirror then reruns the same Kane test. The release becomes `Verified` only if the new destination survives a fresh page load and an independent server read.

The winning invariant is runtime behavior: visible success is insufficient. Release verification requires durable state observed independently after reload. The positive proof is a failed-before/passed-after Kane evidence pair linked to the source patch and persisted record. The negative proof is the initial false-success run, where the UI reports approval while Kane proves the durable value remains unchanged and StateMirror blocks the release.

The plan proceeds with prerequisite validation and strict scope control. Kane toolchain access and coding-agent subprocess behavior are tested before product construction. Work is organized as functional vertical slices rather than frontend/backend phases. No dashboard breadth, multi-repository support, generic autonomous QA, real payments, or self-healing selectors are included.

## Project Definition

### Working title

StateMirror

The name is approved as a working title but is not uniqueness-validated. Naming work cannot delay the functional core.

### One-sentence concept

StateMirror uses Kane to detect when a stateful web application says a change succeeded but durable state disagrees, feeds the evidence to a coding agent, and proves the repair with a targeted rerun.

### Product thesis

AI-generated applications need acceptance checks that compare visible feedback with independently reloaded truth. A narrow, evidence-linked repair loop is more credible and more Kane-native than a generic QA dashboard.

### Product principles

1. Persisted truth outranks transient UI success.
2. Kane is the real browser execution and evidence substrate, not a badge added after development.
3. A repair is accepted only after the same invariant passes on rerun.
4. Failure evidence must be machine-readable and inspectable by a judge.
5. The coding-agent adapter receives the minimum repository scope and evidence needed for repair.
6. Every dynamic status shown in the product has an identifiable source.
7. One complete workflow outranks multiple partial workflows.
8. The demo path is the real product path.

### Anti-goals

- Generic requirements management or test analytics
- Multi-repository orchestration
- Broad autonomous QA or arbitrary bug fixing
- Visual regression or self-healing selectors
- Real payment execution or financial integrations
- Broad authentication, billing, organizations, or role administration
- A separate fake judge mode
- Hardcoded Kane output or manually edited verification state

## Problem Statement

A state-changing action can produce a success toast while the API, database write, or synchronization path silently fails. A superficial test that sees the toast passes, even though the state reverts after reload. This is especially dangerous when AI coding agents optimize for visible behavior without validating durable side effects.

Current workarounds are manual reloads, ad hoc database inspection, broad end-to-end suites, or human review of logs. These are inconsistent and rarely form a closed repair loop. StateMirror makes the durability invariant explicit, lets Kane exercise it in a real browser, translates Kane's stable terminal result into repair context, and requires a targeted rerun before release approval.

## Target Users or Audience

### Primary actor: developer

A solo developer or small engineering team using an AI coding agent to ship a stateful web application. The developer needs a fast, repeatable answer to: “Did the state really persist, and is the repair proven?”

### Workflow actor: operator

The person who changes the sample vendor payment destination. This actor sees the visible success and later the durable record, making the defect understandable without technical narration.

### Judge

A reviewer who must see the real application, Kane execution, agent feedback, source repair, rerun, and retained evidence within three minutes, with setup or access beginning in under 30 seconds.

## Normalized Brief and Information Completeness

| Input | Status | Planning treatment |
|---|---|---|
| Approved concept | Confirmed | StateMirror; do not redesign casually |
| Core defect | Confirmed | Visible success differs from durable state |
| Primary actor | Confirmed | Developer using an AI coding agent |
| Sample workflow | Confirmed | Vendor payment-destination approval |
| Sponsor technology | Confirmed and Verified | Kane CLI real-browser execution, `--agent` NDJSON, `run_end`, evidence paths, `testmd` replay |
| Judging criteria | Verified | Ships, Verified, Closed loop, Craft; Verified then Closed loop break ties |
| Deadline | Verified | 2026-08-21 23:59 IST; submissions lock |
| Repository rule | Verified | Repository initialized on or after 2026-08-19; history checked |
| Delivery surface | Verified and Assumed | Working web app required; Next.js + Vercel is the approved default; Kane runner remains local/VPS |
| Team configuration | Confirmed | Solo |
| Kane credentials and actual run | Unresolved, Blocking for Kane slices | Validate before implementation proceeds past Phase 1 |
| Conference registration | Unresolved, Blocking for eligibility | Must be completed outside the repository |
| Coding-agent CLI adapter | Unresolved, Blocking for automatic closed loop | Validate exact non-interactive invocation and result contract in Phase 1 |
| Demo recording/upload | Confirmed requirement | Three minutes maximum; unlisted YouTube or accessible Drive |
| Budget | Assumed | Use free Kane credits and existing Vercel/local resources; no paid dependency planned |
| Sensitive data | Inferred | Kane credentials, agent credentials, browser profile, evidence logs, and local paths require protection |
| Monetization | Not applicable | Hackathon prototype |
| Name uniqueness | Unresolved, non-blocking | Keep working name unless a collision creates submission risk |

### Planning mode and research rationale

Lean planning is appropriate because this is a solo, three-day hackathon with one narrow workflow and no real financial transaction. Light research is sufficient because the load-bearing unknowns are current Kane CLI behavior and hackathon rules, both verified from official sources. Implementation evidence must replace further speculative research.

## Locked Winning Core

**Problem:** A stateful application can display success while the underlying mutation never persists, allowing superficial browser checks and coding agents to accept a broken feature.

**Primary actor:** Developer shipping a stateful web application with an AI coding agent.

**Secondary actors:** Operator performing the vendor approval action; judges inspecting the closed loop.

**Job to be done:** Prove that a critical state change survives reload and independent read, give a coding agent precise evidence when it does not, and prove the minimal repair.

**Natural interaction surface:** A stateful web application for the operator workflow and proof view, paired with one local/VPS orchestration command for the developer's Kane-and-agent loop.

**Winning mechanism:** StateMirror compares transient visible success with independently reloaded durable truth, turns Kane's real terminal result and evidence paths into a constrained repair packet, and binds release approval to a targeted rerun.

**Sponsor dependency:** Kane CLI drives real Chrome, performs the mutation and reload assertions, emits stable `run_end` NDJSON, and retains action/evidence artifacts. Without Kane, StateMirror cannot produce its defining verification or closed-loop input.

**Winning invariant:** A release cannot be `Verified` because a success message appeared. It becomes `Verified` only when Kane observes the expected value after a fresh reload and independent server-backed read in the targeted rerun.

**Positive proof:** A passed Kane `run_end`, exit code `0`, committed/retrievable `Result.md` or run evidence, persisted server record, and patch summary linked by one run/case identifier.

**Negative proof:** A failed Kane `run_end` and exit code `1` showing that `Approved` appeared while the reloaded record retained the old destination; StateMirror status remains `Blocked` and no verified result is created.

**Judge demo path:** Trigger false approval, watch Kane catch stale state after reload, inspect parsed failure/evidence, show coding-agent repair, rerun the same Kane test, then inspect the passed evidence and `Verified` status.

**Critical judging criteria:** Verified and Closed loop first, then Ships and Craft. The core must also clear repo-age, actual Kane-run, conference registration, three-minute video, README, and under-30-second access gates.

## Core Operational Loop

```text
Developer starts the StateMirror verification command
→ Kane opens the real vendor approval web flow in Chrome
→ Kane changes the destination and observes the visible Approved state
→ Kane reloads and independently reads the server-backed vendor record
→ StateMirror enforces visible success != durable success
→ the defective run transitions the release from RUNNING to BLOCKED
→ StateMirror parses the terminal run_end and referenced evidence
→ a constrained repair packet is passed to the coding-agent adapter
→ the agent applies a minimal persistence-path repair
→ StateMirror reruns the same Kane test
→ Kane observes the new destination after reload
→ the release transitions to VERIFIED
→ the web proof view exposes failed-before, patch, and passed-after evidence
```

## Primary Actor Journey

1. The developer starts the application and runner using documented commands or opens the deployed web app while the runner is available locally/VPS.
2. The proof view shows the selected requirement, expected durable value, current release status, and no fabricated run data.
3. The developer starts the single `verify-and-repair` flow.
4. Kane opens the operator surface, changes the vendor destination, submits, and observes `Approved`.
5. Kane performs a fresh reload or revisit and asserts the server-backed destination equals the submitted value.
6. In the defective version, Kane fails because the old value returns. StateMirror parses `run_end`, records `Blocked`, and exposes the summary, reason, exit code, run path, and safe evidence links.
7. StateMirror constructs a repair packet containing the failed acceptance criterion, expected/actual values when available, evidence locations, and permitted repository scope.
8. The coding-agent adapter applies a minimal application-code repair. The runner records the changed-file list and patch summary without exposing secrets.
9. StateMirror reruns the unchanged targeted Kane test.
10. Kane repeats the action and reload. The new value persists; a passed `run_end` is retained.
11. StateMirror displays `Verified` only after correlating the passing rerun with the same requirement and repair cycle.
12. The developer or judge inspects the before/after evidence and can reset the demo deterministically for another run.

### Failure and recovery

- Kane exit `2`: classify as tool/auth/setup error, do not ask the coding agent to modify application source, retain `Blocked: Infrastructure`.
- Kane exit `3`: classify as timeout/cancelled, allow explicit rerun, do not claim application failure.
- Missing or malformed terminal event: classify as parser/tool error and fail closed.
- Agent invocation failure: retain the original failed evidence, mark `Repair failed`, and permit manual inspection; do not fabricate a patch.
- Patch does not fix the invariant: retain both failed runs, remain `Blocked`, and stop after the configured repair-attempt limit.
- Evidence path outside the permitted run root: reject it and record an integrity error.

## Functional Requirements

| ID | Observable requirement | Priority |
|---|---|---|
| FR-001 | The operator can load one vendor record and submit a new payment destination through the real web application. | P0 |
| FR-002 | The deliberately defective baseline displays `Approved` while leaving the durable server-side destination unchanged. | P0 |
| FR-003 | A fresh page load reads the vendor destination from durable server-side storage rather than client state. | P0 |
| FR-004 | One committed Kane `_test.md` or approved agent objective performs submit, visible-success observation, reload/revisit, and persisted-value assertion. | P0 |
| FR-005 | The runner invokes Kane with `--agent`, captures stdout/stderr separately, records the process exit code, and stops parsing automation output at terminal `type === "run_end"`. | P0 |
| FR-006 | The parser validates required terminal fields and classifies exit codes `0`, `1`, `2`, and `3` without treating setup/timeouts as application defects. | P0 |
| FR-007 | A failed persistence assertion creates a `Blocked` verification cycle linked to the requirement, Kane result, evidence roots, and expected durable outcome. | P0 |
| FR-008 | The repair packet contains only the failed acceptance criterion, sanitized Kane summary/reason, permitted evidence paths, repository scope, and explicit repair objective. | P0 |
| FR-009 | A validated coding-agent adapter can receive the repair packet non-interactively, modify only the permitted application scope, and return a machine-readable changed-file/summary result. | P0 |
| FR-010 | The runner reruns the unchanged targeted Kane test after a reported patch. | P0 |
| FR-011 | Status becomes `Verified` only when the correlated rerun exits `0`, reports `status: passed`, and the persisted-value assertion passes after reload. | P0 |
| FR-012 | The proof view displays real failed-before, patch, and passed-after records from stored run metadata; absent evidence is shown as unavailable, never synthesized. | P0 |
| FR-013 | The developer can deterministically reset the sample vendor record and release cycle for demo reproduction. | P1 |
| FR-014 | The product exposes meaningful `Idle`, `Running`, `Blocked`, `Repairing`, `Verifying`, `Verified`, and infrastructure-error states with allowed next actions. | P1 |
| FR-015 | One command starts the locally judgeable application, and the deployed URL loads the core app in under 30 seconds under normal conditions. | P1 |
| FR-016 | A fallback retained failed/passed evidence pack and recorded demo remain available if Kane authentication or a third party is unavailable during judging. | P1 |

## Business Rules and Invariants

| ID | Rule |
|---|---|
| BR-001 | A success toast is never sufficient evidence of durable mutation. |
| BR-002 | `Verified` requires a passing Kane rerun of the same requirement after a real repair cycle. |
| BR-003 | Kane exit codes `2` and `3` never trigger autonomous source repair. |
| BR-004 | The test objective and expected durable value are immutable within one repair cycle; changing either starts a new cycle. |
| BR-005 | A cycle may perform at most one automatic repair attempt in V1; further attempts require explicit developer action. |
| BR-006 | Only application files in the approved repair scope may be modified by the adapter. Tests, evidence, credentials, Git metadata, and planner files are excluded from automatic repair. |
| BR-007 | Evidence displayed as real must originate from the current Kane run, durable application state, or actual source diff. |
| BR-008 | Reset creates a new clean demo baseline and never rewrites prior evidence history. |

## Non-Functional Requirements

| ID | Observable requirement |
|---|---|
| NFR-001 | No Kane credential, coding-agent credential, cookie, token, or secret value is written to repository files, proof JSON, UI, or logs. |
| NFR-002 | All child processes use argument arrays without shell interpolation and run from an explicit project directory with a minimal environment. |
| NFR-003 | Evidence paths are canonicalized and must remain under the configured Kane session/output root before reading. |
| NFR-004 | The runner preserves raw stdout/stderr and the parsed terminal event separately so parser decisions are auditable. |
| NFR-005 | A verification cycle has a unique identifier; duplicate callbacks or retries cannot create multiple verified releases. |
| NFR-006 | The app remains usable at 360 px width and desktop widths; status text and evidence identifiers do not overflow. |
| NFR-007 | Primary controls are keyboard operable, labeled, have visible focus, and expose status changes through appropriate accessible text/live regions. |
| NFR-008 | Application loading, submit, run, repair, verification, error, and empty states are explicit and do not shift the primary layout incoherently. |
| NFR-009 | A fresh local setup following the README reaches the core app and starts the verification flow without undocumented machine state, except explicitly documented Kane login. |
| NFR-010 | Runtime and build verification complete before the submission freeze; no post-deadline fix is assumed. |

## Architecture

### Architecture decision summary

| ID | Recommendation | Rationale | Trade-off | Alternative | Reconsideration trigger |
|---|---|---|---|---|---|
| ADR-001 | Next.js modular monolith for web UI, route handlers, and sample persistence | Matches approved Next.js/Vercel configuration and minimizes moving parts | Kane cannot execute inside Vercel serverless | Separate backend service | Serverless persistence or process constraints block the core flow |
| ADR-002 | Local/VPS Node runner as a separate process in the same repository | Kane requires real Chrome/local auth and subprocess access | Judge setup has two execution surfaces | Hosted browser worker | A verified hosted Kane execution path becomes available in time |
| ADR-003 | SQLite or an existing boilerplate database for durable sample state and cycle metadata, chosen after scaffold inspection | Provides real reload persistence with low complexity | Vercel filesystem is not durable | Managed Postgres | Deployment requires cross-instance durability |
| ADR-004 | File-backed Kane evidence plus normalized verification-cycle records | Preserves original evidence while enabling a compact proof view | Local/deployed evidence synchronization needs care | Upload all evidence to object storage | Judges require remote evidence with no runner access |
| ADR-005 | Adapter interface with one initial Qwen Code/Codex-compatible non-interactive implementation after validation | Keeps the closed loop real while limiting product breadth | Exact CLI contract is currently unverified | Manual repair packet handoff | Non-interactive adapter cannot be proven safely before deadline |
| ADR-006 | One repair attempt and explicit file allowlist | Limits autonomous blast radius and makes demo deterministic | Less general autonomy | Multi-attempt autonomous loop | Only after P0 is fully proven and independently reviewed |

### Component responsibilities

| Component | Responsibility | Inputs/outputs | Owned data | Trust boundary and failure behavior |
|---|---|---|---|---|
| Operator web flow | Load vendor, submit destination, show server-backed current state | HTTP input; vendor record and status output | None beyond form state | Treat all input as untrusted; show errors without false success |
| Durable state module | Persist vendor and verification-cycle records transactionally | Validated mutations; durable records | Vendor and cycle tables | Mutation failure returns failure; defective baseline is isolated and explicit in source history |
| Proof view | Present cycle status and safe evidence metadata | Normalized cycle records | None | Never reads arbitrary paths or synthesizes evidence |
| StateMirror runner | Orchestrate Kane, parse result, build repair packet, invoke adapter, rerun | Config and cycle ID; run/repair results | Local run metadata | Fails closed on malformed output, unsafe paths, or unexpected exit status |
| Kane CLI | Drive real Chrome and emit evidence | URL/objective/variables; NDJSON and files | Kane session directories | External sponsor boundary; auth/setup failures are not application failures |
| Coding-agent adapter | Apply one constrained repair | Sanitized repair packet and file allowlist; patch summary | Source changes only | No secrets in prompt; reject edits outside scope; failure stops loop |
| Evidence normalizer | Validate and normalize terminal event and selected artifacts | Raw process output and paths; normalized proof record | Immutable evidence index | Preserve raw source, record parser version, reject traversal |

### System diagram

```mermaid
flowchart LR
    D[Developer] --> R[StateMirror runner]
    O[Operator / Kane browser] --> W[StateMirror web app]
    W --> DB[(Durable state)]
    R --> K[Kane CLI + Chrome]
    K --> W
    K --> E[Kane run evidence]
    E --> N[Evidence normalizer]
    N --> R
    R --> A[Coding-agent adapter]
    A --> S[Permitted application source]
    R --> K
    N --> DB
    DB --> P[Proof view]
    D --> P
```

### Suggested project structure

This is a planning target, not an implemented scaffold:

```text
app/
  vendor/[id]/
  verification/[cycleId]/
  api/vendors/
  api/verification/
lib/
  persistence/
  verification/
  evidence/
runner/
  orchestrator/
  kane/
  agent-adapter/
tests/
  unit/
  integration/
  e2e/
kane/
  vendor-destination_test.md
```

The executor must adapt to the selected boilerplate's conventions rather than force this shape.

## Data Model and State Ownership

### Vendor

| Field | Purpose |
|---|---|
| `id` | Stable sample record identifier |
| `name` | Human-readable vendor name |
| `paymentDestination` | Durable source-of-truth destination |
| `version` | Optimistic concurrency and proof correlation |
| `updatedAt` | Durable mutation timestamp |

Validation: destination is a demo identifier, not a real bank or wallet credential; required, normalized, bounded length, and distinct from the current value for the target test.

### VerificationRequirement

| Field | Purpose |
|---|---|
| `id` | Stable requirement identifier |
| `title` | Human-readable invariant |
| `expectedBehavior` | Durable-state assertion text |
| `testPath` | Approved Kane test path |
| `versionHash` | Detect objective/test mutation within a cycle |

### VerificationCycle

| Field | Purpose |
|---|---|
| `id` | Unique correlation identifier |
| `requirementId` | Requirement under proof |
| `status` | Workflow state |
| `baselineValue` | Durable value before action |
| `requestedValue` | Operator/Kane-submitted value |
| `failedRunId` | Initial negative proof reference |
| `repairAttemptId` | Repair reference |
| `passedRunId` | Positive proof reference |
| `createdAt`, `updatedAt` | Audit timing |

Uniqueness: one active cycle for the fixed demo requirement; status transitions use optimistic version checks.

### KaneRun

| Field | Purpose |
|---|---|
| `id` | Internal run reference |
| `cycleId` | Correlation |
| `phase` | `baseline` or `verification` |
| `exitCode` | Process classification |
| `status`, `summary`, `oneLiner`, `reason` | Validated `run_end` fields |
| `duration`, `credits` | Optional execution metadata |
| `sessionDir`, `runDir`, `testUrl` | Sanitized evidence references |
| `rawOutputPath` | Local immutable raw-output reference |
| `parserVersion` | Reproducibility |
| `createdAt` | Audit timing |

### RepairAttempt

| Field | Purpose |
|---|---|
| `id`, `cycleId` | Correlation |
| `adapter` | Validated coding-agent adapter identifier |
| `promptHash` | Repair-packet integrity without exposing secrets |
| `status` | Requested, applied, rejected, or failed |
| `changedFiles` | Validated allowlisted paths |
| `summary` | Machine-readable adapter result |
| `diffHash` | Links proof to actual source change |

### Lifecycle

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> RUNNING: developer starts cycle
    RUNNING --> BLOCKED: Kane proves persistence failure
    RUNNING --> INFRA_ERROR: Kane exit 2 or malformed result
    RUNNING --> RETRYABLE: Kane exit 3
    BLOCKED --> REPAIRING: validated repair packet accepted
    REPAIRING --> VERIFYING: allowed patch applied
    REPAIRING --> REPAIR_FAILED: adapter fails or violates scope
    VERIFYING --> VERIFIED: same test passes and durable value persists
    VERIFYING --> BLOCKED: rerun still fails
    VERIFIED --> IDLE: deterministic reset starts new cycle
    INFRA_ERROR --> RUNNING: setup corrected and explicit retry
    RETRYABLE --> RUNNING: explicit retry
```

Invalid transitions include `RUNNING -> VERIFIED` without a repair, `BLOCKED -> VERIFIED` without rerun, and any infrastructure error triggering source repair.

## Real Data / State Sources

| Dynamic value | Source classification | Source of truth |
|---|---|---|
| Vendor destination after load/reload | DATABASE | Durable server-side record |
| Form input | ACTOR INPUT | Current browser submission only |
| Visible `Approved` feedback | DERIVED UI STATE | Actual HTTP response; never proof of persistence |
| Kane progress | SPONSOR CLI OUTPUT | Live stderr/stdout progress, display-only |
| Final pass/fail | SPONSOR CLI OUTPUT | Validated terminal `run_end` plus process exit code |
| Actions and screenshots | SPONSOR EVIDENCE | Canonicalized files under validated Kane run roots |
| Changed files and patch | REPOSITORY | Actual diff restricted to allowed paths |
| Cycle status | DATABASE / DERIVED | State machine derived from validated events |
| Proof view | DERIVED | Normalized immutable run, repair, and durable-state records |
| Demo description and requirement text | STATIC CONTENT | Repository source |

No central dynamic state may come from hardcoded fixture output. Seed data is allowed only for deterministic initial vendor state and must be labeled as sample application data.

## Sponsor Integration Path

1. The runner executes `kane-cli testmd run kane/vendor-destination_test.md --agent` after the test is authored, or the verified equivalent during the first authoring run.
2. Kane launches/controls real Chrome and interacts with the live or local web app.
3. The test submits a new destination, checks visible feedback, reloads/revisits, and verifies the server-backed value.
4. The runner treats progress objects as display-only and automates only from the final typed `run_end` object and process exit code.
5. On failure exit `1`, the runner reads only canonicalized evidence under `session_dir`/`run_dir`, constructs the repair packet, and invokes the validated coding-agent adapter.
6. After an allowlisted source patch, the runner repeats the same `testmd` test. Replay is used when its recording remains valid; authoring behavior is retained when changes invalidate later steps.
7. The final passed run and evidence are linked to the same cycle and shown in the product.

Kane is load-bearing: removing it removes the real-browser mutation/reload proof, stable machine-readable failure input, retained evidence, and targeted rerun.

### Integration failure model

- Login/setup/Chrome failure: exit `2`, no application repair.
- Timeout/cancel: exit `3`, retryable state only.
- Failed invariant: exit `1`, repair eligible after evidence validation.
- Passed invariant: exit `0`, verification eligible only after cycle correlation and durable-state confirmation.
- Upload failure with local evidence intact: local proof remains valid; remote link is optional.
- Missing `run_end`: infrastructure/parser failure regardless of other stdout.

## Positive Proof Path

```text
Allowlisted persistence repair applied
→ unchanged Kane test reruns in real Chrome
→ vendor destination is submitted
→ page reloads from durable server state
→ expected destination remains present
→ Kane exits 0 with run_end.status = passed
→ StateMirror correlates requirement, repair diff, and passed run
→ release becomes VERIFIED
→ proof view exposes persisted value, patch summary, Result.md/run path, and optional test URL
```

## Negative Proof Path

```text
Defective persistence path is active
→ Kane submits a new destination
→ UI reports Approved
→ Kane reloads/revisits the vendor record
→ old durable destination is returned
→ Kane exits 1 with run_end.status = failed
→ StateMirror records BLOCKED and refuses verification
→ failed result and evidence paths become the repair packet input
```

Safe state: the original durable destination remains authoritative, prior evidence is retained, and no verified release exists.

## Security and Privacy

### Protected assets

- Kane and coding-agent credentials
- Browser profile/session data
- Repository source and Git history
- Evidence artifacts and local filesystem paths
- Verification integrity and release status

### Trust boundaries

- Browser and web input into application
- Web application to durable storage
- Runner to Kane subprocess
- Kane output/evidence to parser
- Repair packet to coding-agent subprocess
- Local runner evidence to deployed proof view

### Material threats and controls

| ID | Threat and attack path | Impact | Prevention | Detection/recovery | Verification |
|---|---|---|---|---|---|
| RISK-SEC-001 | Malicious or malformed Kane text causes command injection | Host/source compromise | Argument-array spawn, no shell, fixed executable/options | Record invocation metadata; fail closed | Unit test hostile strings and spaces |
| RISK-SEC-002 | Evidence path traversal reads arbitrary files | Secret disclosure | Canonicalize and enforce approved roots | Integrity error; no repair packet | Negative path tests with `../` and symlinks |
| RISK-SEC-003 | Evidence/prompt injection asks agent to broaden edits | Source corruption | Treat evidence as untrusted data, fixed repair instruction, file allowlist, one attempt | Reject changed paths; retain failed cycle | Adapter contract and diff-scope test |
| RISK-SEC-004 | Secrets appear in NDJSON, logs, or proof UI | Credential exposure | Minimal environment, redaction, never include env values, safe field allowlist | Secret-pattern scan; delete compromised artifact and rotate externally | Repository/evidence secret scan |
| RISK-SEC-005 | Forged or stale output marks release verified | False assurance | Correlate cycle ID, test hash, process exit, run time, and durable-state assertion | Immutable records and diff/evidence hashes | Tampered fixture tests |
| RISK-SEC-006 | Concurrent or duplicate runs produce inconsistent status | False verification | One active cycle, idempotency key, optimistic version | Conflict state and explicit retry | Concurrent-start integration test |
| RISK-SEC-007 | Autonomous repair changes tests/evidence to manufacture green | Proof fraud | Tests/evidence/planner/Git files outside adapter scope | Diff validation rejects and restores only adapter-owned failed attempt through executor-approved method | Scope-violation test |

No real payment destination, bank account, wallet secret, or personal vendor data belongs in the demo.

## Functional Vertical Slices

### Slice 0: Prove the external closed-loop prerequisites

**Actor outcome:** The developer knows the real Kane and coding-agent toolchain can support the planned loop before building around it.

**Participating components:** Local environment, Chrome, Kane CLI, TestMu account, coding-agent CLI, minimal disposable page/objective.

**Implementation tasks:** Validate install/version, login/whoami, Chrome launch, one `--agent` run, exit-code behavior, terminal `run_end` parsing assumptions, evidence path access, and one harmless non-interactive coding-agent invocation with a machine-readable result. This is capability validation, not product implementation.

**State transition:** `UNVALIDATED -> READY` or `UNVALIDATED -> BLOCKED`.

**Success condition:** Real outputs match the documented contracts closely enough to implement the adapters safely.

**Failure condition:** Authentication, Chrome, credits, NDJSON, evidence access, or agent invocation cannot be made reliable.

**Acceptance criteria:**

- `kane-cli --version`, authentication status, and Chrome launch succeed.
- A real `--agent` run ends with a parseable `run_end` and observed exit code.
- A failed objective produces inspectable local evidence.
- The coding-agent invocation can be constrained to an explicit directory and return a determinable success/failure result.
- No secret is printed or stored in project artifacts.

**Verification:** Retain sanitized command/result metadata in `PROJECT_STATE.md`; do not claim the product exists.

**Winning requirement:** `[SPONSOR] [ELIGIBILITY] [CLOSED LOOP]`.

### Slice 1: Make the false-success defect real and independently observable

**Actor outcome:** An operator can perform a consequential-looking action, see `Approved`, then discover after reload that the durable value did not change.

**Participating components:** Web UI, server mutation route, durable database, read route, deterministic seed/reset, integration tests.

**Implementation tasks:** Establish the smallest web app, one vendor record, destination edit form, intentionally defective mutation behavior, real durable reads on page load, and deterministic reset.

**State transition:** Vendor remains `OLD_VALUE` despite transient `APPROVED`; demo baseline becomes `DEFECT_READY`.

**Success condition:** The divergence is reproducible without manually changing storage.

**Failure condition:** Client state survives reload, the defect is nondeterministic, or the UI cannot distinguish transient feedback from loaded state.

**Acceptance criteria:**

- Valid destination submission visibly reports `Approved`.
- Durable record remains unchanged in the defective baseline.
- A fresh browser/page request shows the old value.
- Reset returns the same known baseline without deleting prior verification evidence.
- Invalid input is rejected before mutation.

**Verification:** Application integration tests plus a manual fresh-browser reproduction.

**Winning requirement:** `[ACTOR] [FUNCTIONALITY] [INVARIANT] [NEGATIVE PROOF] [DEMO]`.

### Slice 2: Let real Kane block the false release

**Actor outcome:** The developer runs one command and receives a real Kane-backed `Blocked` result with inspectable evidence.

**Participating components:** Web app, Kane `_test.md`, runner, NDJSON parser, evidence normalizer, verification-cycle storage, proof view.

**Implementation tasks:** Author the targeted test, invoke Kane, parse terminal output, classify exit status, normalize safe evidence references, persist cycle/run metadata, and display the failed cycle.

**State transition:** `IDLE -> RUNNING -> BLOCKED`.

**Success condition:** Kane catches the persistence mismatch after seeing the visible approval.

**Failure condition:** Test only asserts the toast, relies on hardcoded output, or setup errors are misclassified as application failures.

**Acceptance criteria:**

- Kane performs submit, visible-success observation, reload/revisit, and durable-value assertion.
- The defective app produces real exit `1` and `run_end.status = failed`.
- StateMirror records summary, reason, exit code, validated run roots, and requirement/test hash.
- Proof view displays actual failed-run metadata and keeps release `Blocked`.
- Exit `2`, exit `3`, malformed output, and unsafe paths produce intentional non-repair error states.

**Verification:** Real Kane failed run plus parser fixtures for all exit/path cases.

**Winning requirement:** `[SPONSOR] [INVARIANT] [NEGATIVE PROOF] [VERIFIED] [DEMO]`.

### Slice 3: Turn the failure into a constrained real repair

**Actor outcome:** The developer can see Kane evidence become the coding agent's actual next input and an allowlisted persistence repair result.

**Participating components:** Failed cycle, repair-packet builder, coding-agent adapter, repository source, diff validator, proof view.

**Implementation tasks:** Build the sanitized repair packet, invoke the validated adapter, enforce one attempt and file scope, capture changed files and summary, compute diff hash, and transition status.

**State transition:** `BLOCKED -> REPAIRING -> VERIFYING` or `REPAIR_FAILED`.

**Success condition:** The application persistence path changes while the Kane test and evidence remain unchanged.

**Failure condition:** Agent fails, edits forbidden paths, changes the acceptance criterion, or returns no inspectable source change.

**Acceptance criteria:**

- The actual failed criterion and Kane evidence references appear in the agent input.
- No credentials or raw unrestricted evidence content enter the prompt.
- Only approved application paths change.
- Test, evidence, planner, dependency lock, and Git metadata remain unchanged unless explicitly included in a separately approved scope.
- The proof view records the real changed-file list and diff hash.

**Verification:** Real adapter invocation, pre/post diff inspection, and an intentional forbidden-path adapter fixture.

**Winning requirement:** `[CLOSED LOOP] [FUNCTIONALITY] [INVARIANT] [CREDIBILITY]`.

### Slice 4: Prove the repair with the unchanged Kane workflow

**Actor outcome:** The developer receives a real `Verified` release and a before/after evidence chain.

**Participating components:** Repaired app, durable storage, runner, unchanged Kane test, cycle state machine, proof view.

**Implementation tasks:** Restart/reload the repaired application when needed, rerun the same test, correlate the passed result, validate durable state, and render the proof chain.

**State transition:** `VERIFYING -> VERIFIED` or `VERIFYING -> BLOCKED`.

**Success condition:** The requested destination survives reload and Kane passes.

**Failure condition:** Only the toast passes, test changed within cycle, durable state is stale, or the second run cannot be correlated.

**Acceptance criteria:**

- The target test content/hash matches the failed run's requirement version.
- Kane exits `0` with `run_end.status = passed`.
- A fresh read returns the requested destination.
- One cycle links failed run, actual patch, and passed run.
- `Verified` cannot be reached through API/UI manipulation without these records.

**Verification:** Real Kane passed rerun, database/read assertion, state-transition tests, and evidence-chain inspection.

**Winning requirement:** `[POSITIVE PROOF] [SPONSOR] [INVARIANT] [SHIPS] [VERIFIED] [DEMO]`.

### Slice 5: Make the real workflow judgeable and reproducible

**Actor outcome:** A judge can understand and observe the product in under 30 seconds and the complete loop within three minutes.

**Participating components:** Deployment/local start, reset, proof view, README, retained evidence, demo recording.

**Implementation tasks:** Add one-command local path, deploy web app, provide runner instructions, ensure responsive/accessibility baseline, retain fallback evidence, rehearse and record the real demo.

**State transition:** `FUNCTIONAL_CORE -> SUBMISSION_READY`.

**Success condition:** Fresh-start QA and the timed real demo pass before the freeze.

**Failure condition:** Undocumented credentials/state, dead controls, inaccessible evidence, more than three minutes, or central proof depends on simulation.

**Acceptance criteria:**

- Fresh clone/setup follows documented commands.
- App opens in under 30 seconds through the submitted route.
- Core controls work; no dead primary action exists.
- Failed and passed evidence packs remain inspectable.
- Demo is at most 3:00 and its link works in an unauthenticated/incognito check.
- Repo age, README, TestMu signup/actual run, conference registration, and form requirements are checked.

**Verification:** Fresh-start run, responsive and keyboard checks, timed rehearsal, incognito link check, repository history/status inspection.

**Winning requirement:** `[ELIGIBILITY] [CREDIBILITY] [JUDGE FIT] [DEMO] [SHIPS]`.

## Functional Core Gate

### Functional core

- [ ] Developer can start the real verification loop from the documented natural interface.
- [ ] Operator/Kane can submit a real destination change in the web app.
- [ ] Defective baseline shows `Approved` but does not persist.
- [ ] Kane performs a real reload/independent read and catches the mismatch.
- [ ] Real terminal `run_end` and exit code create `Blocked` status.
- [ ] Safe evidence references are inspectable.
- [ ] The real Kane result becomes the coding agent's next input.
- [ ] The coding agent applies an allowlisted persistence repair.
- [ ] The unchanged Kane test reruns.
- [ ] The new value survives fresh reload.
- [ ] A real passed result creates `Verified` status.
- [ ] Failed-before, patch, and passed-after proof are correlated.
- [ ] Infrastructure failures and invariant failures are intentionally distinct.
- [ ] The cycle is reproducible after deterministic reset.

### Integrity

- [ ] No Kane output is hardcoded.
- [ ] No dynamic status is represented by static demo data.
- [ ] No mock coding-agent result is presented as a real repair.
- [ ] No central feature exists only in a unit test or developer script.
- [ ] No exposed primary action is dead.
- [ ] Test/evidence changes cannot manufacture `Verified`.
- [ ] Every displayed dynamic value has the source listed in this plan.

Failure of any P0 item blocks scope expansion and submission claims.

## MUST WORK

- Load the real server-backed vendor record.
- Submit and validate a new demo destination.
- Reproduce visible success without persistence in the defective baseline.
- Reload/revisit and expose the stale durable value.
- Start the runner with documented configuration.
- Execute real Kane in agent mode.
- Parse and classify the real terminal event and exit code.
- Display the real failed cycle and evidence references.
- Build and pass a constrained repair packet to the real coding-agent adapter.
- Validate the actual changed-file scope.
- Rerun the same Kane test.
- Display the real verified cycle only after durable persistence passes.
- Reset and reproduce the demo.

## MUST PROVE

- The false-success defect exists in the real sample application.
- Kane catches persisted-state divergence rather than merely checking a toast.
- The parsed Kane result is the coding agent's actual next input.
- The source repair is real and limited to the intended persistence path.
- The second run uses the same requirement/test.
- The repaired destination survives an independent reload/read.
- `Verified` cannot be reached without the complete evidence chain.
- The repo and submission meet current eligibility requirements.

## MUST NOT FAKE

- Kane CLI calls, progress, `run_end`, exit codes, or credits
- Browser actions or reload behavior
- Vendor durable state
- Failed or passed verification status
- Evidence paths, `Result.md`, actions, screenshots, or test URL
- Coding-agent invocation, changed files, patch summary, or diff hash
- Repair outcome or targeted rerun
- Deployment availability or judge credentials
- Demo fallback provenance

## Product Credibility Requirements

- Clear status progression with timestamps and one allowed next action
- A compact proof chain, not a generic analytics dashboard
- Deterministic reset that preserves prior evidence
- Distinct application, setup, timeout, repair, and invariant errors
- Useful command help and configuration errors
- README with prerequisites, login boundary, local run, Kane run, reset, evidence, architecture, limitations, and fallback
- Responsive, keyboard-usable core surfaces
- No unexplained preexisting data or machine-only path
- Evidence identifiers shortened for scanning but expandable/copyable
- Explicit labels for local-only evidence versus uploaded/shareable evidence

## Success Criteria

| ID | Criterion | Evidence |
|---|---|---|
| SC-001 | One complete operator mutation workflow works in the real web app | Fresh-start manual and integration run |
| SC-002 | Defective baseline produces visible approval and stale durable state | Database/read output plus failed Kane evidence |
| SC-003 | Kane meaningfully catches the defect | Exit `1`, failed `run_end`, actions/evidence path |
| SC-004 | Kane result drives a real coding-agent repair | Adapter invocation record, sanitized packet hash, source diff |
| SC-005 | Same Kane workflow proves persistence after repair | Exit `0`, passed `run_end`, fresh durable read |
| SC-006 | Proof view correlates failure, patch, and pass | One cycle ID and inspectable evidence chain |
| SC-007 | Judge can access app in under 30 seconds and observe demo within 3:00 | Timed fresh-start and recording |
| SC-008 | Eligibility and submission gates are complete before freeze | Checklist with live links and repository history |

## Testing and Traceability

| Requirement group | Phase/slice | Acceptance evidence | Verification method |
|---|---|---|---|
| FR-001–FR-003 | Slice 1 | Real mutation, false success, stale reload | Unit, integration, manual fresh-browser |
| FR-004–FR-007 | Slice 2 | Failed Kane run creates Blocked cycle | Real Kane E2E, parser/exit/path tests |
| FR-008–FR-009 | Slice 3 | Evidence-driven allowlisted patch | Adapter contract, diff inspection, negative scope test |
| FR-010–FR-012 | Slice 4 | Unchanged rerun passes and proof chain renders | Real Kane rerun, integration and state-machine tests |
| FR-013–FR-016 | Slice 5 | Reproducible judge experience and fallback | Fresh clone, timed demo, responsive/accessibility/manual checks |
| NFR-001–NFR-005 | Slices 2–4 | No secrets, safe process/path/idempotency behavior | Secret scan, unit/integration negative tests |
| NFR-006–NFR-010 | Slice 5 | Judgeable UI and release readiness | Viewport, keyboard, build/lint/type/test, deadline checklist |

### Required test scenarios

1. Valid form input on defective baseline reports success but database value does not change.
2. Reload uses a server read and displays the old value.
3. Kane failure exit `1` creates `Blocked` and repair eligibility.
4. Kane exit `2` creates infrastructure error and no repair.
5. Kane exit `3` creates retryable state and no repair.
6. Missing/multiple/malformed `run_end` fails closed.
7. Traversal/symlink evidence path is rejected.
8. Duplicate run request does not create duplicate cycles or verification.
9. Repair attempt touching a forbidden path is rejected.
10. Passing toast without passing reload assertion cannot create `Verified`.
11. Allowed repair followed by unchanged test and durable reload creates `Verified`.
12. Failed repair rerun remains `Blocked` and retains both failures.
13. Reset returns the sample state while preserving historical evidence.
14. Fresh start works with documented prerequisites and no hidden seed step.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation and proof |
|---|---|---|---|---|
| RISK-001 | Kane authentication, credits, or Chrome fails late | Medium | Critical | Slice 0 first; retain local evidence/video fallback; verify actual run eligibility immediately |
| RISK-002 | Coding-agent CLI cannot be safely invoked non-interactively | Medium | Critical for Closed loop | Validate adapter first; choose one supported agent; do not fake automation; reframe to explicit handoff only through approved amendment if impossible |
| RISK-003 | Agent edits test/evidence to manufacture pass | Medium | High | File allowlist, one attempt, diff validation, immutable test hash |
| RISK-004 | Vercel cannot share runner-local evidence/database | High | Medium | Treat runner as local/VPS; normalize safe metadata to app store; retain local proof and submitted recording; validate deployment path early |
| RISK-005 | Deliberate defect is perceived as staged theater | Medium | High | Show real failed Kane output, actual source diff, unchanged test, fresh reload, and deterministic judge-injected value |
| RISK-006 | Scope expands into a generic dashboard | Medium | High | P0 gate; only one requirement, vendor, and repair cycle; reject analytics breadth |
| RISK-007 | Demo exceeds three minutes | Medium | High | Time every rehearsal; pre-authenticate Kane; use cached `testmd` replay when valid; show full proof without narration detours |
| RISK-008 | Submission or eligibility administrative gate is missed | Low/Unresolved | Critical | Complete signup, actual Kane run, conference registration, fresh repo, and link checks before product polish |
| RISK-009 | Evidence contains secrets or unsafe local paths | Medium | High | Redaction, allowlisted fields, canonicalized roots, secret scan, local/shareable labels |
| RISK-010 | Name collision causes confusion | Low | Low | Run quick validation only after functional core; rename through amendment if materially necessary |

## Feasibility and Scope Gate

Scores use 1 (weak) to 5 (strong).

| Dimension | Score | Evidence and uncertainty | Proof required / consequence if wrong |
|---|---:|---|---|
| Problem clarity | 5 | Approved, concrete defect with visible and durable states | Reproduce it; otherwise reframe workflow |
| User clarity | 5 | Developer and operator actions are explicit | Fresh actor journey; otherwise adjust interface |
| Technical feasibility | 3 | Kane contract is documented; actual environment and agent adapter unproven | Slice 0; failure blocks automatic loop |
| Operational feasibility | 4 | One local runner and one web app | Fresh setup; hidden local state would reduce judgeability |
| Schedule feasibility | 4 | One narrow loop over two build days plus submission buffer | Functional core by early 2026-08-21; otherwise cut P2/P4 work |
| Budget feasibility | 5 | Free Kane credits and existing platform assumed | Confirm no paid dependency; otherwise obtain approval or replace |
| Security feasibility | 4 | Narrow file/process scope and no real money | Negative subprocess/path/secret checks |
| Regulatory feasibility | 5 | No real payments or regulated data | Preserve demo-only data boundary |
| Dependency feasibility | 3 | Kane auth, Chrome, and agent CLI are external | Validate first; retain truthful fallback only |
| Adoption/judge feasibility | 4 | Direct rubric fit and three-minute narrative | Timed real demo; otherwise simplify presentation |

**Verdict:** Proceed with prerequisite validation. The smallest complete outcome is one real failed-before/repair/passed-after loop. If time is constrained, remove secondary proof-view polish, remote evidence synchronization, extra status detail, and naming work. Do not remove Kane, the automatic feedback step, the unchanged rerun, durable reload assertion, negative proof, or evidence integrity controls.

### Deferred or rejected work

| Work | Disposition | Reason |
|---|---|---|
| Multiple workflows or repositories | Deferred | Dilutes proof and schedule |
| Generic test dashboard and analytics | Rejected | Conflicts with approved differentiation |
| Real payment integration | Rejected | No value to the core proof; adds risk |
| User/team authentication | Deferred | Judges need immediate access |
| Multi-agent adapters | Future option | One validated adapter is sufficient |
| Visual regression/self-healing selectors | Rejected | Existing category and out of scope |
| Cloud-hosted Kane worker | Future option | Local/VPS runner is adequate for V1 |
| Automatic multi-attempt repair | Deferred | Increases scope and safety risk |

## Open Decisions

| ID | Decision | Deadline | Default and consequence |
|---|---|---|---|
| DEC-001 | Confirm Kane account/login/credits and Chrome work on the execution host | Before Slice 1 | Blocking; no product work should assume Kane works |
| DEC-002 | Select and validate exact non-interactive coding-agent CLI adapter | Before Slice 1 | Prefer the active Qwen Code/Codex-compatible environment; inability blocks automatic Closed loop |
| DEC-003 | Select persistence compatible with local demo and deployment | At scaffold selection | Prefer existing boilerplate database; SQLite only if deployment truth remains coherent |
| DEC-004 | Decide how runner-local evidence metadata reaches deployed proof view | Before Slice 2 completes | Local proof view is acceptable for demo; remote synchronization is P1 only if simple and real |
| DEC-005 | Confirm TestMu signup, actual Kane run, and conference registration | 2026-08-19 | Blocking for scoring, not code |
| DEC-006 | Validate StateMirror naming collision risk | After Functional Core Gate | Keep working name; rename only if material conflict |

Number of open decisions: 6. Blocking unknowns: DEC-001, DEC-002, and DEC-005.

## Assumptions

| ID | Assumption | Consequence if wrong |
|---|---|---|
| ASM-001 | The event deadline is 2026-08-21 23:59 IST. | Recalculate phase buffer immediately from official event page |
| ASM-002 | Existing free Kane credits and current hosting are sufficient. | Obtain explicit budget approval or remove paid dependency |
| ASM-003 | The repo will be freshly initialized on/after 2026-08-19 with MystiqueMide's Git identity. | Entry may be ineligible; do not reuse older history |
| ASM-004 | Judges accept a deployed web app plus documented local/VPS Kane runner because Kane cannot run in Vercel serverless. | Provide a one-command local judge path and recorded fallback |
| ASM-005 | A single automatic repair attempt demonstrates the closed loop sufficiently. | Add only an explicit second attempt through amendment if judging evidence demands it |
| ASM-006 | No real vendor/payment data is required. | Reassess privacy and security before collecting any such data |

## Ordered Phases and Milestone Plan

## Phase 1: External toolchain proven

### Objective
Prove Kane eligibility/tool behavior and the coding-agent adapter before building the product around them.

### Requirements covered
DEC-001, DEC-002, DEC-005; prerequisites for FR-004–FR-010.

### Scope
Slice 0 only; no product scaffold beyond a disposable capability target if needed.

### Planned work
Validate official installation/authentication, real Chrome execution, `--agent` NDJSON, exit/evidence behavior, conference/signup gates, and safe non-interactive agent invocation.

### Dependencies
TestMu account, Kane credits, Chrome, coding-agent authentication.

### Acceptance criteria
All Slice 0 criteria pass and sanitized evidence is recorded in state.

### Verification
Actual commands and outputs inspected; no implementation claim.

### Risks
External auth, credits, CLI drift, headless environment.

### Exit gate
Do not begin product implementation if Kane or agent invocation is unproven. Resolve, amend, or stop.

## Phase 2: False-success workflow independently observable

### Objective
Complete Slice 1 so the operator can reproduce the defect through the real web app.

### Requirements covered
FR-001–FR-003, FR-013; BR-001; relevant NFRs.

### Scope
One vendor, one form, one server-backed read, one deliberate persistence defect, one reset.

### Planned work
Select the lean scaffold and persistence, implement the complete operator flow, and add integration/fresh-browser proof.

### Dependencies
Phase 1; fresh repository and approved boilerplate choice.

### Acceptance criteria
Visible approval and stale post-reload durable value are reproducible.

### Verification
Tests and manual fresh-browser run.

### Risks
Client cache masking real reads; defect too artificial or nondeterministic.

### Exit gate
A judge can understand the defect without reading source.

## Phase 3: Kane blocks the false release with real evidence

### Objective
Complete Slice 2 and produce the strongest negative proof.

### Requirements covered
FR-004–FR-007, FR-012, FR-014; BR-002–BR-004; NFR-001–NFR-005.

### Scope
One Kane test, runner, parser, normalized evidence, cycle state, compact failed proof view.

### Planned work
Author/run test, integrate stable terminal contract, retain raw output, classify errors, validate evidence roots, and display `Blocked`.

### Dependencies
Phase 2 and Kane login.

### Acceptance criteria
The real defective workflow exits `1`, creates `Blocked`, and exposes inspectable evidence. Infrastructure failures do not trigger repair.

### Verification
Real Kane run plus parser/security negative tests.

### Risks
Selector/test fragility; evidence schema/path drift.

### Exit gate
Kane has caught a meaningful persistence defect, not just a UI signal.

## Phase 4: Kane evidence drives a constrained source repair

### Objective
Complete Slice 3 and make Closed loop literal.

### Requirements covered
FR-008–FR-009; BR-005–BR-007; security requirements.

### Scope
One repair packet, one adapter, one attempt, one allowlisted persistence path.

### Planned work
Sanitize evidence, invoke adapter, validate diff scope, record patch metadata, and stop on violations.

### Dependencies
Phase 3 and validated adapter.

### Acceptance criteria
The real failed criterion drives a real allowlisted source change while the test/evidence remain unchanged.

### Verification
Invocation record and inspected diff; forbidden-edit negative test.

### Risks
Prompt injection, uncontrolled edits, ambiguous agent result.

### Exit gate
The coding agent and Kane have demonstrably communicated through StateMirror.

## Phase 5: Same Kane workflow proves durable repair

### Objective
Complete Slice 4 and pass the Functional Core Gate.

### Requirements covered
FR-010–FR-012; BR-002, BR-004, BR-007.

### Scope
Targeted rerun, state correlation, durable-state confirmation, complete proof chain.

### Planned work
Run the unchanged test, verify persistence, handle repeat failure, and gate `Verified`.

### Dependencies
Phase 4 and runnable repaired app.

### Acceptance criteria
All Functional Core and Integrity checks pass with real failed and passed evidence.

### Verification
Real Kane passed rerun, independent read, state-machine tests, evidence inspection.

### Risks
Test invalidation after app changes; false correlation; stale server process.

### Exit gate
No P1/P2 work begins until the functional winning core is complete.

## Phase 6: Product credibility and judge amplification complete

### Objective
Complete Slice 5 without expanding the product's job.

### Requirements covered
FR-013–FR-016, NFR-006–NFR-010, submission success criteria.

### Scope
Reset, error clarity, one-command path, README, deployment, responsive/accessibility baseline, fallback evidence.

### Planned work
Make the real workflow fresh-start reproducible and easy to inspect.

### Dependencies
Phase 5.

### Acceptance criteria
Fresh-start, build, lint, typecheck, tests, real flow, viewport, keyboard, and under-30-second access checks pass.

### Verification
Executed project-specific commands and manual browser QA.

### Risks
Deployment/storage mismatch; hidden local dependencies.

### Exit gate
Submission candidate is functional, credible, and reproducible.

## Phase 7: Submission evidence frozen before deadline

### Objective
Record and verify the actual three-minute demo and submission package before submissions lock.

### Requirements covered
Eligibility and submission requirements.

### Scope
Timed demo, README final facts, paragraph, live/local path, links, repository history, clean-tree evidence.

### Planned work
Run final core loop, preserve evidence, record the real workflow, verify links incognito, and complete the form checklist.

### Dependencies
Phase 6 and administrative eligibility completion.

### Acceptance criteria
All submission items exist, are accessible, truthful, within limits, and verified before 2026-08-21 23:59 IST.

### Verification
Timed video, incognito links, fresh clone, Git status/log, final Kane evidence and live route checks.

### Risks
Upload delay, broken access, post-recording code drift.

### Exit gate
Freeze code/evidence used in the submission; no unverified post-freeze change.

## Deadline-Critical Sequence

1. 2026-08-19: Phase 1 and fresh repository eligibility.
2. 2026-08-19: Phase 2 false-success workflow.
3. 2026-08-20: Phases 3 and 4, real failed evidence and agent repair.
4. 2026-08-20: Phase 5, passed rerun and Functional Core Gate.
5. 2026-08-21 early: Phase 6 fresh-start QA, deployment, README, fallback.
6. 2026-08-21 with buffer: Phase 7 recording, link checks, submission.

If behind schedule, cut P2 judge amplification and P4 cosmetic work first. Never cut the real Kane negative proof, coding-agent feedback, unchanged rerun, or durable-state assertion.

## Build If Time Remains

- Judge-supplied destination value through Kane variables to weaken “scripted theater” criticism
- Optional uploaded Kane test URL when upload succeeds
- Downloadable sanitized proof manifest
- One compact timeline animation driven by real timestamps
- Second negative infrastructure state demonstration, only if it does not consume demo time

These are P2/P3 and cannot precede the Functional Core Gate.

## Optional Polish

- Tight dark visual system with dense evidence layout and no gradients
- Subtle status transition motion respecting reduced-motion preferences
- Syntax-highlighted compact repair packet and diff preview
- Polished empty/error copy and evidence tooltips
- Name validation and branding refinement

## Critical Dependencies

| Dependency | Purpose | Criticality | Data shared | Failure behavior | Fallback |
|---|---|---|---|---|---|
| Kane CLI and TestMu account | Real browser verification and evidence | Critical | Objective, target URL, test variables; credentials remain local | Stop automatic loop; show truthful infrastructure error | Retained real run/video for judge continuity, not a substitute for eligibility |
| Google Chrome | Kane browser execution | Critical | Browser session data | Toolchain blocked | Validated remote browser only through amendment |
| Coding-agent CLI/auth | Source repair | Critical for Closed loop | Sanitized evidence and repository scope | Remain Blocked/Repair failed | Explicit manual handoff only through approved scope amendment |
| Web deployment | Judge access | High | Public demo data only | Use documented one-command local run | Backup deploy or local recording |
| Durable database | Persistence invariant | Critical | Demo vendor/cycle data | Fail action visibly; never show Verified | Local database for judge path if deployment store fails |
| Git repository | Source and patch evidence | Critical | Public source, no secrets | Submission ineligible/unverifiable | None; initialize correctly and verify history |

## Definition of Ready

Implementation may begin only when:

- The approved StateMirror concept and this plan are accepted.
- The target directory contains only these planning artifacts or an explicitly inspected fresh repository.
- Kane account/signup, credits, login path, and Chrome prerequisites are available for Phase 1.
- Conference registration ownership is acknowledged.
- The repository will be initialized on or after 2026-08-19 with MystiqueMide's Git identity and no AI coauthor trailer.
- The exact first checkpoint and no-secret boundary are understood.
- No existing unrelated workspace artifacts will be modified.

Each later phase is ready only when its dependencies and prior exit gate pass.

## Definition of Done

StateMirror is done for this hackathon only when:

- Every P0 Functional Core and Integrity check passes.
- One real Kane failed run catches the false-success persistence defect.
- That Kane result is the coding agent's actual repair input.
- The actual source repair is scope-validated.
- The same Kane test produces a real passed rerun.
- The requested value survives a fresh durable read.
- The proof view correlates failure, patch, and pass without fabricated data.
- Project-specific unit, integration, build, lint, typecheck, security, fresh-start, responsive, and manual checks pass or any failure is disclosed.
- README and one-command/live access are verified.
- Repository age/history and eligibility gates are verified.
- The real demo video is no longer than three minutes and links work incognito.
- `PROJECT_STATE.md` records exact commands, results, files, remaining issues, and the submission checkpoint.

## Implementation Handoff Protocol

### Before execution

1. Read this entire plan.
2. Read `PROJECT_STATE.md`.
3. Inspect the repository and environment.
4. Confirm the current phase and checkpoint.
5. Verify the next action is still valid.
6. Resolve blocking dependencies.

### During execution

1. Follow the ordered functional phases.
2. Preserve scope, invariants, evidence integrity, and security controls.
3. Verify every checkpoint with executed evidence.
4. Record decisions, deviations, risks, failures, and blockers.
5. Do not claim completion without real Kane and application evidence.
6. Stop when a blocking acceptance criterion fails.
7. Do not push, deploy, publish, submit, or upload without the explicit authorization required for that external action.

### After each checkpoint

1. Update `PROJECT_STATE.md`.
2. Record changed files or assets.
3. Record commands, checks, and actual results.
4. Record acceptance criteria verified.
5. Record deviations and decisions.
6. State one next exact action.

### Plan amendment protocol

After execution begins, change this plan only through an `AMD-[number]` entry that states the original contract, proposed change, evidence, affected requirements/phases/tests/risks, and approval status. Update the plan only after required approval and preserve all checkpoint history in state.

## Final Planning Validation

| Test | Answer | Planning evidence |
|---|---|---|
| Actor Test | Yes, planned | Developer uses one runner command and proof view; operator workflow is real web UI |
| Functionality Test | Yes, planned | Mutation, reload, repair, rerun, and durable result form one vertical loop |
| Sponsor Test | Yes, planned | Kane is required for browser execution, terminal result, evidence, and rerun |
| Invariant Test | Yes, planned | `Verified` requires post-reload durable truth, not toast |
| Proof Test | Yes, planned | Failed run, patch, passed run, and durable record are correlated |
| Negative Test | Yes, planned | Defective baseline intentionally produces `Blocked` with safe state |
| Credibility Test | Yes, planned | Real persistence, reset, status, errors, evidence, and fresh setup are required |
| Demo Test | Yes, planned | Real loop is designed for the verified three-minute constraint |

These are planning answers, not implementation claims. Execution must prove each answer.

## Planning Audit

- Problem gate: Pass. Problem, actor, outcome, and value are specific.
- Evidence gate: Pass. Kane and hackathon claims were checked against official sources on 2026-08-19; unverified environment behavior is a prerequisite gate.
- Scope gate: Pass. One complete workflow is core; generic QA, real payments, and breadth are excluded.
- Design gate: Pass. Components, ownership, trust boundaries, failure behavior, and deployment split are defined.
- Requirement gate: Pass. Core requirements, rules, edge cases, and error classifications are observable.
- Delivery gate: Pass. Phases are functional vertical slices with dependencies, acceptance criteria, verification, and exit gates.
- Verification gate: Pass. Core requirements map to real Kane, application, diff, durable-read, and fresh-start checks.
- State gate: Pass subject to the companion state-file verification.
- Planning-only gate: Pass. No production code, scaffold, dependency, account, deployment, test run, or implementation claim is included.

## Research Sources

All sources were accessed on 2026-08-19.

| ID | Research question | Finding | Source | Confidence | Planning impact |
|---|---|---|---|---|---|
| RF-001 | What is Kane's stable automation contract? | `--agent` emits NDJSON; final `run_end` includes status, summary, one_liner, reason, duration, final_state/context, session/run paths, optional test URL; exit codes distinguish pass/fail/setup/timeout. | [Kane agents.md](https://www.testmuai.com/kane-cli/agents.md), TestMu AI | High | Parser automates only from terminal event plus exit code and fails closed |
| RF-002 | How is retained replay/evidence structured? | `_test.md` supports recorded replay; output contains `Result.md` and internal artifacts; session/run paths expose action evidence. | [Kane agents.md](https://www.testmuai.com/kane-cli/agents.md), TestMu AI | High | Commit/use one targeted test and retain before/after evidence |
| RF-003 | What must be validated before building? | npm install, login, real Chrome, example run, structured headless/agent output, and exit behavior are prerequisites. | [Kane CLI introduction](https://www.testmuai.com/support/docs/kane-cli-introduction/), TestMu AI | High | Phase 1 is prerequisite validation |
| RF-004 | What wins and what must be submitted? | Equal Ships/Verified/Closed loop/Craft scoring; Verified and Closed loop break ties; fresh repo, 3-minute video, README, paragraph, and live/one-command path required. | [Kane CLI Online Hackathon](https://luma.com/kanecli-online), TestMu AI | High | Optimize the real failed/repair/passed loop and submission evidence |
| RF-005 | What is the deadline and access expectation? | Submission locks 2026-08-21 23:59 IST; judges need working access in under 30 seconds. | [Kane CLI Online Hackathon](https://luma.com/kanecli-online), TestMu AI | High | Maintain a submission buffer and fresh-start path |
| RF-006 | Can Kane run in Vercel serverless? | Official agent docs require local Chrome/CDP behavior; no Vercel serverless execution path is documented. | [Kane agents.md](https://www.testmuai.com/kane-cli/agents.md), TestMu AI | Medium-High | Split deployed web app from local/VPS runner; validate rather than assume hosted execution |

No secondary competitive research is required for execution. The approved idea brief already records prior-art positioning, and further market research would consume the build window without changing the core plan.
