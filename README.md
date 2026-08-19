# StateMirror

**A release is verified by durable state after reload — not by a success message.**

StateMirror uses [Kane](https://www.testmuai.com/) to catch when a web app *says* a
change succeeded but the database disagrees, hands the failure evidence to a coding
agent, and proves the repair by rerunning the **same** real-browser test.

## The problem

A state-changing action can show a green "Approved" toast while the write silently
never persists. A shallow test that only sees the toast passes; the value reverts on
reload. AI coding agents make this worse by optimizing for visible behavior.

## What StateMirror does (the closed loop)

```
verify → Kane opens the app, submits a new value, sees "Approved",
          reloads, and reads the durable server value → they diverge → BLOCKED
repair → the sanitized Kane failure becomes a coding-agent task; codex edits only
          the persistence path (allowlisted) → VERIFYING
rerun  → the same, unchanged Kane test runs again; the value now survives reload
          and an independent DB read → VERIFIED
```

The demo workflow is a vendor **payment-destination approval**: consequential and
legible, with no real payment rail.

## The invariant

`VERIFIED` is reached only when the **same** requirement (hash unchanged) passes on
rerun (exit `0` + `run_end.status = passed`) **and** an independent server-side read
equals the requested value. There is no API/UI shortcut to `VERIFIED`.

## Live proof

- Operator view: [`/`](http://localhost:3000) — submit a destination, see "Approved".
- Proof view: [`/verification`](http://localhost:3000/verification) — the real
  failed → patch → passed chain with Kane exit codes, `reason_code`, the changed-file
  list, and the repair `diffHash`.
- A sanitized snapshot of a real VERIFIED cycle is committed at
  [`docs/PROOF.md`](docs/PROOF.md) as a fallback.

## Architecture

| Piece | Role |
|---|---|
| Next.js app (`app/`, `lib/`) | Operator flow + durable Postgres reads + proof view |
| Durable store (Prisma 7 + Postgres) | Source of truth for the destination and cycle records |
| StateMirror runner (`runner/`) | Runs Kane, parses the terminal `run_end`, builds the repair packet, invokes the agent, reruns, gates `VERIFIED` |
| Kane CLI + Chrome | Real browser execution and evidence |
| `codex exec` | The constrained coding-agent adapter (one attempt, file allowlist) |

The runner is **local/VPS** on purpose: Kane drives a real local Chrome, which Vercel
serverless cannot host. The web app is deployable separately.

## Prerequisites

- Node 22+ and npm
- Docker (for the local Postgres) — or any Postgres 16 with a `DATABASE_URL`
- Google Chrome (Kane launches it)
- Kane CLI, authenticated: `kane-cli login` (then `kane-cli whoami`)
- Codex CLI, authenticated: `codex login` (used only by the repair step)

## Quick start (local / VPS)

```bash
# 1. Start a dedicated local Postgres and write .env (loopback only)
bash scripts/dev-db.sh

# 2. Install dependencies (also generates the Prisma client)
npm install

# 3. Create the schema and seed the demo vendor
npm run setup

# 4. Build and start the web app  (terminal A)
npm run build && npm start          # http://localhost:3000

# 5. Run the closed loop            (terminal B)
npm run runner:verify   # → BLOCKED    (Kane catches the false success)
npm run runner:repair   # → VERIFYING  (codex fixes lib/persistence.ts only)
npm run runner:rerun    # → VERIFIED   (same test passes; value persists)
```

If the app runs on another host/port, set `APP_URL`, e.g.
`APP_URL="http://127.0.0.1:3000" npm run runner:verify`.

Reset the demo to a clean baseline at any time:

```bash
curl -X POST http://localhost:3000/api/reset
```

## Where evidence lives

- Kane sessions/evidence: `~/.testmuai/kaneai/sessions/<id>/…` (view with
  `kane-cli evidence serve <path>.evidence`).
- Runner raw NDJSON + codex logs: `runner/.runs/<cycleId>/…` (gitignored).
- Normalized, safe metadata: the `/verification` page and `docs/PROOF.md`.

## Tests

```bash
npm test         # unit + integration (persistence, parser, evidence, scope, gate)
npm run build    # type-check + production build
npm run lint     # eslint
```

## Limitations & reality checks

- The false-success defect is **intentional and isolated** in `lib/persistence.ts`;
  the git history shows it being caught and repaired.
- V1 performs **one** automatic repair attempt per cycle; further attempts are manual.
- The coding agent may edit **only** allowlisted application files; anything else is
  reverted and the attempt is rejected.
- Kane and the runner require a real local Chrome and credentials; they do not run in
  Vercel serverless.
- A public Vercel deployment (with a managed Postgres such as Neon) is optional — the
  judged path runs locally/VPS.

## Regenerate the fallback proof

```bash
npm run runner:export   # writes docs/PROOF.md from the latest cycle (sanitized)
```
