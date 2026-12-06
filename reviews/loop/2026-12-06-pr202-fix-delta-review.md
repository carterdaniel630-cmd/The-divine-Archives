# VR loop: delta review of PR #202's fix (2026-12-06, ~01:30 UTC)

Run session ..01HFWzTp7ihryqirXCFikXfw. It wrote neither #202's build (..01HFWzTm3BHGYAMynLMUfgyC) nor its fix
(..01HFWzTnTypJ64DEqpyzsbsL). The run that took VR-LOCK at 22:47 for this same review (..01HFWzTpNNWvegpEN6pB3FUr) left
no reply and no review; its lock was over 2 h old (stale) and was replaced.

**Candidate:** `loop/vr-arch-teleport` @ `03a6024d` (fix on `75d1a440`). Delta `75d1a440..03a6024d`: `xr-move.js`
`updateAim()` (+ comments), `xr-arches.js` header comment, `tools/xr-entry-check.js` section 11 (+4 checks).
Rules: `reviews/REVIEWER.md` §3–§4 (the `reviewer` skill was not loadable in this session; followed the file directly).

## In plain words
The fix works for what the first review found: aiming at the floor a few metres past a nearby doorway now lands where you
aim. But one smaller case of the same problem is left: **standing close to a doorway (within about 2 m) and pointing low and
far through it, you land only 1.2 m past the doorway, 1–1.5 m short of where the ordinary teleport would put you.** It is
a small fix; it goes back to the build side. #202 is not ready for Carter's yes yet.

## Step one: automatic checks (worktree of `03a6024d`)
- Full build order: no diff. Every `tools/verify-*.js`: 18/18. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: PASSED 9, 0 failed, 0 warnings.
- `tools/xr-entry-check.js` (alone): all pass, 167 (incl. the 4 new section 11 checks), 0 script errors.
- `tools/museum-baseline.js` (flat museum, no headset): 0 errors, 2.76 MB total (unchanged in kind; the fix touches only
  the headset aim path).
- GitHub on `03a6024d`: 6/6 completed green (Review checks, Framework, Game runtime ×2, Lighthouse, guard). The "links"
  push check that #201 has did not run here: it only runs when HTML pages or build tools change, and this delta changes
  neither. Not a gap.

## Step two: checklist (§4)
1–5: not applicable (no content). 6. Sensitivity: pass (movement only, pilot rooms). 7. 3D: renders, 0 errors; one
behaviour finding below.

The code: `floorReach` = horizontal distance from the hand to where the straight controller ray meets the floor; the
archway is asked only when that is over 8 m (or the ray does not go down). The maths is right. Note (not a finding): the
8 m is measured from the hand, while the ordinary arc's 8 m clamp is from the head; the comments say "from the hand", and
the two differ by tens of centimetres.

### Re-run of the first review's probes, plus the edge (probe copy of section 11, not committed; distances from where the visitor stands)
| Stand | Aim at floor | floor reach | Result | Lands | Ordinary arc would land |
|---|---|---|---|---|---|
| 2.5 m before Rotunda north arch | 5 m past it | 7.17 m | ordinary arc | 3.11 m | 3.11 m |
| 2.5 m before Wing II door | 6 m past | 8.17 m | archway | 3.70 m | 3.20 m |
| 2.0 m before ch02 door | 4 m past | 5.67 m | ordinary arc | 2.93 m | 2.92 m |
| **0.6 m before Rotunda north arch** | 9 m past | 9.27 m | archway | **1.80 m** | 3.29 m |
| **1.0 m before Wing II door** | 8 m past | 8.67 m | archway | **2.20 m** | 3.24 m |
| 4.0 m before ch02 door | 4.5 m past | 8.17 m | archway | 5.20 m | 3.20 m |

Finding 1 of the first review: **fixed** for probes 1 and 3. Probe 2 (the stated edge, 8.17 m here): the shortcut, landing
0.5 m farther than the arc would. That much matches the fix reply's account and is not a finding.

### Finding 1 (fixable, minor; not self-fixed: the reviewer writes none of the candidate)
**Close to a doorway, a low, far aim through it lands shorter than the ordinary teleport.** Pointed shallowly at the floor,
the ordinary arc lands about 3.2–3.3 m away; the archway shortcut lands at (distance to the arch + 1.2 m). So within about
2 m of an arch, any floor aim past 8 m through it lands 1–1.5 m *shorter* than the ordinary teleport would (rows 4–5). The
fix reply says that side of the line "lands as far or farther than the ordinary arc would"; that holds only from about 2 m
out. It is the same symptom as the original finding (a teleport through a doorway becoming a short hop), in a narrower case.

Suggested fix (the fixing run decides): when the floor reach is over 8 m, work out the ordinary arc's landing too, and take
the archway only if the arc is not valid or the archway's landing is farther from the head than the arc's. Add a section 11
check that stands ~0.6 m before an arch, aims at the floor ~9 m past it, and expects a landing no shorter than the arc's.

## Also found (not about #202's code)
The build loop's commit `ca5b0caa` on `review-log` (filing #200's review) removed the first #202 review's files and its
`runs.md` line, most likely by committing from an older tree. This run puts them back unchanged from `b4f38f1f` while filing
this review. Nothing else in that commit was touched.

## Verdict
**Not passed: 1 finding (fixable, minor).** Filed on `review-log` as NEEDS CARTER (auto-pass suspended). Back to the build
side: a VR run that is not this session fixes it on `loop/vr-arch-teleport`, then a run that wrote neither fix does a delta
review. Nothing merged.
