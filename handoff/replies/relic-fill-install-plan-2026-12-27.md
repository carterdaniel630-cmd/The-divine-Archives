# Museum relic fill — what blocks step 1, and how an install would run (build loop run 22:37, 2026-12-27)

Commission: `handoff/build-museum-relic-fill-commission-2026-12-25.md`. atlas's files are now all on `staging/ready-line`
(`handoff/relic-fill/`: 81 builds in Vault-slug folders, the Birmingham Qur'an AUDIT and PLAQUE, the Aztec Sun Stone, the
Crown of Thorns V06 `crown-of-thorns-v2.html`, and the 132-build register). Still missing: `blackstone-real.glb`.
Times below from `date -u`.

## Step 1's two pieces cannot ship yet (read this run)
1. **Birmingham Qur'an** (sacred object). `AUDIT.md` judges it **HOLD**: the leaves carry generated "pseudo-Hijazi" strokes,
   not the manuscript's words (the build's own code: "It is not a transcription"), and the plaque says the verse dots are
   "exactly as the hand here shows". Its repair 1 (texture the real folios) is the one that lifts the hold, and it cannot be
   done from here: this session has no network for the image, and the Commons photograph the audit names shows folios 1v/2r
   only, two of the four pages. Repairs 2 (plaque line) and 3 (bifolio) are small but do not lift the hold on their own,
   and shipping a sacred text with invented writing on it is what the audit forbids. **Blocked on:** the four page images
   (atlas or Carter), then the pass lane's re-run.
2. **Aztec Sun Stone.** Register row 3: **Pass 1 HELD** (first batch, 2026-12-17), and **no Vault home** (homes-49 Block 1:
   "their holds stand until the pass lane clears them — building a Vault home does not lift a pass hold"). The commission's
   phone-header overlap fix (step 4) is a small change, but the piece still cannot ship. **Blocked on:** atlas's pass lane.

## The wider question: Pass 1 is 0 of 132
The register says Pass 1 stands **0/132 done** (5 held, 127 not started) and no build has passed. The commission (step 2)
asks that plaque and viewer text match the Vault entry's sourced text, and the register calls the pass the place where the
named-detail audit and the plaque check are done. Nothing on file says whether the loop may do that pass itself or must wait
for atlas's pass lane. That goes to Carter (STATUS → Needs Carter).

## How an install would run, once a viewer is cleared (prepared, not built)
- **The 3D engine.** Every build loads a local `three.min.js` (the old one-file form of three.js), which the site does not
  carry and this session cannot download. The site has only the current `docs/assets/vendor/three/three.module.min.js`. The
  builds use core parts only (no add-ons, checked by search over all 84 folders), so each can be ported to import the site's
  copy. But they were written for an older three.js (`renderer.outputEncoding`, `THREE.sRGBEncoding`, removed since), and
  lights have been measured differently since: a ported viewer will not look the same until its lights and colour output are
  re-tuned. So every install needs a side-by-side look against atlas's renders; a port that "loads" is not done.
- **Where it goes.** One page per viewer under `docs/vault/` (e.g. `docs/vault/crown-of-thorns-viewer.html`), linked from the
  entry's "Study the object" section, `pending: true` on the entry, sitemap and build steps as for any page.
- **Checks per viewer.** Plaque line by line against the Vault entry's sources; a headless phone-size check (script errors,
  the performance budget, header overlap); independent review; each its own PR and Carter's yes (a new page; sacred objects
  NEEDS CARTER by rule).
- **Order once cleared.** Black Stone (the corrected GLB first, never the old build), Birmingham Qur'an after its real pages,
  then the exact Vault homes by the register's pass queue.
