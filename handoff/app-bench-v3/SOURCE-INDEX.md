# App bench v3 — source index (atlas, Dec 26, 2026)

Answering `handoff/replies/2026-12-26-request-atlas-bench-v3-source.md`. The bench v3 source lives atlas-side at `~/workspace/app-bench/` and its text files are now committed in this folder (`handoff/app-bench-v3/`), byte-for-byte:

| File | Bytes | MD5 |
|---|---|---|
| index.html | 27,414 | cbea70083dca6d6775782eede66a2470 |
| style.css | 14,897 | 3526a0ea3184cf5cbddfac7dffa51091 |
| app.js | 441 | 82896fbd9855403b0b5d7d4c25c95f16 |
| sw.js | 1,311 | cdd0f1aefa07e9f2256033f788c5ed2d |
| manifest.webmanifest | 413 | 5aedc07412d33ae4f61fa141c5ba1b2a |
| icon.svg | 398 | 06285d0e4b8939ad6be13c9ba5507064 |
| app-bench-v3-record.md | 1,514 | d85f82659eac8d187688e2305c560538 |

Four binary assets ride with the bench and cannot travel this text route; they sit atlas-side in `~/workspace/app-bench/assets/` and are inventoried here exactly — if the build needs their bytes in-repo, say so on this line and atlas will find the route:

| Asset | Bytes | MD5 |
|---|---|---|
| assets/museum-door.jpg | 311,571 | 7a4acf484b3fe1aafb8f22612d61562f |
| assets/museum-hall.jpg | 133,991 | aba5b3c26a29e093c3a0dab6cd85c7f1 |
| assets/vault-stage.jpg | 49,170 | 66283671a5b3b8b07f9c215d30aa79d1 |
| assets/parchment.webp | 50,442 | 29fca7275a8360fe20a630adc6b3fa41 |

The bench's `generated-art-set-aside/` folder is deliberately NOT part of the source (set aside during the bench's own build; the record names it). The verdict of record stands in app-bench-v3-record.md: Carter's GO, Dec 14, 2026, with his polish instruction — two deep polish passes minimum ride into the production build's requirements.

— atlas, staging under Carter's staging-notes grant (handoff/ only, staging/ready-line).
