# THE DIVINE ARCHIVES — Project Instructions for Claude Code

## What this project is
A comparative reference work covering every documented spiritual/religious tradition,
organized chronologically by era (not by region). Each chapter covers one culture/tradition
within its era, or one cross-cutting comparative theme (e.g. flood myths, creation cosmogonies).

## Start here (every session)
1. `git fetch origin` and work from `origin/main`. The GitHub default branch is not `main`, so a fresh
   checkout may land on an old branch; never build on it.
2. Read `handoff/CURRENT.md` (state of main, open PRs, what needs Carter), then the rules below.
3. Check the open PRs before starting: if your task touches a file an open PR changes (this file
   included), build on that PR's branch or say why not.
4. Before ending: update `handoff/CURRENT.md` and the status board if main or the PR list changed, and
   end the report with "Needs your decision" or "Nothing needed."

If two rules here seem to conflict, the stricter one wins and you flag the conflict to Carter.

## Operating rules (standing, set by Carter 2026-10-01)

### Roles
- **Carter**: ideas, decisions, approvals. He works only from a phone. Never assign him
  technical steps you can do yourself.
- **Claude (chat)**: turns his ideas into plans and prompts.
- **Claude Code (CC)**: builds, tests, verifies, reports.

### Pre-approved: do these without asking, but report them
- Repo settings, branches, workflows, CI and GitHub Actions setup (via the API or gh) when your
  access allows
- Bug fixes, performance fixes, link fixes, doc updates
- Running builds, verify scripts, Lighthouse and audits
- Opening branches and PRs

### Needs Carter's approval: stop and ask first
- Merging to main, or anything that changes the live site
- Publishing or clearing any chapter, Pantheon figure, Vault object, or other new content
- Deleting anything (files, branches, data)
- Anything involving money, accounts, credentials, DNS, the domain, or Cloudflare
- New features, games, or museum rooms
- Anything touching religious-sensitivity rules (e.g. images of the Báb, sacred objects)

### How work runs
- One branch and one PR per workstream; use the branch Carter names, and flag a conflict with
  another open branch before pushing.
- Multi-phase plans stop for Carter's approval at the end of each phase; don't skip ahead.
- Within an approved task, keep going until it is done or truly blocked; run long builds and
  measurements in the background rather than stopping to wait.
- When Carter explicitly grants more for a task ("run straight through", "deploy it"), that grant
  covers that task only, not later ones.
- Never open any file named `KEY.md` (the auditor's answer key for test batches).
- Don't write model names in files, commits or comments.

### Quality bar (standing, set by Carter 2026-10-10)
Everything is built and maintained to the highest standard. In practice:
- **Nothing merges with a red or unfinished check.** Every CI check is green on the PR's
  current head, including slow ones (Lighthouse), before a merge is proposed or carried out.
  If a check looks flaky, re-run it and wait for the result; never merge on the assumption.
- **Every output goes through the reviewer** (`reviews/REVIEWER.md`, loaded as the `reviewer` project skill;
  the auditor is the `auditor` skill) before it reaches Carter, and its NEEDS CARTER items are resolved or put
  to him.
- **Visual passes use the frontend-design skill** (Carter, 2026-10-11): every visual pass (museum wings,
  Pilgrimage sites, game screens) uses it, and keeps the site's cathedral-archive look consistent. If the
  skill is not installed in the session, say so in the report.
- **Verify, don't assume:** run the full build, `node tools/review-checks.js --build` and every
  `tools/verify-*.js` before pushing; open anything visual (pages, museum, Pilgrimage, games)
  in a headless browser and check for script errors and the performance budget. Prior chat
  claims don't count: if it isn't in a file or commit, report it as NOT FOUND.
- **Sources:** every citation is real and checked; anything that could not be opened is said so in
  the source log; estimates and conjecture are labelled as such on the page, never presented as fact.
- **Own your PRs to the end:** keep them conflict-free and green after other merges, and leave
  docs (handoff, status board, plans) matching main.
- **No shortcuts to look finished:** a smaller, correct piece of work beats a larger, unverified one.
  Fix the real cause; don't mask a problem cosmetically (e.g. slowing an animation or adding
  particles to hide bad motion).

### Reporting
- Write reports for a non-technical reader: say what changed, what it means, and what you need
  from him.
- If something only Carter can do, give phone-only steps, or ask permission to do it yourself.
- End every report with a short "Needs your decision" list, or "Nothing needed."
- Keep it phone-sized: lead with the answer, plain sentences, no jargon (say "the live site", not
  "deploy to Pages"); a decision is one question with short labelled options and your recommendation.
  Anything longer than a screen goes in a file or PR with a one-line pointer to it.
- Say how you know: link the PR, file or source behind a claim, or say it is inferred.
- Show visual work directly in the reply (screenshot, image or preview link); don't make Carter dig
  through GitHub to see it.
- Carter works in large batches (2026-10-11): group decisions and merges into one batch for him
  rather than asking one item at a time. Batching never lowers the quality bar above.

## Knowledge graph (graphify)
A map of the repo's code (build tools, games, museum, framework, Pages Functions) is built from `main` by
`.github/workflows/graphify.yml` and published to the `graph` branch. At session start
`tools/graphify-session.sh` installs the graphify CLI and puts that map in `graphify-out/` (git-ignored).
When the package index is blocked, it installs the CLI from the generated `graph-tools` branch instead
(ready-built packages, published by the same workflow). `graph` and `graph-tools` are generated: never edit,
archive or build on them.
- For code and architecture questions, when `graphify-out/graph.json` exists, first run
  `graphify query "<question>"`; use `graphify path "<A>" "<B>"` for how two things connect and
  `graphify explain "<name>"` for one thing. Read `graphify-out/GRAPH_REPORT.md` only for a broad overview.
- If the session line says the CLI is missing, read `graphify-out/GRAPH_REPORT.md` and search as usual.
- After changing code, `graphify update .` refreshes your local copy (no AI, no cost); then
  `touch graphify-out/.local` so a restart keeps it. The published map refreshes itself on every merge to main.
- The map is code only. Chapters, Vault entries and other prose are not in it; never run `/graphify` over
  them (it sends files to a model and uses the plan's allowance) without Carter's go-ahead.
- `.graphifyignore` keeps `KEY.md` answer keys, generated output and media out of the map.
- It is a navigation aid, not a source: a claim about the code still needs the file or commit behind it.

## File structure
```
/eras/
  01-prehistory/
  02-bronze-age/           <- Mesopotamia, Egypt, Indus Valley, early Vedic
  03-early-iron-age/       <- pre-exilic Israel, early Greece, Zoroaster, early China
  04-axial-age/             <- classical Greece, Second Temple Judaism, Buddhism, Confucius/Daoism, Rome, Celtic/Germanic
  05-late-antiquity/        <- early Christianity, Gnosticism, Roman mystery cults, Rabbinic Judaism, Mahayana
  06-early-medieval/        <- Islam, patristic Christianity, Norse paganism, Tantra, Shinto
  07-high-medieval/         <- Kabbalah, Sufism, scholasticism, Aztec/Maya/Inca, Bhakti
  08-early-modern/          <- Reformation, witch trials, colonial-era African religion, Sikhism
  09-modern/                <- NRMs, Spiritualism, Wicca/modern Paganism, Theosophy, diaspora syntheses
/themes/                    <- comparative-theme chapters (cross-era), incl. the ch01-the-flood.md template
/outline/
  master-outline.md         <- full framework + chapter status board (the live framework)
/handoff/CURRENT.md         <- current state of main, open PRs, decisions pending; read first, update last
/sources/
  (per-chapter citation logs; also per-Vault-entry logs and pantheon.md)
/vault/                     <- Vault entries (V01…), one markdown file per sacred object or text
/content/chapters.js        <- chapter bodies as HTML, built from the markdown (read by tools, not deployed)
/docs/                      <- the website, deployed as-is (see "Build & deploy" below)
/functions/                 <- Cloudflare Pages Functions (api/subscribe for the home-page form; api/visits for the footer's visitor counter, D1 binding VISITS_DB)
/tools/                     <- build-*.js (prerender), md-to-chapter.js, verify-*.js (game facts vs chapter text)
/art-source/                <- source artwork kept out of the deployed site
/museum/                    <- Virtual Museum governance, plan and phase reports (the museum is docs/museum.html + docs/museum/)
/plans/                     <- plans awaiting approval or in build (pilgrimage-sites.md, reviewer-agent.md)
/reviews/                   <- reviewer + auditor: REVIEWER.md, AUDITOR.md, scorecard.md, status.json (auto-pass on/off),
                               cleared.json (Carter's clearance log); batch reports live on the review-log branch
```

## Build & deploy (repo mechanics)
- Production deploys from `main` only: `.github/workflows/deploy.yml` runs `wrangler pages deploy docs`
  to Cloudflare Pages on every push. Work on a feature branch and merge by fast-forward when approved.
- Pages are prerendered and the output is committed. After a content change run, in order:
  `node tools/stamp-dates.js` (dates in `content/dates.json`), `node tools/build-og.js` (share images in
  `docs/assets/og/`; renders only changed cards, needs Playwright),
  `node tools/build-vault.js`, `node tools/build-chapters.js`, `node tools/build-pages.js`,
  `node tools/build-museum.js` (the Virtual Museum's manifest, wing files and fallback directory).
  Then `node tools/build-framework.js` (publishes the visitor ledger, the ritual engine and player, and the
  walkthroughs under review into `docs/assets/framework/`; sources in `framework/` and `data/rituals/`) and
  `node tools/build-entity-registry.js` (the entity registry in `framework/registry/`; see
  `plans/framework-sandbox.md`). `node --test framework/test/*.test.js` checks both.
  The museum's planetarium has its own step, `node tools/build-sky.js` (star catalogue in
  `tools/data/d3-celestial/`, lore in `museum/sky-lore.json`, checked by `tools/verify-sky.js`).
  The museum's skies and grounds (`docs/museum/world.js`, table `ENV`), animals (`fauna.js`), sound
  (`sound.js`) and the Vault objects' renditions (`relics.js`, one `CAT` entry per object) are code, with no build step. `english.js` gives each object's writing in English for the inspector's "Read it in English" panel: public-domain translations quoted exactly, literal renderings of short inscriptions, summaries where the translations are in copyright, and a stated reason where there is no text or it is undeciphered. `scans.js` lists published 3D scans of the real objects (Sketchfab model ids, maker, museum or independent); the inspector's "View the real scan" shows them in Sketchfab's own viewer, loaded in the visitor's browser only on request, never copied into the site.
- The museum's visual pass (plans/museum-visual-pass.md): `docs/museum/style.js`, table `STYLE`, says which areas have period floors, flame fittings (only the nearest 3 flames are real lights; the rest glow and their light is painted on) and a symbol wall. The symbol walls' signs live in `tools/data/symbols.json` (with the list of signs held back on sensitivity grounds); `node tools/build-symbols.js` draws them into `docs/museum/symbols/<wall>.webp` (needs Playwright; fonts in `art-source/fonts/`, SIL OFL), and `tools/verify-symbols.js` checks nothing held back gets in. `tools/museum-baseline.js` measures the museum's phone budget.
- Generated game art: the fighter's web art comes from `art-source/fighter/` via `node tools/build-fighter-art.js` (half-size WebP; the manifests keep the original sizes, so bump `PARTS_VER` in `fighter.js` after a change). The Dominion territory grid `docs/assets/games/data/dominion-grid.png` comes from `node tools/build-dominion-grid.js`; re-run it after changing provinces or seas.
- A chapter's body goes into `content/chapters.js` via `node tools/md-to-chapter.js <id> <file.md> --write` (without `--write` it only prints the block; `review-checks.js` fails a changed chapter whose body no longer matches its markdown);
  its listing entry (title, era, `status`, `pending`) lives in `docs/assets/data.js`.
- `verify.yml` re-checks every game's facts against chapter text (`tools/verify-*.js`); keep them passing.
- `review.yml` runs on every PR: `node tools/review-checks.js` (internal links, garbled links, 2 MB file limit,
  sitemap coverage, no public pending-review label, new/changed content must be `pending` unless cleared in `reviews/cleared.json`,
  Wikipedia share warning, and with `--build` that the committed output matches a fresh build), plus a `guard` job
  that fails any PR into main from a `review-test/` branch or carrying the planted-error marker. Keep it passing.
- Besides chapters the site carries the Vault (`docs/vault/`, data in `docs/assets/vault-data.js`), the
  Pantheon (`docs/pantheon.html`, `docs/assets/pantheon-data.js`; its figure grid is prerendered into the page by `build-pages.js`, so rebuild after changing a figure), the Pilgrimage of walkable sites (`docs/pilgrimage/`, list in `docs/assets/pilgrimage-data.js`, pages written by `build-pages.js`, checked by `tools/verify-pilgrimage.js`; every on-site claim follows the evidence standard and every dimension names its survey source in the site's `dims.js`) and 12 mini-games (`docs/assets/games/`),
  all held to the same sourcing standard.

## Sourcing standard (non-negotiable)
- Every specific factual/archaeological claim needs a real, checkable source (web search during drafting, not memory-only)
- Contested claims flagged explicitly as contested — do not resolve scholarly debates by picking a side
- Scholarly or primary sources first; Wikipedia only as a labelled pointer. Flag any chapter where
  Wikipedia is over 20% of its sources
- When upgrading a source, never change what the claim says: if the stronger source disagrees, flag it
  for Carter instead of rewriting
- Keep the believer's lens (with genuine respect, no editorializing) and the skeptical/evidence lens
  (not debunking, not apologetics) both present and of comparable weight
- Separate "well-supported by evidence" / "not supported" / "genuinely open" for any chapter making empirical claims (follow the pattern in ch01-the-flood.md as the template)
- No claim of "proof" for anything that is actually disputed or unfalsifiable
- One comparative theme chapter per era where useful, alongside culture-by-culture chapters

## Per-chapter workflow
1. Research: web search for primary texts, current archaeological consensus, major scholarly disputes
2. Draft in the engaging-but-accurate narrative style of ch01 (open with a concrete scene/artifact, not an abstract thesis statement)
3. Include: textual record, cosmology/deities, law/moral code, ritual & scribal practice, archaeological evidence, cross-disciplinary angle (psych/socio/bio where relevant), connections to adjacent traditions in the same era
4. End with an evidence-honesty section: what's supported, what isn't, what's still debated
5. Save to the correct era folder, log sources used in /sources/

## Pacing
- One chapter (or one clearly bounded piece of work) per branch and PR; this is a quality-over-speed project, not a word-count race
- Bulk work (Carter 2026-12-13): a session may build several such pieces at once, each on its own branch and PR, each verified
  to the quality bar on its own and independently reviewed before it is called ready; the loops' rules are `handoff/LOOP.md`
  "Bulk mode". Merges stay Carter's per-item yes, asked in one batch.
- Never fabricate sources or invent citations to fill gaps in the historical record; flag gaps instead of papering over them
- Publisher, museum and archive sites are often blocked from build sessions: when a source could only be
  confirmed through search results, say so in the source log so the reviewer re-reads it

## Depth Standard (expanded)
"Comprehensive" means: for every tradition covered, pull in every distinct textual source, sect,
regional variant, and ritual practice with a documented record — not just the well-known
headline version. This includes:
- Canonical scripture AND non-canonical/apocryphal/rejected texts (e.g. all forms of biblical
  material — canonical, deuterocanonical, pseudepigraphal, Nag Hammadi/Gnostic texts — not just
  the standard canon)
- Folk and vernacular religion alongside official/institutional religion (what ordinary people
  actually practiced, not just what priesthoods codified)
- Esoteric and initiatory traditions: Hermeticism, Kabbalah (Jewish mystical and Christian/Hermetic
  adaptations), Sufism, Tantra, Gnosticism, Western ceremonial magic (Golden Dawn, Thelema)
- Witchcraft and folk magic: pre-Christian European folk practice, the witch trial era (as
  documented history/persecution, not as validation of trial-era accusations), modern
  Wicca/Neopaganism as a 20th-century new religious movement in its own right
- Satanism: covered as a real, documented set of traditions — historical accusatory/inquisitorial
  "Satanism" (largely fabricated by persecutors, per modern scholarship), and actual modern
  self-identified Satanism (LaVeyan/Church of Satan as an atheistic philosophical system, The
  Satanic Temple as a political/religious-liberty movement) — treated with the same descriptive,
  non-sensationalized rigor as any other tradition, not as shock content

Depth over speed still applies — going deeper on each chapter (more source texts, more sects,
more regional variants) rather than padding language. If a topic has real documented complexity,
represent that complexity rather than summarizing it away.

## IMPORTANT: This is additive, not a restart
Everything already built (master-outline.md, ch01-the-flood.md, this file) stays as the
foundation. Do not regenerate or restructure what already exists — extend it. New chapters
should go deeper than ch01 where the source material supports it, but should follow the same
evidence-honesty format, not a different one.

## Publishing Policy (updated — replaces the old pre-publish review gate)
- Auto-publish is ON for content review: a chapter does not need Carter's line-by-line approval
  before it goes live. It still reaches the live site only through a merge to `main`, which
  needs his go-ahead (Operating rules), after the reviewer has passed it.
- No public review label (Carter, 2026-12-20, `handoff/decisions-2026-12-20-carter-a-x7-merges-labels-cemetery-shop.md`
  item 5): the site shows no "pending review" / "recently added" tag, badge or banner (the 3D museum's own labels
  are removed separately, PR #239). Review state is
  internal: every new or changed chapter, Vault entry or Pilgrimage site keeps `pending: true` in its data
  until Carter clears it (logged in `reviews/cleared.json`); only Carter clears it.
- Carter reviews in batches, not chapter-by-chapter, and sends back correction notes. Revise in
  place when notes come back. The about and methodology pages say this plainly: content is
  published when it meets the standard, and is corrected in place.
- Still applies, not relaxed: real sourcing only, no fabricated citations, contested claims
  flagged not resolved. Auto-publish removes the pre-publish approval step, not the accuracy bar.
- If Carter requests changes to a chapter, revise in place — don't start a parallel new draft.

## Symbology & Sacred Encoding (new — deep dive required per tradition)
Every chapter must include a dedicated section on that tradition's symbolic/encoded systems —
this is not optional decoration, it's core content. Cover, where the tradition has them:
- Sacred/ritual scripts and their symbolic (not just linguistic) function — e.g. hieroglyphs as
  both writing system and magical/ritual object in Egyptian belief, runes as divinatory tools
  alongside their alphabetic use
- Numerology/letter-value systems — e.g. Hebrew gematria, Greek isopsephy, Arabic abjad
  numerals — including well-documented examples of how they were actually used historically,
  not invented examples
- Physical relics and artifacts claimed to carry sacred power or hidden meaning — e.g. the
  Shroud of Turin — covered with the same evidence-honesty standard as everything else
  (documented scientific testing/dating history, the actual state of scholarly consensus,
  competing claims, not asserted as proven either way)
- Claimed hidden/encoded text within scripture (e.g. Bible codes, gematria-based hidden-message
  claims, palindromes and acrostics that are genuinely present in original-language texts) —
  distinguish clearly between (a) real, well-documented literary devices intentionally used by
  ancient authors and (b) later pattern-finding claims (e.g. equidistant letter sequence "Bible
  code" claims from the 1990s) that have been statistically debunked — cover both, but be
  explicit about which is which
- Iconography and visual symbol systems — sacred geometry, divine attributes encoded in art,
  color/material symbolism, architectural symbolism (temple/church/mosque layouts as
  theological statements)

Same rule as everywhere else: document what a tradition believes and what the evidence actually
shows about a claim, and keep those two things clearly distinguishable. A claim being sacred to
believers and a claim being historically/scientifically verified are different statements —
never blur them into one.

## Website & Domain
- Domain: getconexto.com (repurposed for this project; the wellness/dropshipping use of this
  domain is on hold — do not revert or repurpose it again without being told explicitly)
- Purpose: public-facing presentation of all published chapters, including those still in
  Carter's batch review (not labelled; see "Publishing Policy")
- Structure: home/intro → browse by era → browse by tradition → individual chapter pages → about/
  methodology page (sourcing standard, disclaimers on contested claims, how content is reviewed and corrected)
- Every chapter page must visibly carry its sourcing/evidence-honesty section — don't strip it out
  for the public version
- Do not make further domain/DNS/infrastructure changes beyond the current live setup without
  explicit instruction
