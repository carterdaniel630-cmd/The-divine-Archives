# Carter, live, 2026-12-05 ~21:15 UTC: "1 yes / 2yes" and "the lighting is too dark throughout the whole website"

Given in VR loop session ..01HFWzTogXQ63cKGkaoEWEry, answering its two questions (`replies/vr/2026-12-05-2120-arch-exit.md`).

1. **PR #201 (golden arch leaves VR): yes.** Carter's per-item merge yes for #201. It still merges only under LOOP.md
   "Merging": independent review PASS 0 by a run that wrote none of it, every GitHub check green incl. Lighthouse on the
   candidate head, local checks; re-sync and delta check if `main` moves first (#197 has his yes too).
2. **The museum's archways in the headset: "yes"**, read under his standing rule of 2026-11-30 ("always do what's
   recommended unless i say otherwise") as the recommended **(b)**: pointing the teleport at a distant archway or door sign
   carries the visitor to just inside it, with the usual dip to dark. Build yes (pilot scope: the Spine's Wing II arch, the
   corridor's ch02 / ch03 doors, the Rotunda arch and their way back); VR, per item: merges on his yes for that PR.

3. **New report, his words:** "the lighting is too dark through out the whole website too. museum, arcade, pilgrimage,
   even the site itself. the screen is too dark or something." Earlier rulings on the same complaint:
   `decisions-2026-10-17-museum-brightness.md`, `supplement-2026-11-01-rotunda-darkness.md` (his Galaxy phone is the
   reference device; never call it fixed from a bright-screen render). Action: measure every part he named at phone size,
   then a brightness pass, his phone confirming before it is called fixed.

## Measured the same evening (live session, `main` `228ac964`, 412×915 phone, headless)
Mean brightness of the screen (0–255) and share of the screen darker than 30:
home 33 (69 %), chapter ch02 21 (93 %), Vault 25 (90 %), Pantheon 23 (92 %), Pilgrimage list 23 (92 %),
Great Pyramid site 27 (91 %), Arcade 25 (92 %), museum Rotunda 22 (80 %), museum hall 71 (46 %), museum Egypt 101 (36 %).
Colour contrast on the page ground `#140d07` (WCAG; 4.5 is the minimum for body-size text): body ink 10.2, gold 7.5,
secondary `--ink-dim` 5.7 (5.3 on panels), captions `--ink-faint` **3.2 (2.9 on panels): below the minimum**.
Reading: the whole site is about 90 % near-black, captions are under the legibility minimum, and the Rotunda is the
darkest 3D space. On a phone at ordinary brightness that reads as "the screen is too dark". Inferred, not yet confirmed
on his phone.

## Plan (recommended; taken under the 2026-11-30 standing rule unless Carter says otherwise)
One brightness pass, build loop, branch `loop/brightness-pass`, per item (a visual change to the whole live site):
1. Site colours (`docs/assets/archive.css`): lift the ground and panels from near-black to a warm dark brown, and raise
   `--ink-dim` and `--ink-faint` so every text colour is at least 4.5:1 on every ground. The cathedral-archive look stays.
2. 3D spaces: lift exposure / ambient light in the museum (Rotunda first, keeping the planetarium sky dark), the Arcade and
   the Pilgrimage sites, by measured amounts; the dimmed scene behind the Pilgrimage and Arcade start cards lightened.
3. Before/after phone screenshots of every page named above in the PR, with the same numbers re-measured; reported
   "fixed" only after Carter looks on his own phone (`supplement-2026-11-01-rotunda-darkness.md`).
The frontend-design skill is not installed in these sessions: say so in the PR, as CLAUDE.md asks.
