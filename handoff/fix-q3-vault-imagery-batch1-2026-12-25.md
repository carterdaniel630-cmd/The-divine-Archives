# Fix Q3: Vault imagery batch 1 — eight entries (Dec 25, 2026)

Eight Vault entries that currently show no photograph of their object get one image each, wired in by the pattern below. Source packet (atlas, Dec 25, 2026): every image below was license-verified on its Wikimedia Commons file page in that pass. Commons is the image source only — never a cited text source.

## The embed pattern (mirror the Voynich entry — the one working example)

The Voynich page's viewer runs on a IIIF manifest served live by Yale; nothing is copied onto the site's server. Commons publishes no IIIF manifest for individual files, so mirror the pattern like this:

1. Author **one minimal single-canvas IIIF Presentation manifest per entry** — a small data file hosted with the site (data, not image bytes). The canvas paints the image through the file's Commons **Special:FilePath** reference (given per entry below); Commons serves the image bytes live from upload.wikimedia.org. The image itself is never rehosted.
2. The manifest carries the **license URI in its `rights` field** and the **photographer credit in `requiredStatement`**, so attribution travels with the image as the licenses require.
3. The same credit line also goes in the page's **Sources block** (mirroring Voynich's "Holding institution and images" citation) and as a **caption under the viewer**.
4. If the viewer is ever run in plain-image mode instead of manifest mode, the same Special:FilePath reference is the embed — still live-served from Commons, never copied.

## The eight entries

### 1. V58 — The Lion Man of Hohlenstein-Stadel
- Page: https://www.getconexto.com/vault/lion-man.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Loewenmensch1.jpg?width=1600` (File:Loewenmensch1.jpg — the original mammoth-ivory figure, Museum Ulm, post-2013 restoration)
- License: CC BY-SA 4.0. Credit: **"Dagmar Hollmann / Wikimedia Commons"** + **"CC BY-SA 4.0"**.

### 2. V59 — The Venus of Willendorf
- Page: https://www.getconexto.com/vault/venus-of-willendorf.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Venus_von_Willendorf_01.jpg?width=1600` (File:Venus von Willendorf 01.jpg — the original figurine, Naturhistorisches Museum, Vienna)
- License: multi-license file; use under **CC BY 2.5**. Credit: **"Matthias Kabel"**.

### 3. V60 — Göbekli Tepe's Pillars
- Page: https://www.getconexto.com/vault/gobekli-tepe.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Göbeklitepe_Building_D_5351.jpg?width=1600` (File:Göbeklitepe Building D 5351.jpg — Enclosure D in situ, the pillar ring and central T-pillars)
- License: CC BY-SA 4.0. Credit: **"Dosseman / Wikimedia Commons"** + **"CC BY-SA 4.0"**.

### 4. V34 — The Pyramid Texts of Unas
- Page: https://www.getconexto.com/vault/pyramid-texts-of-unas.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Pyramid_Texts_in_Unas%27_Pyramid_2017.jpg?width=1600` (File:Pyramid Texts in Unas' Pyramid 2017.jpg — the burial-chamber walls covered in the inscribed text columns)
- License: CC BY-SA 2.0. Credit: **"Aidan McRae Thomson"** + **"CC BY-SA 2.0"**.

### 5. V56 — The Phaistos Disc
- Page: https://www.getconexto.com/vault/phaistos-disc.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Phaistos_Disc_%E2%80%94_Side_A.jpg?width=1600` (File:Phaistos Disc — Side A.jpg — Side A of the actual disc, Heraklion Archaeological Museum)
- License: CC0 1.0 (Gleb Simonov). No credit legally required; house courtesy credit recommended.
- **Phaistos note:** a companion Side B file by the same photographer exists on Commons, but only Side A was license-verified in the packet pass — **verify the Side B file page at wire-in** if both faces are wanted.

### 6. V20 — The Papyrus of Ani
- Page: https://www.getconexto.com/vault/papyrus-of-ani.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/BD_Weighing_of_the_Heart.jpg?width=1600` (File:BD Weighing of the Heart.jpg — the Weighing of the Heart vignette, sheet 3, British Museum EA 10470)
- License: Public Domain (PD-Art). No credit required. (This routes around the British Museum database's CC BY-NC-SA terms, which house law bars.)

### 7. V43 — The Merneptah Stele
- Page: https://www.getconexto.com/vault/merneptah-stele.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Kairo_Museum_Merenptah-Stele_01.jpg?width=1600` (File:Kairo Museum Merenptah-Stele 01.jpg — the whole stele, JE 31408, Egyptian Museum, Cairo)
- License: multi-license file; use under **CC BY 3.0**. Credit: **"Olaf Tausch"**.

### 8. V55 — The Oracle Bones of Anyang
- Page: https://www.getconexto.com/vault/oracle-bones-of-anyang.html
- Image: `https://commons.wikimedia.org/wiki/Special:FilePath/Shang_Inscribed_Ox_Scapula_(for_divination).jpg?width=1600` (File:Shang Inscribed Ox Scapula (for divination).jpg — an inscribed ox-scapula oracle bone, Wu Ding period, from Anyang; Heji 6057)
- License: CC0 1.0 (photograph by Gary Lee Todd). No credit legally required; house courtesy credit recommended.

## Excluded from this note — do not wire in

- **V45 — The Nebra Sky Disc:** an image is secured (CC0, Commons), but the entry is **flagged for Carter's rights ruling** — lawyers for the Saxony-Anhalt state archaeology office asserted a German §71 neighbouring right in the disc (claimed to December 31, 2027) and named Commons photographs of it for removal. **Do not wire this entry in until Carter rules.**
- **V90 — The Ark Tablet:** **no lawful image exists** — the tablet is privately owned, no photograph of it is on Commons, and the only published photographs are non-free press/book credits. The entry **stays imageless**.

## Stage-6 rule

After wire-in, the changed pages are **re-crawled and the images verified live on the pages** before this fix is called done (claim = evidence).

## Scope

Build on staging only. Merges wait for Carter's yes, as usual. This note authorizes the wire-in build for the eight entries above and nothing else.
