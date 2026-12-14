#!/usr/bin/env node
/* Checks that the museum's lathed animal bodies face outward.

   docs/museum/fauna.js builds every torso, head and bill with body(): rings
   of a profile lathed around the z axis. The land animals draw front faces
   only, so a body whose triangles wind inward has its near half culled and
   shows the inside of its far half (Carter's 2026-12-06 headset walk: "a cat
   missing its back or a leg"). This script runs fauna.js's own body() with
   the site's three.js and checks, for every triangle, that its face normal
   and its vertex normals point away from the axis. It also checks that every
   profile written out in fauna.js runs front to back (z increasing), which is
   what body()'s winding assumes.

   No browser needed: node tools/verify-fauna-winding.js */
"use strict";
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.join(__dirname, "..");
const SRC = fs.readFileSync(path.join(ROOT, "docs/museum/fauna.js"), "utf8");
let fail = 0;
const bad = (m) => { fail++; console.error("FAIL: " + m); };

// body()'s own source, cut from fauna.js (from "function body(" to the next top-level "}")
function cutFunction(src, name) {
  const at = src.indexOf("function " + name + "(");
  if (at < 0) return null;
  const end = src.indexOf("\n}\n", at);
  return end < 0 ? null : src.slice(at, end + 2);
}

(async () => {
  const THREE = await import(pathToFileURL(path.join(ROOT, "docs/assets/vendor/three/three.module.min.js")).href);
  const code = cutFunction(SRC, "body");
  if (!code) { bad("body() not found in docs/museum/fauna.js"); process.exit(1); }
  const body = new Function("THREE", "TAU", code + "\nreturn body;")(THREE, Math.PI * 2);

  // profiles of the shapes fauna.js uses: plain, flattened, deepened, raised (dy), with a belly
  const cases = [
    { name: "fish torso", prof: [[-0.5, 0.018], [-0.35, 0.052], [0, 0.112], [0.28, 0.102], [0.47, 0.04], [0.5, 0.0]], o: { seg: 28, w: 0.52, h: 1.2, belly: 0.08 } },
    { name: "cat torso", prof: [[-0.2, 0.03], [-0.1, 0.064], [0.06, 0.068], [0.17, 0.05], [0.2, 0.03]].map(([z, r]) => [z, r, 0.225]), o: { seg: 22, w: 0.82, h: 1.05, belly: 0.1 } },
    { name: "bill", prof: [[0, 0.009], [0.03, 0.006], [0.05, 0.0005]], o: { seg: 8, w: 0.8, h: 1.1 } },
    { name: "insect", prof: [[-0.035, 0.0015], [-0.01, 0.002], [0.004, 0.003], [0.014, 0.001]], o: { seg: 6 } },
  ];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), r = new THREE.Vector3();
  for (const t of cases) {
    const g = body(t.prof, t.o), P = g.attributes.position, N = g.attributes.normal, I = g.index.array;
    // the axis runs along z through each ring's centre (x 0, y dy)
    const dyAt = (z) => { let best = t.prof[0]; for (const p of t.prof) if (Math.abs(p[0] - z) < Math.abs(best[0] - z)) best = p; return best[2] || 0; };
    let tri = 0, inward = 0, nIn = 0, nAll = 0;
    for (let i = 0; i < I.length; i += 3) {
      a.fromBufferAttribute(P, I[i]); b.fromBufferAttribute(P, I[i + 1]); c.fromBufferAttribute(P, I[i + 2]);
      n.subVectors(b, a).cross(r.subVectors(c, a));
      if (n.lengthSq() < 1e-14) continue; // a ring of radius 0 makes slivers with no direction
      const m = a.clone().add(b).add(c).multiplyScalar(1 / 3);
      r.set(m.x, m.y - dyAt(m.z), 0);
      if (r.lengthSq() < 1e-12) continue;
      tri++; if (n.dot(r) < 0) inward++;
    }
    for (let i = 0; i < P.count; i++) {
      r.set(P.getX(i), P.getY(i) - dyAt(P.getZ(i)), 0);
      if (r.lengthSq() < 1e-10) continue;
      nAll++; if (N.getX(i) * r.x + N.getY(i) * r.y < 0) nIn++;
    }
    if (inward) bad(`${t.name}: ${inward} of ${tri} triangles wind inward (culled from outside on a front-side material)`);
    if (nIn) bad(`${t.name}: ${nIn} of ${nAll} vertex normals point inward`);
    if (!inward && !nIn) console.log(`ok   ${t.name}: ${tri} triangles and ${nAll} normals face outward`);
  }

  // every profile written out in fauna.js runs front to back
  const re = /body\(\s*(\[\[[-\d.,\s\[\]]*?\]\])/g;
  let m, k = 0;
  while ((m = re.exec(SRC))) {
    if (/billLen|bl\b/.test(m[1])) continue;
    let prof; try { prof = JSON.parse(m[1]); } catch (e) { continue; }
    k++;
    for (let i = 1; i < prof.length; i++) if (!(prof[i][0] > prof[i - 1][0])) { bad(`profile at offset ${m.index} is not front to back: ${m[1].slice(0, 60)}`); break; }
  }
  // profiles built with variables (fish torso, bills): front to back by construction; listed so a new one is seen
  console.log(`ok   ${k} written-out profiles run front to back`);
  if (fail) { console.error(`${fail} problem(s)`); process.exit(1); }
  console.log("PASS: every lathed body faces outward");
})().catch((e) => { console.error(e); process.exit(1); });
