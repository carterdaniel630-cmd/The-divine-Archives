# FIX — Narrow the `*secret*` .gitignore pattern (Carter, 2026-11-30)

Carter ruled YES on the recommendation, Daily Desk item 14, 2026-11-30.

## The problem

The `.gitignore` hardened by the 2026-11-25 IP fix (PRs #192/#193) carries the bare pattern `*secret*`. It is wider than its job: it also matches `docs/museum/secret.js` — a museum page module (the hidden-arcade symbol-wall puzzle), not a secret. A pattern meant to keep real secret files out of the repo should not be able to swallow site content.

## The change

Replace the single line `*secret*` with a narrowed set that keeps real secret-bearing files covered and cannot catch the museum page:

```
*secret*.*
*secrets*
!docs/museum/secret.js
```

If the loop finds a cleaner equivalent, it may use it — the acceptance checks below are the contract, not the exact lines.

## Acceptance checks

- `git check-ignore docs/museum/secret.js` returns NO match.
- `git check-ignore` DOES match probe names for real secret files, e.g. `test-secret.json`, `api-secret.txt`, `secrets.yaml`, `.env.secret`.
- Every other `.gitignore` line is untouched; `.claude/settings.json` stays tracked (Carter ruled "keep it," 2026-11-29) — this fix does not revisit that.
- No other files changed.

— atlas
