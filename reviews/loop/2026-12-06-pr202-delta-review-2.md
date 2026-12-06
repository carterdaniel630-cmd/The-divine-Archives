# VR loop: second delta review of PR #202 (2026-12-06, ~05:05 UTC)

Run session ..01HFWzTpQuaSD7cRQSHB4s5f (scheduled VR loop run, VR-STATUS Next 1). It wrote none of #202's commits
(build ..01HFWzTm3BHGYAMynLMUfgyC, fix 1 ..01HFWzTnTypJ64DEqpyzsbsL, fix 2 + re-sync ..01HFWzTjnAs5RkLweGScLqQk) and none of
its earlier reviews. Rules: `reviews/REVIEWER.md` §3–§4 (the `reviewer` skill is listed in this session but the run followed
the file directly, as the earlier VR reviews did).

**Candidate:** `loop/vr-arch-teleport` @ `129c1a34`. Delta `03a6024d..129c1a34`: fix `953589d5` (`xr-move.js` `updateAim()`,
`tools/xr-entry-check.js` section 11) and the merge of `main` `2783670b`.

## In plain words
The fix works: standing close to a doorway and pointing low and far through it now lands you where the ordinary teleport
would, in every one of 81 aims tried at three doorways. The site code is right. But the fix moved one of the automatic
checks off the spot it was written for: the check that "pointing at the wall beside the Rotunda's north arch is not the arch"
now runs from 35 m away in the Wing II corridor instead of from beside the arch, so it no longer tests what it says. That is
a small fix to the checking script only (no change to what a visitor sees). It goes back to the build side once more; #202 is
not ready for Carter's yes yet.

## Step one: automatic checks (worktree of `129c1a34`)
- Full build order (stamp-dates, og, vault, chapters, pages, museum, framework, entity registry, sky): no diff.
- Every `tools/verify-*.js`: 18/18. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: PASSED 9, 0 failed, 0 warnings.
- `tools/xr-entry-check.js` (alone): all 172 pass, 0 script errors.
- `tools/museum-baseline.js` (flat museum, no headset): 0 errors, 2.76 MB (2,757,081 bytes), unchanged.
- GitHub on `129c1a34`: 8/8 completed green (lighthouse, checks, test, runtime ×2, guard, links, verify). PR mergeable state
  "clean".
- One probe run crashed its browser in section 9 (reading), before reaching anything this delta touches; the re-run and the
  plain committed run both passed section 9. Recorded, not a finding (the environment, not the code).

## Step two: the re-sync merge
- Diff against `main` `2783670b`: the same five files as before (`museum.html`, `app.js`, `xr-arches.js`, `xr-move.js`,
  `xr-entry-check.js`).
- Outside those five, `953589d5..129c1a34` equals `main`'s own change since the merge base `8f4e128b` exactly (24 files,
  307+/108−, diffs identical). Inside them, the changed lines against `main` match the branch's own changes against the base
  line for line, except `app.js`'s import version strings (`xr-move.js?v=8`, `xr-walk.js?v=3` from `main`) and
  `museum.html`'s `app.js?v=65`. The merge added only `main`'s already-live diff.

## Step three: the fix (`953589d5`)
- The arc's landing is now always worked out first; on a floor aim beyond 8 m through an archway, the archway is dropped when
  it would land no farther from the head than the arc (or kept when the arc has nowhere to stand). Aimed level or up (no
  floor meeting), the archway always applies. Matches the first delta review's suggestion. Correct.
- Side effect, checked and harmless (not a finding): `d` is now held to 8 m when the arc is clamped, so the red "no" sign
  for a far invalid aim is sized for where it actually stands (8 m) rather than for the unclamped throw.

### Probes (probe copy of section 11 in the worktree, not committed, removed after)
81 floor aims through the three doorways, standing 0.3–4 m before each and aiming 4–12 m past it:
- Rotunda north arch: 41 aims (8 stand-backs × 6 aim distances, the last run cut short by time). Wing II door and ch02's door:
  15 each (5 × 3). **0 aims land shorter than the ordinary arc** (largest gap 0.01 m, the recorded position vs the head,
  which the committed check allows).
- The first delta review's six rows: 0.6 m / Rotunda north → 3.28 m (arc 3.29; was 1.80); 1.0 m / Wing II → 3.24 m (arc
  3.24; was 2.20); 2.5 m / Wing II, 6 m past → archway 3.70 m (arc 3.20). Row 6 (4.0 m / ch02, 4.5 m past) was not
  repeated exactly; its neighbours were: 4 m past (floor 7.67 m, inside the ordinary reach) → ordinary 3.16 m, and 6 m past →
  archway 5.20 m (arc 3.31), the same 5.20 m landing that row had. Rows 1 and 3 (inside 8 m) → the ordinary arc, also covered by
  the committed checks. All as designed.
- The doorway shortcut is taken only from about 2.5 m out, where it lands 0.5–1.9 m farther than the arc. Up close, the
  ordinary arc. Matches the fix reply.
- Pointing at the wall beside the Rotunda's north arch (3.5 m either side), from just past the arch on the Spine side, from
  the Rotunda's middle and from 18 m back: no archway, every time; pointing at the opening from the same spots: the arch.
  **The site code is right.**

### Finding 1 (fixable, minor; test script only; not self-fixed: the reviewer writes none of the candidate)
**Section 11's "aimed at the Rotunda wall beside the north arch: no archway" check no longer runs from beside the arch.** It
has no `standAt` of its own: it aims from wherever the previous check left the visitor. The harness's `cancel()` sends
`selectend`, which completes a valid teleport rather than cancelling it. Before `953589d5` the previous check ended with a
jump through the north arch, so the wall check ran from just inside the Spine, 1–2 m from the wall it names. `953589d5`
inserted two checks before it; the last of these now leaves the visitor 3.24 m inside the Wing II corridor, about 35 m from
that wall, so the check passes for reasons that have nothing to do with "beside the arch". Seen in practice: when a probe left
the visitor inside ch02 instead, the same check returned `room-ch02` (a correct pick of the door in front of them) and
failed.

Suggested fix (the fixing run decides): give the wall check its own `standAt` (e.g. the Spine side just past the north arch,
(0, −27.2), or the Rotunda side) and, if useful, add the matching "pointing at the opening from there is the arch" check.
Optionally rename or document `cancel()` so later checks don't lean on where it leaves the visitor.

## Verdict
**Not passed: 1 finding (fixable, minor, checking script only).** Filed on `review-log`. Back to the build side: a VR run
that is not this session nor any earlier #202 session fixes it on `loop/vr-arch-teleport`; then a run that wrote none of it
does a short delta review (that commit only). Nothing merged.
