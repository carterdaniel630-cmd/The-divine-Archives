# VR FREE LOCOMOTION — staging note for the build loop (Carter's requirement, 2026-12-09)

**Source:** Carter's own headset time in the museum VR, 2026-12-09: movement is still controller teleport only. His words: he wants to move freely in that space without having to click to teleport — walk to and from, move around side to side, squat, maybe even jump — inside the museum and each of these virtual spaces.

**The requirement (applies to the museum VR and every virtual space built on the same shell):**
1. **Smooth free locomotion** as the primary movement: thumbstick-driven continuous movement, head-relative direction, walk forward/back and strafe side to side.
2. **Turning:** smooth turn and snap turn both available; snap is the default for comfort.
3. **Squat/crouch:** the player's real physical crouch is tracked (headset height follows the body), AND a control-based crouch for seated players.
4. **Jump:** a small grounded jump (controller button), with simple gravity and landing on the room's floors — no flying, no falling through floors.
5. **Collision:** walls, furniture, and room bounds stop the player; floors at their true heights (joins the existing VR fault ledger's raised-floors item — locomotion must respect the floor work, not bypass it).
6. **Comfort kept, not forced:** teleport remains available as a settings option; an optional movement vignette; speeds conservative by default. Free movement is the default Carter asked for; nobody is locked out of the comfort path.
7. **Flat-screen parity:** the same spaces on a screen keep WASD + mouse movement with the same crouch/jump, so both doors behave alike.

**Verdict:** Carter's headset walk, per the standing rule — a merged PR is not proof. He walks it and rules.

**Queue position:** joins the VR work at Claude's wake (Sat Dec 12, 3:00 PM ET), behind the entrance-hall crash hunt; the VR fault ledger (V1–V14) gains this as a new item, not a closure of any existing one.
