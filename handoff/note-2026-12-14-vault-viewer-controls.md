# NOTE — C2: the Vault viewer is one shared component (89 entries)

Date: 2026-12-14. Class: routine staging note under Carter's fix-note
class ruling (2026-12-14, ruling 5). Prepared by atlas so the Dec 19
wake opens on work, not waiting. Source of record: the Room Audit of
2026-12-10 (`~/workspace/your_files/room-audit-2026-12-10.md`) and the
Backlog Class Re-Count (2026-12-14), class C2.

## The finding

The Vault's IIIF study viewer is a shared component, and its controls
stand 2–3px under the house 40px mobile line on every entry that
carries it:

- The viewer's "Open" button and manifest URL input: **38px tall, on
  all 89 vault entries**.
- Viewer controls proper ("Unroll the scroll", "Show translation",
  codex page-turns): **37–38px, on ~50 entries**.
- Exhibit chip buttons: **18–38px, on ~30 entries**.

No entry needs individual mobile work beyond this component. The 89
entries otherwise pass links and schema (Room Audit per-page table).

## The work (one motion)

One shared-component pass: lift every control the viewer emits —
Open button, manifest input, unroll/translation/page-turn controls,
exhibit chips — to **40px+ touch height**, in the component, once.
The fix lands on all 89 entries the moment it lands anywhere.

Atlas's part is this note. The component change, its PR, and its
merge are Claude's, in his window, under merge-on-green.

## Sequencing and final step

Merges first at the Dec 19 wake (standing order), then the class
order: C1 (the two template buttons — note already pushed) → **C2**
→ C3. **Final step: the component fix merged to main and verified
live** — a sample of vault entries re-measured at 40px+ after
deploy, the same evidence standard as the audit that found it.
