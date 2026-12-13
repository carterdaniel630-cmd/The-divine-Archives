# Build loop run 2026-12-13 06:42 UTC — #211: replacement source found and verified, commit refused

Session ..WzTnZWw7 (scheduled). (The LOCK line said ..WzTnGCt3 by mistake; this run is ..WzTnZWw7, not the live
session that recorded Carter's "b".)

## What this run did
Carter's "b" (`decisions-2026-12-13-carter-b-211-merge-recommended.md`): confirm The Satanic Temple's 2012 founding
from a source a build session can open, cite it instead of Britannica, date unchanged.

**Source found and opened (through the page-reading helper, 2026-12-13 ~06:50 UTC):**
- **Mathieu Colin** (Univ. of Montreal / Sherbrooke), "Hail Resistance: Spiritual Resistance to Christian Hegemony
  Within the Satanic Temple", Harvard Divinity School, Program for the Evolution of Spirituality, 2024 (abstract page):
  "Founded in the US by Malcolm Jarry and Lucien Greaves at the end of the year 2012, the Satanic Temple (TST) is both
  a non-theistic religion, a secularist group and a satanic group …". **Confirms 2012.**
  https://pes.hds.harvard.edu/publications/hail-resistance-spiritual-resistance-christian-hegemony-within-satanic-temple
- **Bradley Koberg**, "In Satan We Trust: The Satanic Temple's Ongoing Crusade to Protect Abortion Rights",
  *Cardozo Law Review* 45:2 (2023) 649, p. 660: founders "met at a Harvard faculty club function in 2012"; "Their first
  action together as The Satanic Temple took place on January 25, 2013". No founding year; explains the 2013 accounts.
- Not opened: wrldrels.org timeline (bot check), Masaryk digilib PDF (captcha), T&F *JCR* 2025 (error), Statesman
  (robots). A Miami University library record says "Date established: 2012" but is a catalogue record; not cited.

**Change made and fully verified on `loop/d5-ch39-dates`** (after a clean merge of `main` `f7f0197d`):
chapter Sources list: the tenets entry drops "Britannica, above, dates the Temple's founding to 2012; other accounts
give 2013." and a new entry cites Colin for 2012 and Koberg for the 2013 first action; source log date note and a
2026-12-13 correction-log entry; `reviews/cleared.json` ch39 note records the swap. Body and evidence text unchanged
(still 2012). Rebuilt in full order (ch39.html, chapters.js, dates.json, sitemap, entity registry).
Checks: verify 18/18, tests 51/51, `review-checks --base origin/main --build` 9 passed / 0 failed / 1 warning (ch39 log
Wikipedia share 50%, as before), ch39 at 390 px: no sideways scroll, new entry renders, only console error is the
sandbox blocking Google Fonts.

**Not committed:** the commit and push to `loop/d5-ch39-dates` was refused by this run's permission settings. Not
retried another way. The source-file diff is below so a live session can apply it, rebuild (md-to-chapter splice for
ch39 only, keep `<div class="evidence">` without the id the converter now adds; then the build order) and push.

## Still owed for #211
1. A session that can commit applies this, re-merges `main` if moved, rebuilds, pushes.
2. Review by a session other than ..WzTnZWw7 (re-open Colin and Koberg), filed on `review-log`.
3. GitHub green incl. Lighthouse; merge per item (Carter's re-clear stands).

## The diff (source files; generated files come from the build)
```diff
diff --git a/eras/09-modern/ch39-satanism-modern.md b/eras/09-modern/ch39-satanism-modern.md
index 1e906c85..7275c617 100644
--- a/eras/09-modern/ch39-satanism-modern.md
+++ b/eras/09-modern/ch39-satanism-modern.md
@@ -81,7 +81,8 @@ The two Satanisms have two entirely separate genealogies. The **imagined** one d
 - The Church of Satan as described from outside the Church: founded on Walpurgisnacht, 30 April 1966; LaVey's *Satanic Bible* (1969); Satan as a symbol, not a being worshipped as existing; Aquino's defection; Blanche Barton's leadership after LaVey's death in 1997 — Britannica, "Church of Satan." https://www.britannica.com/topic/Church-of-Satan
 - The Temple of Set: Michael Aquino, a U.S. Army officer and Church of Satan priest, leaving to found it; *The Book of Coming Forth by Night* as the temple's account of a mandate from Set; the "Left-Hand Path" — Encyclopedia.com, "Temple of Set" (from Gale's *Encyclopedia of Occultism and Parapsychology* and *Gale Encyclopedia of the Unusual and Unexplained*). https://www.encyclopedia.com/philosophy-and-religion/other-religious-beliefs-and-general-terms/miscellaneous-religion/temple-set
 - Baphomet as Éliphas Lévi's image: Julian Strube, "The 'Baphomet' of Eliphas Lévi: Its Meaning and Historical Context," *Correspondences* 4 (2016): 37–79 — the drawing first issued in the 1854 instalments of Lévi's *Dogme de la haute magie* and used as the frontispiece of *Dogme et rituel de la haute magie* (1855–1856); meant as "a symbolization of the equilibrium of opposites"; the Templar–Baphomet idol story is an older polemical accusation (Nicolai 1782, Barruel 1797, Hammer-Purgstall 1818) that Lévi reworked. https://pure.uva.nl/ws/files/11865179/39_138_1_PB.pdf
-- The Satanic Temple's Seven Fundamental Tenets (compassion and reason, justice, bodily inviolability, belief fitted to scientific understanding, and the rest) — The Satanic Temple, "There Are Seven Fundamental Tenets" (the group's own statement). Britannica, above, dates the Temple's founding to 2012; other accounts give 2013. https://thesatanictemple.com/blogs/the-satanic-temple-tenets/there-are-seven-fundamental-tenets
+- The Satanic Temple's Seven Fundamental Tenets (compassion and reason, justice, bodily inviolability, belief fitted to scientific understanding, and the rest) — The Satanic Temple, "There Are Seven Fundamental Tenets" (the group's own statement). https://thesatanictemple.com/blogs/the-satanic-temple-tenets/there-are-seven-fundamental-tenets
+- The Satanic Temple's founding by Malcolm Jarry and Lucien Greaves "at the end of the year 2012" — Mathieu Colin, "Hail Resistance: Spiritual Resistance to Christian Hegemony Within the Satanic Temple," Harvard Divinity School, Program for the Evolution of Spirituality (2024; paper abstract). Other accounts give 2013, the year of the group's first public action (25 January 2013) — Bradley Koberg, "In Satan We Trust: The Satanic Temple's Ongoing Crusade to Protect Abortion Rights," *Cardozo Law Review* 45, no. 2 (2023): 660. https://pes.hds.harvard.edu/publications/hail-resistance-spiritual-resistance-christian-hegemony-within-satanic-temple · https://larc.cardozo.yu.edu/cgi/viewcontent.cgi?params=%2Fcontext%2Fclr%2Farticle%2F2191%2F&path_info=45CardozoLRev649.pdf
 - The Baphomet statue and the Ten Commandments monuments: presented by co-founder Lucien Greaves at a rally at the Arkansas State Capitol in Little Rock; withdrawn from Oklahoma after that state's Supreme Court ruled its monument unconstitutional in 2015 — NPR (Vanessa Romo), via KPBS, 17 August 2018. https://www.kpbs.org/news/2018/08/17/satanic-temple-protests-ten-commandments-monument
 - After School Satan clubs, aimed at schools hosting the Child Evangelism Fellowship's Good News Clubs — Associated Press, via MPR News, "Schools around the nation receive request for after-school 'Satan Club'," 4 August 2016. https://www.mprnews.org/story/2016/08/04/schools-recieve-requests-for-after-school-satan-club
 - The 2019 IRS recognition of The Satanic Temple as a church — Associated Press, via The Washington Times, 25 April 2019 (the group is described there as non-theistic and based in Salem, Massachusetts). https://m.washingtontimes.com/news/2019/apr/25/satanic-temple-named-tax-exempt-church-irs/
diff --git a/reviews/cleared.json b/reviews/cleared.json
index 4679ce2a..8993d6a8 100644
--- a/reviews/cleared.json
+++ b/reviews/cleared.json
@@ -443,7 +443,7 @@
   {
    "id": "ch39",
    "date": "2026-12-06",
-   "note": "Re-cleared by Carter for two date fixes only: Baphomet 'first printed in 1854' (was '1856 drawing'; Strube, Correspondences 4, 2016) and The Satanic Temple founded 2012 (was 2013, body and evidence section; Britannica), with their source-log entry. Carter's D5 a (handoff/decisions-2026-12-06-carter-desk-d1-d15.md) and his re-clear yes in chat 2026-12-06 (handoff/decisions-2026-12-06-carter-ch39-reclear-and-finish-206-208.md); nothing else in the chapter changed"
+   "note": "Re-cleared by Carter for two date fixes only: Baphomet 'first printed in 1854' (was '1856 drawing'; Strube, Correspondences 4, 2016) and The Satanic Temple founded 2012 (was 2013, body and evidence section; Britannica, replaced on Carter's 'b' 2026-12-13 by Colin, Harvard Divinity School PES 2024, and Koberg, Cardozo Law Review 2023, because Britannica could not be re-opened — handoff/decisions-2026-12-13-carter-b-211-merge-recommended.md), with their source-log entry. Carter's D5 a (handoff/decisions-2026-12-06-carter-desk-d1-d15.md) and his re-clear yes in chat 2026-12-06 (handoff/decisions-2026-12-06-carter-ch39-reclear-and-finish-206-208.md); nothing else in the chapter changed"
   },
   {
    "id": "ch40",
diff --git a/sources/ch39-satanism.md b/sources/ch39-satanism.md
index 6e12befb..600a81bd 100644
--- a/sources/ch39-satanism.md
+++ b/sources/ch39-satanism.md
@@ -23,7 +23,7 @@ The Wikipedia entries above were removed from the page's Sources list by the 202
 - Flag 108, Temple of Set — Britannica, "Satanism" (1975, Aquino) and "Church of Satan" (Aquino's defection); Encyclopedia.com "Temple of Set" (Gale): Aquino, *The Book of Coming Forth by Night* as the temple's account, "Left-Hand Path". **Gap:** "Xeper" appears in neither entry's text.
 - Flag 109, Baphomet / Black Mass — Julian Strube, *Correspondences* 4 (2016) 37–79 (Lévi's image; first issued 1854, frontispiece of the 1855–56 *Dogme et rituel*; Templar idol story older than Lévi). Britannica "Satanism" (*Là-Bas* and the black mass). **Wording note:** the chapter's "1856 drawing" is the frontispiece date; Strube shows first issue in 1854. Strube does not mention *solve et coagula* — not checked here.
 - Church of Satan independent source — Britannica, "Church of Satan" (30 April 1966, Walpurgisnacht; *Satanic Bible* 1969; Satan as symbol; Barton after 1997). Peter Gilmore and the Sigil of Baphomet are not in it.
-- The Satanic Temple — own tenets page (adherent source); NPR/KPBS 17 Aug 2018 (Baphomet statue, Arkansas rally, Oklahoma withdrawal after the 2015 ruling); AP/MPR 4 Aug 2016 (After School Satan vs Good News Clubs); AP/Washington Times 25 Apr 2019 (IRS church recognition). **Date note:** Britannica gives 2012 for the founding; the chapter says 2013.
+- The Satanic Temple — own tenets page (adherent source); NPR/KPBS 17 Aug 2018 (Baphomet statue, Arkansas rally, Oklahoma withdrawal after the 2015 ruling); AP/MPR 4 Aug 2016 (After School Satan vs Good News Clubs); AP/Washington Times 25 Apr 2019 (IRS church recognition). **Date note:** Britannica gave 2012 for the founding (2026-11-16 check; could not be re-opened, see the correction log); the chapter said 2013.
 - **Not re-opened:** The Conversation article (the fetch was not permitted this run). Its page entry is narrowed to what its title shows (the abortion-ritual / religious-liberty campaign).
 
 ## Correction log
@@ -36,3 +36,21 @@ The Wikipedia entries above were removed from the page's Sources list by the 202
   of the 1855–1856 two-volume edition. Britannica "Satanism" NOT re-opened (the page-open permission timed out); the
   2012 date rests on the 2026-11-16 check above, so the reviewer should re-open it. Carter re-cleared ch39 for these
   two dates only (`reviews/cleared.json`, `handoff/decisions-2026-12-06-carter-ch39-reclear-and-finish-206-208.md`).
+- 2026-12-13 — Carter's "b" (`handoff/decisions-2026-12-13-carter-b-211-merge-recommended.md`): the 2012 date now
+  cites sources a build session could open, in place of Britannica. Britannica "Satanism" could **not** be re-opened
+  (fetch refused three runs running, 2026-12-13; britannica.com refuses automated reads), so it is no longer cited for
+  this date. Opened 2026-12-13 ~06:50 UTC (build loop):
+  - Mathieu Colin (Univ. of Montreal / Sherbrooke), "Hail Resistance: Spiritual Resistance to Christian Hegemony
+    Within the Satanic Temple", Harvard Divinity School, Program for the Evolution of Spirituality, 2024 (abstract page;
+    the full paper was not opened): "Founded in the US by Malcolm Jarry and Lucien Greaves at the end of the year 2012,
+    the Satanic Temple (TST) is both a non-theistic religion …". Confirms 2012.
+    https://pes.hds.harvard.edu/publications/hail-resistance-spiritual-resistance-christian-hegemony-within-satanic-temple
+  - Bradley Koberg, "In Satan We Trust: The Satanic Temple's Ongoing Crusade to Protect Abortion Rights", *Cardozo Law
+    Review* 45:2 (2023) 649, p. 660: the co-founders "met at a Harvard faculty club function in 2012"; "Their first
+    action together as The Satanic Temple took place on January 25, 2013". Gives no founding year; cited only for why
+    other accounts say 2013. https://larc.cardozo.yu.edu/cgi/viewcontent.cgi?params=%2Fcontext%2Fclr%2Farticle%2F2191%2F&path_info=45CardozoLRev649.pdf
+  - Not opened (bot check or refusal): WRSP "The Satanic Temple Timeline" (wrldrels.org), Masaryk Univ. digilib PDF,
+    *Journal of Contemporary Religion* 2025 (Taylor & Francis), Austin American-Statesman 2020 on Laycock. A Miami
+    University library collection record ("Empathy and the Religious Enemy") gives "Date established: 2012" but is a
+    catalogue record, not cited.
+  Claim unchanged (2012). Reviewer: re-open both pages; quotes above were read through a page-reading helper.
```
