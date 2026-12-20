# Carter's answers, 2026-12-20 ~17:50 UTC (live reply in the session of build loop run 16:53)

Carter replied to that run's "Needs your decision" batch. His words, verbatim: "1 a / 2a"

1. **Putting #238 live, "a": let the next run retry.** No change to the approval setting. The next build-loop run pushes
   `bdcae69c` to `main` by fast-forward (every LOOP.md "Merging" gate already met and recorded in MERGEABLE; re-check that
   `main` is still `51aefd54` and the head unchanged first). Carter's per-item yes stays `decisions-2026-12-20-carter-yes-4-238-merge-b130-build.md`.
2. **Cemetery Phase 1 (B128), "a": the chat side adds the questionnaire and the spec; the loop builds the questionnaire page
   with no storage yet.** Scope for the loop, once `cemetery-questionnaire-v1.md` and `cemetery-flagship-spec-2026-12-15.md` are
   in `handoff/` (until then B128 waits on them; it is not blocked on anything else):
   - the questionnaire as a working page on the site, all 7 sections, its plain language intact, record-strengthening asked
     first (video, then multi-angle photos, then voice, saying why and that whatever they have is enough to begin);
   - **no storage**: nothing a family enters or chooses is uploaded, sent or kept by the site; the page says so plainly;
     no new Cloudflare storage, binding, Function or account (Carter's alone; a storage plan comes to him separately);
   - consent questions present and worded as the questionnaire gives them; enforcement by construction waits for the storage phase;
   - own branch and PR, independent review, per-item merge yes from Carter (new build); stop for Carter at the end of the phase.
