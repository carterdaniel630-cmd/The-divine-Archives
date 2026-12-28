# Handoff — updated 2026-12-28 (11:52 UTC, build loop run 11:09: main `ce54661b`)

**Live site:** www.getconexto.com (bare getconexto.com redirects to it), confirmed by Carter 2026-10-24
(`decisions-2026-10-25-domain-and-kadesh.md` 1). Cloudflare Pages deploys `main` to the-divine-archives.pages.dev,
the deploy target behind it. Older sections below that say "not pointed" or "not public" are dated records of the
time and are kept as written. Build sessions still cannot open the live address; Carter's phone or Muse's crawler is the live check.


## Main moved 11:41 and 11:48: #309 and #308 live (2026-12-28 11:52 UTC, from `date -u`, build loop run 11:09)
- **Main `a41719d2`** (11:41:47, fast-forward from `bd57cbae`): **#309 Newgrange in the headset** (VR 000b-2; Carter's per-item yes "2a" 05:48, re-confirmed "1a" 11:06; it also counts as Newgrange's VR walkthrough under OQ-4; Newgrange's own Pilgrimage `pending` flag unchanged). Re-synced by merge commit; the diff to `main` is byte-for-byte the reviewed one (VR run 05:11, 0 findings).
- **Then main `ce54661b`** (11:48:00): **#308 V09 Devil size out** (Carter's "b"; delta reviewed run 10:46, 0 findings), stacked on #309; its own diff identical to the reviewed `97cee4e8`.
- Both heads: all GitHub checks green incl. Lighthouse; local full build, verify 19/19, framework 51/0, review-checks --build 10/0 (#308: 1 old Wikipedia-share warning); headset checks xr-newgrange, xr-chooser, xr-entry, xr-site all passed; phone checks 0 script errors. Deploys green (11:42, 11:48).
- Open PRs: **#310** ch59 cleared (Carter's 1b), **#311** ch02 drafting note off the page (`d6e73cfe`), both built this run and needing a review by another run; **#307** Dead Sea Scrolls V02 turnable jar (built ~04:03, not in any handoff file until now; needs review); VR #265.

## Main moved 11:01: #306 and VR #291, #295, #302, #305 live (2026-12-28 11:06 UTC, from `date -u`, recorded by build loop run 10:46)
- **Main `bd57cbae`** (fast-forward from `e8e26aba`, pushed 11:01:53 UTC by build loop run 07:43, resumed after a pause; this run did not push `main`): #306 loop-reconcile matching fix, then the VR stack #291 refused-section retry, #295 re-entry, #302 GPU count, #305 site chooser at the golden arch. Each had Carter's per-item yes on file. Deploy, graph, verify, runtime and link checks green on `bd57cbae` (read 11:03).
- Open PRs: #309 VR Newgrange (Carter's yes on file; needs re-sync onto `bd57cbae`), #308 V09 Devil size out (delta reviewed 0 findings run 10:46; needs re-sync onto `bd57cbae`), VR #265.

## Live session 03:52–04:02: #304 live (2026-12-28 04:02 UTC, from `date -u`)
- **Main `e8e26aba`** (fast-forward from `ab3f3ada`, pushed 03:57): #304, the Codex Gigas you can turn (Vault V09, new viewer page `docs/vault/codex-gigas-viewer.html` linked from V09; V09 stays pending). Carter's "a" (`decisions-2026-12-28-carter-a-304-merge-devil-size-later.md`); reviewed run 03:20 + delta run 03:33 (0 open); all 8 GitHub checks green; deploy green.
- The V09 Devil-size line ("nearly a metre high") stays as it is until a session opens the National Library of Sweden's page (Carter's (a)). Open PRs: #306 (loop tool; delta review next), VR #265, #291, #295, #302, #305.

Older entries (2026-12-27 and before) moved word for word runs 20:41, 21:20, 21:53, 23:00, the 22:43, 23:22 and 03:10 live sessions and runs 10:46 and 11:09 to `handoff/archive/CURRENT-to-2026-12-27.md`.
Older text: `handoff/archive/CURRENT-to-2026-12-26.md` (moved word for word 2026-12-26), `handoff/archive/CURRENT-to-2026-12-21.md` (moved 2026-12-21), `handoff/archive/CURRENT-to-2026-12-20.md` (moved word for word 2026-12-20 ~02:15 UTC) and `handoff/archive/CURRENT-to-2026-12-13.md`.
