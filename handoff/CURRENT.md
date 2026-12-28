# Handoff — updated 2026-12-28 (13:06 UTC, build loop run 12:50: main `114e78b4`)

**Live site:** www.getconexto.com (bare getconexto.com redirects to it), confirmed by Carter 2026-10-24
(`decisions-2026-10-25-domain-and-kadesh.md` 1). Cloudflare Pages deploys `main` to the-divine-archives.pages.dev,
the deploy target behind it. Older sections below that say "not pointed" or "not public" are dated records of the
time and are kept as written. Build sessions still cannot open the live address; Carter's phone or Muse's crawler is the live check.


## Main moved 13:04: #311 live, ch02 drafting note off the page (2026-12-28 13:06 UTC, from `date -u`, build loop run 12:50)
- **Main `114e78b4`** (13:04:33, fast-forward from `96df8ea9`): **#311 ch02 Egypt: the drafting note taken off the published Sources** (kept word for word in `sources/ch02-egypt.md`). Per item: Carter's "1a" (`decisions-2026-12-28-carter-1a-311-merge-yes.md`). Reviewed run 11:54 (0 findings); this run wrote none of it. All 9 GitHub checks green incl. Lighthouse on `114e78b4`; local re-run this run: review-checks --build 10/0/0, verify 19/19 (run 12:20: full build no drift, framework 51/0, ch02 phone 390 clean). Deploy green. ch02 stays pending.
- Open PRs: **#307** V02 Dead Sea Scrolls jar (delta reviewed this run: 0 open findings; all checks green; waits only on Carter's per-item yes), **#312** closing headings ch22/ch28 + methodology note and **#313** eras-page placement note (built this run; need a review by another run, green, Carter's per-item yes), VR #265.

## Main moved 12:38: #310 live, ch59 cleared (2026-12-28 12:47 UTC, from `date -u`, build loop run 12:20)
- **Main `96df8ea9`** (12:38:34, fast-forward from `ce54661b`): **#310 ch59 Slavic & Baltic Paganism cleared** (Carter's "1b": `pending` off, logged in `reviews/cleared.json`). Reviewed run 11:54 (0 findings); this run wrote none of it. All 9 GitHub checks green incl. Lighthouse on `96df8ea9`; local full build no drift, verify 19/19, framework 51/0, review-checks --build 10/0/0; phone 390 ch59, home, museum: 0 site script errors (only the sandbox-blocked Google font), no sideways scroll, no review label. Deploy green.
- Open PRs: **#311** ch02 note off the page (Carter's "1a" on file; re-synced onto `96df8ea9` as `114e78b4`, diff identical, local green; waiting for Lighthouse), **#307** V02 Dead Sea Scrolls jar (F1 wording fix `1beb26d7`; needs a delta review by another run, green, Carter's per-item yes), VR #265.

## Main moved 11:41 and 11:48: #309 and #308 live (2026-12-28 11:52 UTC, from `date -u`, build loop run 11:09)
- **Main `a41719d2`** (11:41:47, fast-forward from `bd57cbae`): **#309 Newgrange in the headset** (VR 000b-2; Carter's per-item yes "2a" 05:48, re-confirmed "1a" 11:06; it also counts as Newgrange's VR walkthrough under OQ-4; Newgrange's own Pilgrimage `pending` flag unchanged). Re-synced by merge commit; the diff to `main` is byte-for-byte the reviewed one (VR run 05:11, 0 findings).
- **Then main `ce54661b`** (11:48:00): **#308 V09 Devil size out** (Carter's "b"; delta reviewed run 10:46, 0 findings), stacked on #309; its own diff identical to the reviewed `97cee4e8`.
- Both heads: all GitHub checks green incl. Lighthouse; local full build, verify 19/19, framework 51/0, review-checks --build 10/0 (#308: 1 old Wikipedia-share warning); headset checks xr-newgrange, xr-chooser, xr-entry, xr-site all passed; phone checks 0 script errors. Deploys green (11:42, 11:48).
- Open PRs: **#310** ch59 cleared (Carter's 1b), **#311** ch02 drafting note off the page (`d6e73cfe`), both built this run and needing a review by another run; **#307** Dead Sea Scrolls V02 turnable jar (built ~04:03, not in any handoff file until now; needs review); VR #265.

Older entries (2026-12-27 and before; the 03:52 live-session entry of 12-28, run 12:20; the 11:01 entry, run 12:50) moved word for word runs 20:41, 21:20, 21:53, 23:00, the 22:43, 23:22 and 03:10 live sessions and runs 10:46 and 11:09 to `handoff/archive/CURRENT-to-2026-12-27.md`.
Older text: `handoff/archive/CURRENT-to-2026-12-26.md` (moved word for word 2026-12-26), `handoff/archive/CURRENT-to-2026-12-21.md` (moved 2026-12-21), `handoff/archive/CURRENT-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:15 UTC) and `handoff/archive/CURRENT-to-2026-12-13.md`.
