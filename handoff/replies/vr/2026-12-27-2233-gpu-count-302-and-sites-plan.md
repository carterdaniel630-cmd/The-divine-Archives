# VR run 22:33 (scheduled): 000f built → PR #302; 000b's plan drafted (its first step goes to Carter)

Halt: none. VR-LOCK: none found; taken. Decisions read: `decisions-2026-12-27-carter-a-295-merge-yes.md` (new since VR-STATUS:
Carter's "a", #295 merge yes after #291; the build loop carries it). No `handoff/vr/` spec set. One piece (only one buildable).

## 000f: the GPU count facing the arch → PR #302 `loop/vr-gpu-count` `edc9dfdb` (stacked on #295)
**Cause found (traced, not inferred).** A probe (scratch copy of the check; never committed) recorded every geometry and texture
the renderer uploads, with the moment, the rig and the head, and which scene object owns it. After the second visit, facing the
arch, the new uploads were 6 geometries and 4 textures: the upper panels of two Rotunda rooms (ch01 at about (-4.6, -3.0), ch46 at
about (-11, -9.4); 3 meshes, 2 textures each), same objects as before (same ids, visible all along), drawn for the first time.
They were drawn in the check's own `visit()`: it moved the stand-in head back to the rig's middle and drew 3 frames before placing
the rig, so the view came from 4.3 m behind the visitor (rig z 6.62, head 0), from where those panels are in sight. Facing the hall
that stray view points elsewhere, which is why that count held. From the second visit to the third the counts held (169 → 169);
the only per-visit object is the planetarium's label sprite, replaced one for one. **So: the check's first upload, not a leak.**
Not the late hand-back either (the same with it off).

**Fix (`tools/xr-site-check.js` only):** `visit()` places the rig around the head where it is (new check: in front of the arch,
facing it); `walkIn` walks from the head's start (0 on the first visit: section 1 unchanged); section 4 counts facing the arch,
as the hand-back leaves you; the facing-the-hall workaround is removed.

**Checks on `edc9dfdb`:** xr-site-check **all passed** (159 → 159 geometries, 45 → 45 textures, facing the arch). Negative
controls: (A) the old head-first placement back in: **FAIL 159 → 165, 45 → 49** (the 19:27 numbers); (B) geometry disposal
switched off in the page: **FAIL 404 → 502**. Build order: no diff; verify 19/19; framework 51/0; review-checks
`--base origin/main --build` 10/0/0. No `docs/` file changed: the flat museum and phones are untouched (no browser look needed).
GitHub CI: not yet read (the next run does; no lock held waiting).

## 000b: more Pilgrimage sites in the headset, the plan
Live sites on `main` besides the Great Pyramid (from `docs/assets/pilgrimage-data.js`): Göbekli Tepe, Newgrange, Delphi, the
Library of Alexandria, Qumran caves, Persepolis, Mogao caves, Borobudur, Angkor Wat, Chichén Itzá. Preview, not live (not
planned until live): Stonehenge, Mount Ararat & the Ark tradition, Golgotha and the Tomb (to Carter first in any case).

**Found while planning:** the museum has one golden arch, and in the headset it opens only the Great Pyramid (`app.js`
`XR_SITE`). The site engine itself has nothing Pyramid-only in it. So a second site in the headset first needs a way to choose a
site there, which is interaction design (VR-LOOP.md: surface, don't decide). That goes to Carter (VR-STATUS → Needs Carter), with
options and a recommendation. Nothing of 000b is built until he answers.

**Proposed order once he has (one piece and PR per site, each with its own headset check like the Pyramid's, merged per item):**
1. Newgrange (a passage and chamber: re-uses the Pyramid's low-passage and stand rules most directly).
2. Delphi (the largest live site; open terraces, slopes and steps: stick walking on slopes).
3. Göbekli Tepe. 4. Persepolis. 5. Chichén Itzá. 6. Library of Alexandria.
Living places of worship, or sites built around sacred texts and images, to Carter one by one before any build: Angkor Wat and
Borobudur (active Buddhist temples), Mogao caves (Buddhist cave shrines), Qumran caves (the scrolls). Whether that list is right is
part of his question.

## Next
Review #302 (a run that wrote none of it), read its CI; then Carter's answer on the chooser. Chained.
