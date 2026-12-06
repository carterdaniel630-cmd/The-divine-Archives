# Independent review — PR #204 Newgrange size range, PR #205 Chichén Itzá "The pyramid inside" (2026-12-06 ~02:00 UTC)

- **Candidates:** `loop/newgrange-size-range` `407e83c3` (parent `main` `69c1506b`) and `loop/chichen-inner-pyramid` `a3646c84`
  (stacked on #204). The stack fast-forwards from `main`.
- **Reviewer:** build loop scheduled run ..01HFWzTkfY2mBqCvbECo7t1J. Wrote none of either (builder ..01HFWzToZsnnCCyExJRn8XmU).
- **Verdict: #204 PASS, 0 open findings. #205 PASS, 0 open findings.**
- Carter's per-item yes: `decisions-2026-12-05-carter-merge-four-newgrange-chichen.md` 2 (Newgrange (a)) and 3 (Chichén Itzá (a)).

## §3 automatic checks (on `a3646c84`, which contains #204)
- Full build order (stamp-dates → build-og → vault → chapters → pages → museum → framework → entity-registry → sky): no failures,
  **no diff** afterwards (committed output is current).
- Every `tools/verify-*.js`: all pass. `node --test framework/test/*.test.js`: 51 pass, 0 fail.
- `review-checks.js --base origin/main --build`: **9 passed, 0 failed, 0 warnings** (Wikipedia share: Chichén Itzá log 14%, 4/29;
  Newgrange log 7%, 1/15).
- GitHub: `407e83c3` and `a3646c84` each **all completed success** — originality, Lighthouse, runtime ×2, test, verify ×2, checks,
  links (guard skipped, as on every non-review-test PR).
- Headless 390×844: `pilgrimage/newgrange.html` and `pilgrimage/chichen-itza.html` load, 0 page errors, no sideways scroll
  (scrollWidth 390); new text present, "76 to 85" gone, no "Wikipedia" on the Chichén Itzá page. The only failed request is
  Google Fonts, blocked by this sandbox's network.

## §4 checklist

### #204 (site:newgrange-size-range)
1. **Accuracy.** "about 80 metres across (published figures run from about 76 to 80 metres)": WorldHistory.org, opened this run
   (https://www.worldhistory.org/Newgrange/): "The Newgrange monument is 249 feet (76 metres) across and 39 feet (12 metres) high,
   covering an acre of ground (4500 square metres)" — supports 76 m, 12 m and 4,500 m². The ~80 m figure (World Heritage Ireland)
   is unchanged from `main` and already logged as opened; this run's fetch of that page was refused by the fetch tool's permission
   step (said here, not a finding: nothing about it changed). The 85 m figure is gone from the card, the static page and the
   `dims.js` comment, exactly as Carter's (a) asked. Source log updated to match and records the change — pass.
2–4. n/a beyond the range (no lens or evidence-tier text changed); nothing contested resolved — pass.
5. Tone — pass. 6. Sensitivity — nothing sensitive. 7. 3D — text-only; page renders, 0 errors.

### #205 (site:chichen-inner-pyramid)
1. **Accuracy.** Re-read as the builder asked: the ScienceDirect page for Tejero-Andrade et al. 2018
   (https://www.sciencedirect.com/science/article/abs/pii/S0305440317301863) — **abstract and Introduction read; rest paywalled.**
   (The DOI and a library catalogue record were refused/blocked.) Every point on the card is supported there:
   - outer pyramid "probably built between the years 900 and 1000/1100 CE" — supports;
   - "An earlier constructive phase, probably built between 800 and 900 CE" — supports;
   - abstract: "The results showed the existence of two older pyramids within the main Mayan building" — supports "a still older
     phase within";
   - excavations "between the years of 1931 and 1936", "an almost intact temple was discovered", "two valuable sculptures were
     found: a chac mool and a red jaguar throne", "By 1936, the first and main chambers … were cleaned" — supports;
   - "a large cavity partially filled with water beneath the pyramid of El Castillo (Chávez et al., 2015)" — supports.
   The "Changed December 2026" note says plainly what was dropped and why — honest, and what Carter's (a) asked for.
   The barred-source credit `REF.cas` is gone from `site.js`; `REF.jas` replaces it. Pass.
   Side note: a 2016 news item (archaeology.org/?p=5668) on a different 2016 study gives "between A.D. 500 and 800" for the
   innermost structure. It is a different source on a different structure and the card cites only the 2018 paper, so it is not a
   finding; logged here for the B020 register.
2. Lens — n/a. 3. Evidence tiers — "probably" kept from the paper; no proof language — pass. 4. Contested dating is shown as a
   change, not silently resolved — pass. 5. Tone — pass. 6. Sensitivity — Chichén Itzá is not a restricted site; no new image or
   model; nothing sensitive. 7. 3D — text-only; page renders, 0 errors.

## Left for the B020 register (pre-existing, not findings)
- Chichén Itzá `dims.js` comments for 55.3 m base, 24 m, temple 6 m, azimuth note, sacbe and cenote still name the barred source.
