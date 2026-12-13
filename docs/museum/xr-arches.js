// Teleporting at an archway in the VR headset (Carter's (b), 2026-12-05, decisions-2026-12-05-carter-vr-201-archways-and-
// darkness.md 2; the interaction spec's "teleport-target the archway", vr-interaction-spec.md §1 row 8 and §4.4).
//
// The museum is one building, so its archways are plain doorways: walking or teleporting through them already works. This
// adds the shortcut: while the teleport is aimed, if the controller's straight pointing ray meets an archway's opening, or
// the door sign over it, the landing marker jumps to just inside that archway, on the far side from the visitor; releasing
// carries them there with the usual dip to dark. Pointing at the floor within the ordinary teleport's 8 m is the ordinary
// teleport, unchanged, even when the ray crosses a near archway's opening on its way down to a spot past it (xr-move.js
// decides that before asking here; the review of PR #202, Finding 1). Pilot scope only (VR-LOOP.md): the arches the visitor passes between the
// entrance passage, the Rotunda, the Spine, the Wing II corridor and the ch02 / ch03 rooms, each usable both ways.
//
// Plain JS, no imports. Checked in a stand-in headset by tools/xr-entry-check.js, section 11.

export const ARCH = {
  REACH: 48,     // m: the farthest archway the ray picks (the Rotunda's north arch to the Wing II door is about 35 m)
  IN: 1.2,       // m past the opening's plane: "just inside", clear of the door jambs
  NEAR: 0.3,     // m before the plane, on the visitor's side: where the walk-through to the landing is checked from
  BACK: 0.05     // m: the point where the ray meets the opening is pulled back this far before the "no wall between" test
};

export function createArches() {
  const list = [];
  // an archway: its opening's two ends in plan (a, b), and the top of what counts as "the archway" (the door sign included)
  function add(id, name, ax, az, bx, bz, top) {
    const sx = bx - ax, sz = bz - az, L = Math.hypot(sx, sz);
    list.push({ id, name, ax, az, bx, bz, top, L, nx: -sz / L, nz: sx / L, mx: (ax + bx) / 2, mz: (az + bz) / 2 });
  }
  // the nearest archway a straight ray from o along d (a unit vector) passes through, within reach; null if none.
  // side: which side of the archway the ray starts on (+1 or -1, along the archway's normal)
  function hit(o, d, reach) {
    const R = reach == null ? ARCH.REACH : reach;
    let best = null;
    for (const a of list) {
      const den = d.x * a.nx + d.z * a.nz;
      if (Math.abs(den) < 1e-6) continue;                       // running along the wall, not through it
      const side = Math.sign((o.x - a.ax) * a.nx + (o.z - a.az) * a.nz) || 1;
      const t = ((a.ax - o.x) * a.nx + (a.az - o.z) * a.nz) / den;
      if (!(t > 0 && t <= R)) continue;
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      const u = ((x - a.ax) * (a.bx - a.ax) + (z - a.az) * (a.bz - a.az)) / (a.L * a.L);
      if (u < 0 || u > 1 || y < 0 || y > a.top) continue;        // beside it, under the floor or over its sign
      if (!best || t < best.t) best = { arch: a, t, x, y, z, side };
    }
    return best;
  }
  // for a hit: where the visitor lands (just inside, on the far side), the point the ray is checked to (pulled back to the
  // near side) and the point the landing is checked from (just before the opening's middle)
  function places(h) {
    const a = h.arch, s = h.side;
    return {
      to: { x: a.mx - s * a.nx * ARCH.IN, z: a.mz - s * a.nz * ARCH.IN },
      seen: { x: h.x + s * a.nx * ARCH.BACK, z: h.z + s * a.nz * ARCH.BACK },
      from: { x: a.mx + s * a.nx * ARCH.NEAR, z: a.mz + s * a.nz * ARCH.NEAR }
    };
  }
  return { add, hit, places, list: () => list.map((a) => ({ id: a.id, name: a.name, ax: a.ax, az: a.az, bx: a.bx, bz: a.bz, top: a.top })) };
}
