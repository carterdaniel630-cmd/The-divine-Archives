# Museum Expansion Manifest — recovered to disk 2026-10-12

**Provenance:** Emitted in chat by atlas on 2026-10-12 (Museum Architecture
Engine run). Recovered verbatim from conversation history and saved here so
the blueprint no longer exists only in chat.

**Caveats (read before using):**
- Blueprint manifest only — not tested against the production codebase.
- Placement strategy has been SUPERSEDED by
  `your_files/claude-integration/museum-wing-design.md` (2026-10-12), which
  places the ten exhibits as "living rooms" inside the existing era wings
  rather than as separate expansion wings. Consult the wing design first.
- Target path per the emission: `/assets/museum/expansions.manifest.js`

---

```js
// TARGET FILE: /assets/museum/expansions.manifest.js
// ASSET REGISTRY (8): era2-ur-royal-game, era4-antikythera-mechanism, era2-senet, era6-hnefatafl, era3-oracle-bones-anyang, era4-library-rescue, era6-astrolabe, era8-alchemists-magnum-opus
// CONTRACT: id, classType, artistryConfig, pacingAnimation, loreIntegration, memoryCleanup
// FRAMEWORK: Modular Framework Standard (8 clauses) + Artistry Standard (5 params) bind every entry.
// NOTE: lore marked [attested] vs [reconstructed] per the archive's honest-evidence voice.

const MUSEUM_EXPANSIONS = [
  {
    id: "era2-ur-royal-game",
    classType: "arcade_game",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        lapisInlay:   { roughness: 0.42, metalness: 0.10, normalScale: 0.30, base: "#1c2c6e", veining: "#3d5aa8" },
        shellInlay:   { roughness: 0.25, metalness: 0.05, normalScale: 0.12, base: "#f2ead8", shimmer: "#fff6e0" },
        redLimestone: { roughness: 0.60, metalness: 0.00, normalScale: 0.40, base: "#8e2f21" },
        goldTrim:     { roughness: 0.28, metalness: 1.00, normalScale: 0.15, base: "#c9a227", engraved: true },
        cedarFrame:   { roughness: 0.70, metalness: 0.00, normalScale: 0.55, base: "#5a3a22", grain: true },
        pieces:       { black: { roughness: 0.30, metalness: 0.20, base: "#14100c" }, white: { roughness: 0.30, metalness: 0.20, base: "#e9e2d0" } }
      },
      emissive: { rosetteGlow: "#ffcf6e", rosetteGlowIntensity: 0.9, dicePip: "#ffe9b0" },
      particles: { dustDrift: { count: 220, size: 1.6, opacity: 0.35 } }
    },
    pacingAnimation: {
      entryMs: 1500,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnBoard", "ambientParticlesOn"],
      microInteractions: ["diceTumble:900ms", "pieceGlideSettle", "rosetteGlowPulse:2400ms", "turnBannerFade"],
      idleMotion: "breathingLight:7000ms"
    },
    loreIntegration: {
      title: "The Royal Game of Ur",
      tagline: "Race the oldest board game on earth — 4,500 years old, and still ruthless.",
      history: [
        "[attested] Excavated 1922–1934 by Leonard Woolley from the Royal Cemetery of Ur; the inlaid board survives in the British Museum.",
        "[reconstructed] Exact ancient rules are lost; playable rules follow Irving Finkel's reconstruction from a cuneiform rules tablet — the scholarly consensus, not a certainty."
      ],
      primarySources: ["Woolley, Ur Excavations vol. II", "Finkel, cuneiform rules tablet (British Museum)", "British Museum 1928,1009.378"],
      riddleHooks: ["tutorial:roll", "tutorial:rosette", "tutorial:knockoff", "tutorial:bearoff", "objective:bear-all-seven"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era4-antikythera-mechanism",
    classType: "interactive_relic",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        bronze:    { roughness: 0.38, metalness: 1.00, normalScale: 0.45, base: "#8c6a3f", patina: "#4f6b5a", corrosionBloom: true, wearHighlights: true },
        dialPlate: { roughness: 0.50, metalness: 0.90, normalScale: 0.60, base: "#6e5233", engravedInscriptions: true },
        gearTrain: { roughness: 0.35, metalness: 1.00, normalScale: 0.25, base: "#7a5c34", teeth: "individually-modelled" },
        woodCase:  { roughness: 0.75, metalness: 0.00, normalScale: 0.50, base: "#3d2b1a", waterDamage: true }
      },
      emissive: { dialGlow: "#ffb45e", dialGlowIntensity: 0.55, eclipseMarker: "#7fd4ff" },
      particles: { dustDrift: { count: 160, size: 1.4, opacity: 0.30 } }
    },
    pacingAnimation: {
      entryMs: 1600,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnCrank", "gearTrainWake"],
      microInteractions: ["crankMomentum", "dialGlowBreath:3200ms", "xrayTransition:1200ms", "eclipseDialReveal"],
      idleMotion: "moonPhaseDrift"
    },
    loreIntegration: {
      title: "The Antikythera Mechanism",
      tagline: "Turn the crank. A 2,000-year-old computer predicts the eclipse.",
      history: [
        "[attested] Recovered 1901 from a shipwreck off Antikythera; ~2,050 years old; the most complex geared device known from antiquity.",
        "[attested] Its dials track the Metonic 19-year calendar and the Saros eclipse cycle — established by the Antikythera Mechanism Research Project.",
        "[reconstructed] The device is fragmentary; gear counts and some dial functions are scholarly reconstructions (Freeth et al.)."
      ],
      primarySources: ["Antikythera Mechanism Research Project", "Freeth et al., Nature 2006; 2008", "National Archaeological Museum, Athens"],
      riddleHooks: ["dial:egyptian-calendar", "dial:zodiac-moonphase", "dial:metonic-spiral", "dial:saros-eclipse", "xray:gear-train"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era2-senet",
    classType: "arcade_game",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        ebonyBoard:  { roughness: 0.35, metalness: 0.10, normalScale: 0.40, base: "#17110b", grain: true },
        faienceInlay:{ roughness: 0.20, metalness: 0.05, normalScale: 0.15, base: "#1f6f8b", glaze: true },
        goldLeaf:    { roughness: 0.30, metalness: 1.00, normalScale: 0.12, base: "#c9a227" },
        pieces:      { dark: { roughness: 0.40, metalness: 0.10, base: "#241a10" }, light: { roughness: 0.25, metalness: 0.10, base: "#e6dcc3", material: "faience" } },
        castingSticks: { roughness: 0.55, metalness: 0.00, base: "#8a6a42", paintedEnds: true }
      },
      emissive: { houseOfRebirth: "#9fe8ff", houseOfRebirthIntensity: 1.0, lastSquare: "#ffd97a" },
      particles: { dustDrift: { count: 180, size: 1.5, opacity: 0.30 } }
    },
    pacingAnimation: {
      entryMs: 1500,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnBoard", "ambientParticlesOn"],
      microInteractions: ["stickCastTumble:800ms", "pieceSlide", "houseGlow:rebirth", "afterlifeAscent"],
      idleMotion: "torchFlicker:5000ms"
    },
    loreIntegration: {
      title: "Senet",
      tagline: "The Egyptians played it as a journey through the afterlife. Win, and be reborn.",
      history: [
        "[attested] Played in Egypt from ~3100 BCE; boards found in Tutankhamun's tomb; Spell 17 of the Book of the Dead frames it as the soul's passage.",
        "[reconstructed] Exact rules are lost; the playable rules follow Kendall's reconstruction — widely used, honestly uncertain."
      ],
      primarySources: ["Book of the Dead, Spell 17 vignette", "Tutankhamun tomb boards (Egyptian Museum, Cairo)", "Kendall, Passing Through the Netherworld"],
      riddleHooks: ["tutorial:cast", "tutorial:swap", "house:rebirth-26", "house:waters-27", "objective:pass-beyond-30"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era6-hnefatafl",
    classType: "arcade_game",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        oakBoard:     { roughness: 0.65, metalness: 0.00, normalScale: 0.55, base: "#4a3320", grain: true, snowDust: true },
        bonePieces:   { roughness: 0.35, metalness: 0.05, normalScale: 0.20, base: "#ded2b8", carved: true },
        darkPieces:   { roughness: 0.40, metalness: 0.10, base: "#1d1410", stained: true },
        kingPiece:    { roughness: 0.25, metalness: 0.30, normalScale: 0.15, base: "#c9a227", taller: true },
        throneSquare: { roughness: 0.50, metalness: 0.20, base: "#2c2015", carvedRune: true }
      },
      emissive: { throneGlow: "#ff9a4d", throneGlowIntensity: 0.8, escapeCorner: "#9fe8ff" },
      particles: { snowDrift: { count: 260, size: 2.0, opacity: 0.45 } }
    },
    pacingAnimation: {
      entryMs: 1500,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnThrone", "snowDriftOn"],
      microInteractions: ["pieceMarch", "captureCrumble", "kingEscapeFlare", "shieldWallClash"],
      idleMotion: "blizzardGust:8000ms"
    },
    loreIntegration: {
      title: "Hnefatafl",
      tagline: "The king must escape. The raiders must take him. The board is a battlefield.",
      history: [
        "[attested] The Viking Age strategy game of siege and escape, played across the Norse world; boards carved in wood, bone, and stone survive.",
        "[reconstructed] Original rules are lost; the playable rules descend from Linnaeus's 1732 account of tablut, a Sámi survival — the best window we have, not the original."
      ],
      primarySources: ["Linnaeus, Lachesis Lapponica (1732 tablut account)", "Ballinderry gaming board (Ireland)", "Birka finds (Sweden)"],
      riddleHooks: ["tutorial:king-escape", "tutorial:sandwich-capture", "tutorial:throne", "objective:corner-or-capture"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era3-oracle-bones-anyang",
    classType: "interactive_relic",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        bone:       { roughness: 0.55, metalness: 0.00, normalScale: 0.50, base: "#e8dcc0", pitting: true, ageStain: true },
        scorchMarks:{ roughness: 0.80, metalness: 0.00, base: "#2b1d12", crackGlow: true },
        inscriptions:{ roughness: 0.60, metalness: 0.00, base: "#3a2c1c", carved: true, script: "oracle-bone" },
        bronzeVessel:{ roughness: 0.35, metalness: 1.00, normalScale: 0.40, base: "#6b5a35", patina: "#4f6b5a" },
        emberBed:   { roughness: 0.90, metalness: 0.00, base: "#1a0f08" }
      },
      emissive: { crackGlow: "#ff7a2e", crackGlowIntensity: 1.2, emberPulse: "#ff5a1e" },
      particles: { smokeRise: { count: 140, size: 2.4, opacity: 0.35 }, emberSparks: { count: 60, size: 1.8, opacity: 0.8 } }
    },
    pacingAnimation: {
      entryMs: 1700,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnBone", "emberBedIgnite"],
      microInteractions: ["heatBloom:2000ms", "crackSpread", "crackGlowPulse:1800ms", "smokeCurl"],
      idleMotion: "emberBreath:4000ms"
    },
    loreIntegration: {
      title: "Oracle Bones of Anyang",
      tagline: "Ask the ancestors. Heat the bone. Read the cracks.",
      history: [
        "[attested] Shang dynasty pyromancy, ~1250–1046 BCE, Anyang: questions carved into ox bone and turtle shell, heat applied, cracks read as answers.",
        "[attested] The inscriptions are the earliest known Chinese writing; diviner names and royal queries survive verbatim.",
        "[reconstructed] How a given crack-shape was judged auspicious is interpretive — the exhibit says what scholars infer, not what is certain."
      ],
      primarySources: ["Yinxu oracle bone inscriptions (Academia Sinica corpus)", "Keightley, Sources of Shang History"],
      riddleHooks: ["state:inscribe-question", "state:apply-heat", "state:read-cracks", "state:diviner-verdict"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era4-library-rescue",
    classType: "arcade_game",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        papyrusScroll:{ roughness: 0.65, metalness: 0.00, normalScale: 0.45, base: "#d9c28f", fiber: true, singedEdges: true },
        cedarShelf:  { roughness: 0.70, metalness: 0.00, normalScale: 0.50, base: "#5a3a22", grain: true },
        marbleHall:  { roughness: 0.30, metalness: 0.10, normalScale: 0.35, base: "#cfc4ae", veining: true },
        flame:       { roughness: 1.00, metalness: 0.00, base: "#ff7a1e" },
        waxTablet:   { roughness: 0.50, metalness: 0.00, base: "#7a5230" }
      },
      emissive: { flameGlow: "#ff8a2e", flameGlowIntensity: 1.4, savedScroll: "#ffe9a8", exitArch: "#9fe8ff" },
      particles: { emberStorm: { count: 400, size: 2.2, opacity: 0.7 }, ashFall: { count: 200, size: 1.6, opacity: 0.4 } }
    },
    pacingAnimation: {
      entryMs: 1400,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnShelves", "fireSpread"],
      microInteractions: ["scrollGrab", "scrollToss", "shelfCollapse", "fireLick", "rescueTally"],
      idleMotion: "flameDance"
    },
    loreIntegration: {
      title: "The Library Rescue",
      tagline: "The fire is coming. How much of Alexandria can you carry out?",
      history: [
        "[attested] The Library of Alexandria was the ancient world's great research institution; Strabo describes the Mouseion complex.",
        "[honest] Its end was not one cinematic fire but losses across centuries — Caesar's fire, Aurelian's siege, later decrees. This game is a rescue fantasy, not a documentary."
      ],
      primarySources: ["Strabo, Geography (Mouseion description)", "Canfora, The Vanished Library"],
      riddleHooks: ["level:shelf-row", "level:scriptorium", "level:great-hall", "objective:scrolls-saved", "hazard:fire-spread"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era6-astrolabe",
    classType: "interactive_relic",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        engravedBrass:{ roughness: 0.32, metalness: 1.00, normalScale: 0.55, base: "#a8823f", engravedRete: true, kuficBands: true },
        silverInlay:  { roughness: 0.22, metalness: 1.00, normalScale: 0.15, base: "#c8ccd2" },
        starPointers: { roughness: 0.25, metalness: 1.00, base: "#d8b45a", flameShaped: true },
        materBack:    { roughness: 0.45, metalness: 0.90, normalScale: 0.40, base: "#8a6a35", calendarScale: true },
        nightSky:     { roughness: 1.00, metalness: 0.00, base: "#060a18" }
      },
      emissive: { starGlow: "#cfe4ff", starGlowIntensity: 0.9, alidadeSight: "#ffe9a8" },
      particles: { dustDrift: { count: 120, size: 1.4, opacity: 0.28 } }
    },
    pacingAnimation: {
      entryMs: 1600,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnRete", "starFieldFadeIn"],
      microInteractions: ["reteRotation", "plateSwap", "alidadeSwing", "starPointerTwinkle:2600ms"],
      idleMotion: "celestialDrift"
    },
    loreIntegration: {
      title: "The Astrolabe",
      tagline: "The universe in your palm. Set the date, find your stars.",
      history: [
        "[attested] The planispheric astrolabe descends from Hellenistic astronomy and was perfected in the Islamicate world; surviving instruments carry Arabic, Latin, and Hebrew inscriptions.",
        "[attested] It solved real problems: prayer times, the qibla, star positions, calendar conversion — the smartphone of the medieval world."
      ],
      primarySources: ["Chaucer, Treatise on the Astrolabe", "King, Islamic Astronomical Instruments (surviving corpus)"],
      riddleHooks: ["dial:rete-stars", "dial:plate-horizon", "dial:alidade-sight", "task:find-qibla", "task:tell-time-by-stars"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  },
  {
    id: "era8-alchemists-magnum-opus",
    classType: "puzzle_module",
    artistryConfig: {
      renderer: "vanilla-webgl1",
      lighting: "chiaroscuro",
      materials: {
        alembicGlass: { roughness: 0.10, metalness: 0.00, normalScale: 0.10, base: "#bfd4d8", transmission: true },
        furnaceBrick: { roughness: 0.85, metalness: 0.00, normalScale: 0.60, base: "#4a2c1c", soot: true },
        sulfur:       { roughness: 0.70, metalness: 0.00, base: "#d8b93a", crystalline: true },
        mercury:      { roughness: 0.15, metalness: 1.00, base: "#b9c2cc", liquid: true },
        stageBlack:   { roughness: 0.90, metalness: 0.00, base: "#0d0b09" },
        stageWhite:   { roughness: 0.40, metalness: 0.10, base: "#e8e2d2" },
        stageYellow:  { roughness: 0.35, metalness: 0.40, base: "#d8a93a" },
        stageRed:     { roughness: 0.30, metalness: 0.60, base: "#a83226", glow: true }
      },
      emissive: { furnaceHeart: "#ff6a1e", furnaceHeartIntensity: 1.5, rubedoSeal: "#ff3b2e", albedoMoon: "#dfe8ff" },
      particles: { vaporRise: { count: 180, size: 2.0, opacity: 0.35 }, sparkUp: { count: 80, size: 1.6, opacity: 0.7 } }
    },
    pacingAnimation: {
      entryMs: 1700,
      ease: "cubic-bezier(0.16, 1, 0.3, 1)",
      sequence: ["chiaroscuroReveal", "focalSpotOnAlembic", "furnaceIgnite"],
      microInteractions: ["pourStream", "distillDrip", "stageTransmute:nigredo-albedo-citrinitas-rubedo", "sealIgnite"],
      idleMotion: "flameBreath:4500ms"
    },
    loreIntegration: {
      title: "The Alchemist's Magnum Opus",
      tagline: "Blacken. Whiten. Yellow. Redden. Complete the Great Work.",
      history: [
        "[attested] The four stages — nigredo, albedo, citrinitas, rubedo — structure the alchemical magnum opus from Zosimos of Panopolis through the early modern period.",
        "[honest] Transmutation of base metals was never achieved; the tradition's real yield was laboratory technique and a symbolic psychology of transformation."
      ],
      primarySources: ["Zosimos of Panopolis (fragments)", "Splendor Solis (16th c. manuscript)", "Newman & Principe, Alchemy Tried in the Fire"],
      riddleHooks: ["stage:nigredo-separate", "stage:albedo-purify", "stage:citrinitas-unite", "stage:rubedo-perfect", "riddle:prima-materia"]
    },
    memoryCleanup: {
      targets: ["geometries", "textures", "materials", "listeners", "timers", "audioNodes"],
      dispose: function () {
        ["_geometries", "_textures", "_materials"].forEach(function (k) { (this[k] || []).forEach(function (r) { if (r && r.dispose) r.dispose(); }); }, this);
        (this._listeners || []).forEach(function (l) { l.el.removeEventListener(l.type, l.fn); });
        (this._timers || []).forEach(clearTimeout);
        (this._audioNodes || []).forEach(function (n) { try { n.disconnect(); } catch (e) {} });
        this._geometries = this._textures = this._materials = this._listeners = this._timers = this._audioNodes = null;
        return null;
      }
    }
  }
];

MUSEUM_EXPANSIONS.disposeAll = function () {
  for (var i = 0; i < MUSEUM_EXPANSIONS.length; i++) {
    var m = MUSEUM_EXPANSIONS[i];
    if (m.memoryCleanup && m.memoryCleanup.dispose) { m.memoryCleanup.dispose.call(m); }
  }
  return null;
};

if (typeof module !== "undefined" && module.exports) { module.exports = MUSEUM_EXPANSIONS; }
```
