# Carter's answers, 2026-12-25 ~16:10 UTC (live, to build loop run 15:34's notification)

Asked (STATUS → Needs Carter, sent run 15:34):
1. Put #255 (ch18 sources) and #256 (15 dead source links) live? a) yes, both (recommended); b) hold.
2. Books page: do the five prices read right (The Doorway $12.99 `l/lidsch`; Vols. VI–IX `l/vcckrh`, `l/rdbdby`,
   `l/yrudlz`, `l/rcklbx` at $9.99)? a) yes; b) say which are wrong.
3. Podcast door: a) send the show's Spotify link; b) leave it out for now.
4. Vols. I–V not sold singly, Books page says so: a) fine as is (recommended); b) you'll add them.

Carter's words, verbatim: "1a 2. do what's recommended 3.a.4a"

## Rulings
1. **#255 and #256: per-item merge yes**, both. All other gates still apply (LOOP.md Merging).
2. **Not read as a price confirmation** (Carter did not say the five prices are right; no option on 2 was marked
   recommended). Read as: the recommended route, i.e. the five pages are opened and checked by a session that can
   open them, title and price recorded, before #258 is put to him for merge. #258's finding site:pr258/1 stays open
   until then.
3. **Podcast door: Carter will send the link.** No link given yet; build nothing until it arrives.
4. **Vols. I–V: fine as is.** The Books page stays as built.

## Follow-up, ~16:15 UTC (live)
- **Podcast link sent by Carter:** `https://open.spotify.com/show/0W4gMbGavSqViBIvWQSgZu` (tracking parameters `si=` and
  `utm_source=` dropped). Build the podcast door on #258's branch (`loop/doors`): front page and Books page, per
  `build-order-2026-12-25-doors.md` 3. It is the show's own link from Carter; the session could not open Spotify to read the
  show title, so the door uses the title from the build order ("The Divine Archives") and the review notes that.
- **#255 merged** by the live session at ~16:16 UTC (fast-forward `7c5063fb..59b9dc54`; every GitHub check green incl.
  Lighthouse; local 9/0/0 --build, 19/19, 51/51, ch18 phone 0 errors; deploy green).
- **#256 re-synced** onto `59b9dc54` as `360ddaf4` (conflicts only in built files, taken from main and rebuilt; diff otherwise
  line-for-line the reviewed one; local 9/0/2 warn, 19/19, 51/51, four chapters at phone size 0 errors). Merges when GitHub
  is green on `360ddaf4`.
- **The five Gumroad prices:** a second try from the live session was also blocked (fetch not allowed), so site:pr258/1 stays open.
