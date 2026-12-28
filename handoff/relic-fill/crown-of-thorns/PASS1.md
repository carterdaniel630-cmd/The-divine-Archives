# Crown of Thorns V06: Pass 1 (build loop run 23:00, 2026-12-27)

Build: atlas's `handoff/relic-fill/crown-of-thorns/crown-of-thorns-v2.html` (on `staging/ready-line`), ported to
`docs/vault/crown-of-thorns-viewer.html`. Carter's (8) a: the loop does Pass 1 itself
(`handoff/decisions-2026-12-27-carter-a-a-relic-pass1-loop-301-merge.md`). Sacred object: merge per item, put to Carter.

## 1. Named-detail audit against the real object
| Detail | Model | Real object (V06 and its sources) | Verdict |
|---|---|---|---|
| Paris relic: material | bundled rush stems | "a circlet of rushes … held together by gold thread" | matches |
| Paris relic: thorns | none | "It has no thorns" | matches |
| Paris relic: gold | gold thread bindings at intervals, gold coil | "bound with gold thread" | matches in kind; spacing of the bindings is the modeller's, no photograph checked (holding institution's photographs are not used, V06 rights line) |
| Paris relic: size | ring on a cushion, no scale bar | about 21 cm across | no size claim made; nothing to fix |
| Paris relic: setting | velvet cushion in a glass case | 2024 Dubuisson reliquary | the model does not claim to show the reliquary; the plaque names it in words only |
| Gospel crown | woven circlet of thorny branches | the Gospels say only "wove a crown of thorns"; no shape, no plant | a rendition; the plaque now says the Gospels give no shape (fix 1) |

## 2. Plaque, line by line
Gospel card:
- "wove … Mark 15:17, Matthew 27:29, John 19:2": V06 "The text". **Supported.**
- "the form in the classical renditions (Titian, Guido Reni, Caravaggio, Bosch)": no source in V06. **Fix 1:** replaced by "The Gospels do not describe its shape; this rendition shows it as a circlet on the brow."
- Description of strands, withies, spikes, blood tint: describes the model, no claim about the past. **Kept** ("like rose prickles" reworded as "modelled on a rose's broad-rooted prickles", a modelling statement).
- "A parody of royal insignia, an act of mockery": V06 "mockery: a parody of royal insignia". **Supported.**
- "The leading identification is *Ziziphus spina-christi* … native to the Levant; *Paliurus* … the other candidate": the sources read (Trees and Shrubs Online, Wikipedia) give both as tradition and call neither the leading one; TSO gives *Z. spina-christi*'s range as south of the Sahara east to Pakistan and does not name the Levant. Ranking them settles a question the sources leave open. **Fix 2:** "Tradition names two … which was used, if either, is not known."
- "Both carry paired spines, one straight, one curved": TSO confirms it for *Paliurus*; for *Ziziphus* only "1 or 2 spines at each node, erect and/or hooked" with paired spines shared with *Paliurus*. **Fix 3:** "Both carry paired spines at each node (in *Paliurus*, one straight and one hooked)".
- "Rose 'thorns' are botanically prickles": no source read. **Fix 4:** removed as a claim.

Paris card:
- "a circlet of bundled rushes bound with gold thread, no thorns": V06 "The object". **Supported.**
- "Documented from 1238 (Paris); earlier history by tradition; never dated": word for word V06's `dated` field in `docs/assets/vault-data.js`. **Supported** as matching the entry. Note for the reviewer: 1238 is the purchase from Baldwin II's creditors and Paris receives it in 1239 (V06), so "(Paris)" is loose in the entry itself; not changed here (the rule: a plaque follows its entry; an entry wording change is its own item).
- "Kept at Notre-Dame de Paris, in the reliquary of 2024": V06 December 2024. **Supported.**
- "The idea that this rush ring once held thorny branches is a hypothesis … not radiocarbon-dated; its age before the 13th century is unknown": V06 "That reconstruction is a hypothesis"; "not been radiocarbon-dated"; "age and origin before the thirteenth century are unknown". **Supported.**
- "The two forms are never the same object": a statement of the viewer's two modes. **Kept.**

## 3. The port
- `three.min.js` (old one-file three.js, not on the site) → the site's `docs/assets/vendor/three/three.module.min.js` (r186) through an import map, as `museum.html` does.
- `outputEncoding`/`sRGBEncoding` → `outputColorSpace`/`SRGBColorSpace`.
- Lights re-tuned for r186's physical light units (ambient/directional ×π; candles ×π×2.2 with the old linear falloff). **No reference render of atlas's build exists in the repo**, and the old engine is not available here, so a side-by-side was not possible: the port was checked by eye against the build's stated intent ("candlelight, warm, hushed") in the screenshots in `handoff/previews/relic-crown-of-thorns/`. Say so to Carter.
- Added: back link to the entry, page title and description, canonical, a no-JavaScript line, a fail message if the module never loads. Removed: `maximum-scale=1, user-scalable=no` (blocks zoom for low-vision readers).

## Verdict
Pass 1: **PASS after fixes 1–4**, with two open notes for the reviewer: the binding spacing is unchecked against a photograph, and no side-by-side with atlas's render was possible.

## Review fixes (reviewing run 23:15, 2026-12-27)
- **F1** Paris card, last line: "the Paris relic is what survives" read as if the ring were the surviving Gospel crown, which V06 says
  "cannot be demonstrated object by object". Now: "The two views show two different things: the Gospel crown is what the soldiers wove;
  the Paris relic is what Paris holds today. Tradition holds that the Paris ring belongs to that crown; the link cannot be shown object by object."
- **F2** Source log: the Musselman (ODU) page was opened by the reviewing run; what it says is logged (it doubts *Ziziphus* and proposes
  *Sarcopoterium spinosum*; the plaque's "which was used, if either, is not known" stands with it).
