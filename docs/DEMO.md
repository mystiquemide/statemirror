# StateMirror — demo script & QA checklist

## 3-minute demo (real product path)

Pre-stage (before recording): Kane + codex logged in; Postgres up; app built and
started; run `curl -X POST localhost:3000/api/reset` for a clean baseline.

1. **0:00–0:25 — The claim.** Open `/`. "A release is verified by durable state
   after reload, not by a success message." Show the saved destination
   (`acct-OLD-1001`).
2. **0:25–0:55 — The false success.** Type `acct-NEW-2002`, click **Approve change** →
   "Approved". Reload → the saved destination is **still `acct-OLD-1001`**. The write
   never persisted.
3. **0:55–1:30 — Kane blocks it.** In the runner terminal: `npm run runner:verify`.
   Show `BLOCKED` and open `/verification`: real exit `1`, `assertion_error…`, Kane's
   one-liner describing the reload mismatch.
4. **1:30–2:15 — The agent repairs it.** `npm run runner:repair`. Show `VERIFYING`, the
   changed-file list (`lib/persistence.ts` only), and the `diffHash`. Optionally show
   the one-line diff adding `prisma.vendor.update`.
5. **2:15–2:55 — Proven.** `npm run runner:rerun`. Show `VERIFIED`, then reload `/` →
   saved destination is now `acct-NEW-2002`. On `/verification`, show the
   failed → patch → passed chain on one cycle.
6. **2:55–3:00 — Close.** "Same test, real browser, durable truth. That's Verified."

Keep it to 3:00. Pre-warm Kane; avoid narration detours.

## Fresh-start QA checklist

- [ ] `bash scripts/dev-db.sh` starts Postgres and writes `.env`.
- [ ] `npm install` succeeds (Prisma client generated).
- [ ] `npm run setup` applies migrations and seeds the vendor.
- [ ] `npm run build` is green; `npm run lint` clean; `npm test` passes.
- [ ] `npm start` serves `/` in well under 30 seconds.
- [ ] `/` shows the durable value; Approve → "Approved"; reload shows old value (defect).
- [ ] `runner:verify` → BLOCKED with real evidence; `runner:repair` → VERIFYING, only
      `lib/persistence.ts` changed; `runner:rerun` → VERIFIED and `/` shows the new value.
- [ ] `/api/reset` restores the baseline; the loop is repeatable.
- [ ] 360px width and desktop: no overflow; keyboard focus visible; controls labeled.
- [ ] No secret appears in the repo, logs, proof view, or `docs/PROOF.md`.

## Submission gates (user-owned)

- [ ] Repository initialized on/after 2026-08-19 with MystiqueMide's Git identity, no
      AI co-author trailers. (Done in this repo.)
- [ ] TestMu signup + a real Kane run. (Kane account authenticated; real runs recorded.)
- [ ] Conference registration completed. (**Pending — external.**)
- [ ] 3-minute demo video recorded; link works in incognito.
- [ ] Submission form fields complete before 2026-08-21 23:59 IST.
- [ ] (Optional) Public URL via Vercel + Neon once a `DATABASE_URL` is provided.
