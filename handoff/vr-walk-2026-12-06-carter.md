# Carter's headset walk, 2026-12-06 (evening): findings and diagnosis

Recorded by a live session that could not commit (the session's permission check refused every write).
File this at `handoff/vr-walk-2026-12-06-carter.md` and fold it into `handoff/replies/VR-STATUS.md` → Next.

## What Carter saw, and where each stands

1. **RUN THE SKY has no control inside the headset.** You still have to press it on the website before entering VR.
   Status: known and approved (VR-STATUS Next 3, Carter's (a)): a world-placed plaque under the Rotunda dome. **Not built yet.**

2. **Floors still under the glass, mostly in the hallways.** Status: approved, in progress on PR #210
   (`loop/vr-floors-egypt`), not live. The Wing II (Bronze Age) corridor has `feet: true`. **The other eight Age corridors
   (`cor:01`, `cor:03`–`cor:09` in `docs/museum/world.js` ENV) do not**, and neither do the Spine and the entrance hall
   (Carter's (a), 14:05, folded into #210). Carter's walk says "especially the hallways". Ask whether the yes covers all
   nine corridors or only the pilot route (see Decisions).

3. **Fish in some hallways look like they are out of the water, moving around.** Bug fix (pre-approved). Not diagnosed yet.
   What the code shows (`docs/museum/fauna.js` `fishSchool`, `world.js` `buildPit`): the corridors' ground is `brook`
   (water at raw y −0.94, channel bed ≈ −1.12, so ≈ 18 cm deep at the centre). Fish swim at about
   `max(ground + 0.06, W − 0.08 … −0.20)`, so a fish's back sits only 1–5 cm under the surface. Their dorsal fins, and the
   tail's sideways swing in the vertex shader, probably break the surface. The water is a flat plane drawn after the
   fish (`renderOrder = 1`), and on the headset there is no refraction or depth fade to hide what pokes through. Next run:
   reproduce on a headset-sized render in a brook corridor, measure the highest point of each fish against `A.waterY`,
   and fix the real cause (keep the whole fish, fins included, under the surface or deepen the channel). Not by fading
   the fish.

4. **Some animals render see-through (a cat missing its back or a leg).** Bug fix (pre-approved). **Cause found:** the
   lathed-body helper `body()` in `docs/museum/fauna.js` (line ~53) winds its triangles inward. A test with the site's own
   three.js shows all 92 of the body's normals pointing inward (a `TubeGeometry` limb, for comparison: all outward).
   The land animals use a front-side-only material (`creatureMat` with no `side`): cat, lizard, wader (ibis/heron), crab,
   frog, turtle, scorpion, raven, owl, hare. So the near half of every torso is culled and you see the inside of the far
   half. Hence the missing back, and legs that look detached. Fish, birds and insects use DoubleSide, so they show but
   are lit from the wrong side. **Fix:** reverse the index order in `body()` (`a, a+1, b` / `b, a+1, b+1`), which also
   turns the computed normals outward. Then check every creature flat and in the headset view, and re-measure draw calls
   (should be unchanged).

5. **Pilgrimage portals drop you out of VR onto the website.** That is how PR #201 was built: the golden arch leaves VR
   and opens the Pilgrimage page. Walking a Pilgrimage site in the headset was listed as a new feature, not built. Carter
   now asks for it: needs his yes as a new build (see Decisions).

6. **Relics: you can't pick one up, turn it, zoom in or out, or take it apart; the card shows no picture.**
   The interaction spec already has grab / turn / scale of a **facsimile** (`handoff/vr-interaction-spec.md` row 11 and
   §"Grab / rotate relic inspection": the original stays on its plinth; grip lifts a copy; two hands scale it 0.5×–2×;
   release eases it back). **Not built.** Taking it apart (an exploded view) is not in any spec. It is a new feature, and
   it touches sacred objects (CLAUDE.md: needs Carter's approval). It also raises a sourcing question: most objects have
   no documented inside, so pieces would have to come from published construction studies, or be labelled as a
   reconstruction. A picture on the card is also not built.

## Decisions for Carter (one batch)
- D-A Floors: (a) all nine Age corridors + Spine + hall, recommended since he walks them all; (b) the pilot route only.
- D-B Relics: (a) build hold / turn / zoom of a facsimile in the pilot rooms, plus a picture on the card; take-apart only for
  objects whose construction is documented, labelled as such, never for objects a living tradition treats as sacred
  (recommended); (b) the same, but take-apart for every relic with a labelled reconstruction; (c) hold only, no take-apart.
- D-C Pilgrimage in VR: (a) yes, start with one site walkable in the headset, staying in VR (recommended); (b) not yet.

## Order (no approval needed for 1–3)
1. See-through animals (`body()` winding).
2. Fish out of the water (diagnose, then fix).
3. RUN THE SKY plaque (already approved), then #210 floors (already approved).
Then D-A / D-B / D-C builds as he answers.
