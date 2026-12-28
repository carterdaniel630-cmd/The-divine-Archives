# Handoff — updated 2026-12-28 (03:10 UTC, live session: #303 live; main `ab3f3ada`)

**Live site:** www.getconexto.com (bare getconexto.com redirects to it), confirmed by Carter 2026-10-24
(`decisions-2026-10-25-domain-and-kadesh.md` 1). Cloudflare Pages deploys `main` to the-divine-archives.pages.dev,
the deploy target behind it. Older sections below that say "not pointed" or "not public" are dated records of the
time and are kept as written. Build sessions still cannot open the live address; Carter's phone or Muse's crawler is the live check.


## Live session 03:02–03:10: #303 live, private note removed (2026-12-28 03:10 UTC, from `date -u`)
- **Main `ab3f3ada`** (fast-forward from `cbe80a43`): #303, the Crown of Thorns you can turn (Vault V06, new viewer page; V06 stays pending). Carter's "2a" (`decisions-2026-12-28-carter-1a-2a-3a-4a-5a-private-note-303-armory-boards-eggs.md`); reviewed, delta 0 findings twice; GitHub green incl. Lighthouse; deploy green.
- **Carter's 1a:** a private, non-project item in atlas's sweep was removed from the file and from `staging/ready-line`'s history (only branch holding it; force-push with lease, tree unchanged otherwise). Every staging commit from atlas's sweep on has a new id (old `b13332ff` and later ids quoted in handoff files no longer resolve on the branch). GitHub still serves the old commit by its id until GitHub Support purges it: Carter's step.
- Carter's 3a, 4a, 5a recorded in the same file (armory batch 1 build covered; board games wait for fact sheets; eggs stay dropped). Open PRs: VR #291, #295, #302, #265.

## Live session 22:40–23:25: #300, #299 and #301 live (2026-12-27 23:25 UTC, from `date -u`)
- **Main `6a3a09d1`** (from `eebdd728`, via `09733714`): #300 (ch43: the 1487 figure of 80,400 shown as disputed, both sides named; Graulich 1991 cited; ch43 stays pending) and #299 (the Museum Shop as a place you walk into: entrance, three rooms, cross-shelves, featured Nebra Sky Disc cap; same stock, links and prices). Carter's "1a 2a" (`decisions-2026-12-27-carter-1a-2a-300-299-merge.md`); reviewed 0 open findings; re-synced and stacked with diffs identical to the reviewed ones; local and GitHub green incl. Lighthouse on each head; deploys green.
- **Then main `cbe80a43`** (23:24): #301, the status cross-check tool `tools/loop-reconcile.js` (no page changed), on Carter's "a"; diff identical to the reviewed one; all checks green; deploy green.
- Open PRs that must now re-sync onto `cbe80a43` before a merge: #303, VR #291/#295/#302/#265. Reply: `handoff/replies/2026-12-27-2322-live-300-299-live.md`.

## Build loop run 23:00: relic fill Pass 1, Crown of Thorns V06 (2026-12-27 23:14 UTC, from `date -u`)
- Main unchanged (`eebdd728`). New **PR #303**: atlas's Crown of Thorns viewer ported to the site's three.js as `docs/vault/crown-of-thorns-viewer.html`, linked from V06; Pass 1 fixed 4 plaque lines; V06 pending. Needs independent review, GitHub green, Carter's per-item yes.
- #301 mergeable but held by the live session's claim on `main` (`CLAIM-merge-300-299.md`). Open: #303, #301, #300, #299 (claim), #291 and #295 (VR), #302 (VR), #265 (VR). Reply: `handoff/replies/2026-12-27-2300-loop-relic-crown-of-thorns.md`.

Older entries (2026-12-27 and before) moved word for word runs 20:41, 21:20, 21:53, 23:00, the 22:43, 23:22 and 03:10 live sessions to `handoff/archive/CURRENT-to-2026-12-27.md`.
Older text: `handoff/archive/CURRENT-to-2026-12-26.md` (moved word for word 2026-12-26), `handoff/archive/CURRENT-to-2026-12-21.md` (moved 2026-12-21), `handoff/archive/CURRENT-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:15 UTC) and `handoff/archive/CURRENT-to-2026-12-13.md`.
