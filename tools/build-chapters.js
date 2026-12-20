#!/usr/bin/env node
/* ==========================================================================
   THE DIVINE ARCHIVES — static chapter prerenderer
   Reads the authoring sources (docs/assets/data.js, content/chapters.js, plates.js)
   and writes one fully-baked, crawlable static page per published chapter to
   docs/chapters/<id>.html — so a chapter page no longer ships the 404 KB
   chapters.js monolith, and its content/title/description are visible to
   crawlers and social unfurlers without running JavaScript.

   Re-run whenever a chapter's content, data.js entry, or plate changes:
       node tools/build-chapters.js
   It is idempotent and overwrites docs/chapters/*.html from source each run.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const SEO = require("./seo");

const ROOT = path.join(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const STILLS = path.join(DOCS, "assets/vault/stills");
const NO_STILL = require("./data/relic-stills.json").exclude;   // never shown, whatever is on disk
const OUTDIR = path.join(DOCS, "chapters");
const SITE = "https://www.getconexto.com";

// --- load the browser authoring files in a window-shim sandbox ------------
const noopNode = { textContent: "", appendChild() {}, setAttribute() {} };
const sandbox = {
  window: {},
  document: {
    createElement: () => Object.assign({}, noopNode),
    head: noopNode,
    documentElement: noopNode
  },
  console
};
vm.createContext(sandbox);
for (const f of ["assets/data.js", "assets/plates.js", "assets/emblems.js", "assets/vault-data.js", "assets/pantheon-data.js", "assets/pantheon-art.js"]) {
  vm.runInContext(fs.readFileSync(path.join(DOCS, f), "utf8"), sandbox, { filename: f });
}
// the chapter bodies live outside the deployed folder (no page loads them; only these tools do)
vm.runInContext(fs.readFileSync(path.join(DOCS, "..", "content", "chapters.js"), "utf8"), sandbox, { filename: "content/chapters.js" });
const A = sandbox.window.ARCHIVE || { eras: [], chapters: [] };
const CHAPTERS = sandbox.window.CHAPTERS || {};
const PLATES = sandbox.window.PLATES || {};
const PLATE_ART = sandbox.window.PLATE_ART || {};
const EMBLEMS = sandbox.window.EMBLEMS || {};
const VAULT = sandbox.window.VAULT || { items: [], categories: {} };
const PANTHEON = sandbox.window.PANTHEON || { figures: [], traditions: {} };
const PANTHEON_ART = sandbox.window.PANTHEON_ART;

// --- helpers (mirroring the retired client-side renderers of archive.js) --
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
const eraBySlug = (slug) => A.eras.find((e) => e.slug === slug) || null;
const clip = (s, n) => {
  s = String(s || "").replace(/\s+/g, " ").trim();
  if (s.length <= n) return s;
  return s.slice(0, s.lastIndexOf(" ", n)).replace(/[,;:]$/, "") + "…";
};
const artFor = (ch, era) =>
  (ch && PLATE_ART[ch.id]) ? PLATE_ART[ch.id] : (era && EMBLEMS[era.slug]) ? EMBLEMS[era.slug] : "";
// a tile linking to another chapter (relative to docs/chapters/)
function chapterTile(ch) {
  const era = ch.era ? eraBySlug(ch.era) : null;
  return '        <a class="tile" href="' + ch.id + '.html">' +
    '<span class="tile-art">' + artFor(ch, era) + "</span>" +
    '<span class="tile-name">' + esc(ch.title) + "</span>" +
    '<p class="tile-sum">' + esc(clip(ch.summary, 150)) + "</p></a>";
}
// auto "see also": sibling traditions of the same era + comparative-theme chapters
function seeAlso(ch) {
  const pub = A.chapters.filter((c) => c.status === "published" && c.id !== ch.id);
  const siblings = ch.era ? pub.filter((c) => c.era === ch.era && c.kind !== "theme") : [];
  const themes = pub.filter((c) => c.kind === "theme");
  let out = "";
  if (siblings.length) {
    out += '\n      <div class="see-also">' +
      '<p class="eyebrow center">Other traditions of this age</p>' +
      '<div class="tiles">\n' + siblings.map(chapterTile).join("\n") + "\n      </div></div>";
  }
  if (themes.length) {
    out += '\n      <div class="see-also">' +
      '<p class="eyebrow center">Comparative themes</p>' +
      '<div class="tiles">\n' + themes.map(chapterTile).join("\n") + "\n      </div></div>";
  }
  return out;
}

// Previous / next chapter doors (BACKLOG B130, fix-note-2026-12-15-discovery-doors.md ask 1; Carter's build yes,
// decisions-2026-12-20-carter-yes-4-238-merge-b130-build.md). Culture chapters run in one line through the nine ages,
// in the order each era page lists its traditions; any published era chapter an era page does not list follows its
// era's listed ones. The comparative themes run in their own line, in the order of the Themes page.
const READING = (() => {
  const pub = A.chapters.filter((c) => c.status === "published");
  const line = [], seen = new Set();
  for (const era of A.eras) {
    for (const name of era.traditions || []) {
      const c = pub.find((x) => x.kind !== "theme" && x.era === era.slug && x.title.toLowerCase() === String(name).toLowerCase());
      if (c && !seen.has(c.id)) { seen.add(c.id); line.push(c); }
    }
    for (const c of pub) if (c.kind !== "theme" && c.era === era.slug && !seen.has(c.id)) { seen.add(c.id); line.push(c); }
  }
  const themes = [];
  for (const t of A.themes || []) {
    const c = pub.find((x) => x.id === t.chapter && x.kind === "theme");
    if (c && !seen.has(c.id)) { seen.add(c.id); themes.push(c); }
  }
  for (const c of pub) if (c.kind === "theme" && !seen.has(c.id)) { seen.add(c.id); themes.push(c); }
  return { line, themes };
})();
function chapterDoors(ch) {
  const list = ch.kind === "theme" ? READING.themes : READING.line;
  const i = list.findIndex((c) => c.id === ch.id);
  if (i === -1) return "";
  const door = (c, rel) => {
    if (!c) return '<span class="door-gap" aria-hidden="true"></span>';
    const era = c.era ? eraBySlug(c.era) : null;
    // name the age only when the door leads out of this one
    const where = era && c.era !== ch.era ? `<span class="door-era">${esc(era.name)}</span>` : "";
    return `<a class="door door-${rel}" rel="${rel}" href="${encodeURIComponent(c.id)}.html">` +
      `<span class="door-label">${rel === "prev" ? "&larr; Previous chapter" : "Next chapter &rarr;"}</span>` +
      `<span class="door-title">${esc(c.title)}</span>${where}</a>`;
  };
  return '\n      <nav class="chapter-doors" aria-label="' + (ch.kind === "theme" ? "Previous and next theme" : "Previous and next chapter") + '">' +
    door(list[i - 1], "prev") + door(list[i + 1], "next") + "</nav>";
}

// objects in the Vault that belong to this chapter (their registry lists it among their chapters)
function vaultFor(ch) {
  // a withdrawn entry (an absence kept at its old URL) keeps one plain link, labelled as the absence
  const items = VAULT.items.filter((i) => (i.status === "published" || (i.status === "withdrawn" && i.absence)) && (i.chapters || []).indexOf(ch.id) !== -1)
    .sort((a, b) => (a.year || 0) - (b.year || 0));
  if (!items.length) return "";
  const eraName = (slug) => { const e = eraBySlug(slug); return e ? e.name : ""; };
  // each object's still from its museum rendition (tools/build-relic-stills.js), where one exists; a rendition,
  // never a photograph, and the card says so
  const still = (i) => !NO_STILL[i.id] && fs.existsSync(path.join(STILLS, i.slug + ".webp"))
    ? '<img class="vl-img" src="../assets/vault/stills/' + i.slug + '.webp" width="560" height="420" loading="lazy" decoding="async" alt="' +
      esc("The museum's 3D rendition of " + i.title.replace(/[“”]/g, "") + ", not a photograph") + '" /><span class="vl-r">Museum rendition &middot; not a photograph</span>'
    : "";
  const anyStill = items.some((i) => i.status !== "withdrawn" && still(i));
  return '\n      <div class="vault-links" id="in-the-vault">' +
    '<p class="eyebrow center">In the Vault &middot; objects and texts from this tradition</p>' +
    '<p class="tiny center" style="margin:-.3rem 0 1rem">Manuscripts, inscriptions and relics connected with this chapter, each studied in its own Vault entry.' +
    (anyStill ? " The pictures are the Virtual Museum&rsquo;s own 3D renditions of the objects, not photographs of them. Where an object is lost or known only from texts, its rendition follows those descriptions and shows no real original." : "") + "</p>" +
    '<div class="vl-list">\n' + items.map((i) => i.status === "withdrawn"
      ? '        <a class="vl-item" href="../vault/' + i.slug + '.html"><span class="vl-t">' + esc(i.absence.link) + "</span>" +
        '<span class="vl-m">Not shown</span><span class="vl-s">' + esc(clip(i.summary, 170)) + "</span></a>"
      : '        <a class="vl-item' + (still(i) ? " vl-has-img" : "") + '" href="../vault/' + i.slug + '.html">' + still(i) + '<span class="vl-t">' + esc(i.title) + "</span>" +
      '<span class="vl-m">' + esc(VAULT.categories[i.category] || "") + (eraName(i.era) ? " &middot; " + esc(eraName(i.era)) : "") + " &middot; " + esc(i.dated) + "</span>" +
      '<span class="vl-s">' + esc(clip(i.summary, 170)) + "</span></a>").join("\n") +
    "\n      </div></div>";
}

// Figures from the Pantheon directory whose home chapters include this one.
function figuresFor(ch) {
  const figs = PANTHEON.figures.filter((f) => f.ch.indexOf(ch.id) !== -1).sort((a, b) => a.n.localeCompare(b.n));
  if (!figs.length || !PANTHEON_ART) return "";
  return '\n      <div class="pantheon-links" id="figures">' +
    '<p class="eyebrow center">In the Pantheon &middot; connected figures</p>' +
    '<p class="tiny center" style="margin:-.3rem 0 1rem">Gods, spirits and mythic figures connected with this chapter, each with an entry in <a href="../pantheon.html">the Pantheon</a>. Their emblems are interpretive drawings of traditional attributes.</p>' +
    '<div class="pl-list">\n' + figs.map((f) => {
      const tr = PANTHEON.traditions[f.t] || { color: "#c79a54" };
      return '        <a class="pl-item" href="../pantheon.html#' + f.id + '" style="--acc:' + tr.color + '"><span class="pl-art">' + PANTHEON_ART.svg(f, tr.color, "ch" + ch.id + f.id) + "</span>" +
        '<span class="pl-n">' + esc(f.n) + '</span><span class="pl-e">' + esc(f.e) + "</span></a>";
    }).join("\n") +
    "\n      </div></div>";
}

// Stable in-page anchors: every section heading gets an id from its text ("The skeptical lens" ->
// #the-skeptical-lens, "Symbology and sacred encoding" -> #symbology), and the evidence panel is
// #evidence. The Virtual Museum's label cards and any other deep link rely on these.
function withAnchors(html) {
  const used = new Set(["figures", "in-the-vault", "evidence", "chapter-mount"]);
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/&#\d+;/g, "");
    let id = /^symbology/i.test(text) ? "symbology" : text.toLowerCase().replace(/['’]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").slice(0, 6).join("-");
    if (!id) return m;
    let k = id, n = 2;
    while (used.has(k)) k = id + "-" + n++;
    used.add(k);
    return '<h2 id="' + k + '">' + inner + "</h2>";
  });
  return html.replace('<div class="evidence">', '<div class="evidence" id="evidence">');
}

// the chapter's room in the Virtual Museum (museum.html, noindex; built by tools/build-museum.js)
function museumLink(ch) {
  return '\n      <p class="tiny center" style="margin-top:2rem"><a href="../museum.html#' + ch.id + '">' +
    (ch.kind === "theme" ? "Visit this theme&rsquo;s alcove in the Museum (beta)" : "Walk this chapter&rsquo;s room in the Museum (beta)") + " &rarr;</a></p>";
}

const HEADER = `  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="../index.html">
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="52" stroke="currentColor" stroke-width="2" opacity="0.5"/>
          <circle cx="60" cy="60" r="40" stroke="currentColor" stroke-width="1.4" stroke-dasharray="1 5"/>
          <path d="M60 24 L64 56 L60 60 L56 56 Z" fill="currentColor"/><path d="M60 96 L56 64 L60 60 L64 64 Z" fill="currentColor"/>
          <path d="M24 60 L56 56 L60 60 L56 64 Z" fill="currentColor"/><path d="M96 60 L64 64 L60 60 L64 56 Z" fill="currentColor"/>
          <circle cx="60" cy="60" r="3" fill="currentColor"/>
        </svg>
        The Divine Archives
      </a>
      <nav>
        <a href="../eras.html">Eras</a>
        <a href="../traditions.html">Traditions</a>
        <a href="../themes.html">Themes</a>
        <a href="../symbols.html">Symbols</a>
        <a href="../pantheon.html">Pantheon</a>
        <a href="../vault.html">Vault</a>
        <a href="../pilgrimage.html">Pilgrimage</a>
        <a href="../methodology.html">Methodology</a>
        <a href="../about.html">About</a>
      </nav>
    </div>
  </header>`;

const FOOTER = `  <footer class="site-footer">
    <div class="wrap">
      <p class="mark">The Divine Archives</p>
      <nav>
        <a href="../eras.html">Browse by Era</a>
        <a href="../traditions.html">Browse by Tradition</a>
        <a href="../compare.html">Compare Themes</a>
        <a href="../random.html" rel="nofollow">Random Chapter</a>
        <a href="../methodology.html">Methodology</a>
        <a href="../about.html">About</a>
        <a href="https://ko-fi.com/divinearchives" target="_blank" rel="noopener">Support the Archive</a>
      </nav>
      <p class="tiny">A comparative library of the sacred</p>
    </div>
  </footer>`;

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%93%9C%3C/text%3E%3C/svg%3E";

function pageFor(ch) {
  const era = ch.era ? eraBySlug(ch.era) : null;
  const eraName = era ? era.name : "Themes";
  const url = `${SITE}/chapters/${ch.id}.html`;
  const fullTitle = `${ch.title} — The Divine Archives`;
  const desc = clip(ch.summary, 155);
  const rendered = withAnchors((CHAPTERS[ch.id] && CHAPTERS[ch.id].html) || "");
  const plate = PLATES[ch.id] || "";

  const crumbMid = ch.era
    ? `<a href="../eras/${encodeURIComponent(ch.era)}.html">${esc(eraName)}</a>`
    : `<a href="../eras.html">Themes</a>`;
  const backNav = ch.era
    ? `<a href="../eras/${encodeURIComponent(ch.era)}.html">&larr; ${esc(eraName)}</a>`
    : `<a href="../themes.html">&larr; All themes</a>`;

  const jsonld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ch.title,
    description: desc,
    url: url,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "The Divine Archives", url: SITE + "/" },
    publisher: { "@type": "Organization", name: "The Divine Archives", url: SITE + "/" },
    ...(SEO.imageUrl(ch.id) ? { image: SEO.imageUrl(ch.id) } : {}),
    ...(SEO.dates(ch.id) ? { datePublished: SEO.dates(ch.id).published, dateModified: SEO.dates(ch.id).modified } : {})
  });

  const crumb2 = ch.era
    ? { name: eraName, item: `${SITE}/eras/${ch.era}.html` }
    : { name: "Themes", item: `${SITE}/themes.html` };
  const breadcrumbld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Archive", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: crumb2.name, item: crumb2.item },
      { "@type": "ListItem", position: 3, name: ch.title, item: url }
    ]
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="icon" href="${FAVICON}" />
  <link rel="stylesheet" href="../assets/archive.css" />
${SEO.fontTags()}  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="The Divine Archives" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
${SEO.shareTags(ch.id, ch.title + " — The Divine Archives")}  <meta name="twitter:card" content="${SEO.twitterCard(ch.id)}" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <script type="application/ld+json">${jsonld}</script>
  <script type="application/ld+json">${breadcrumbld}</script>
</head>
<body>
<a class="skip-link" href="#chapter-mount">Skip to content</a>
<div class="page">
${HEADER}

  <main id="chapter-mount">
    <div class="page-head">
      <p class="crumb" style="justify-content:center">
        <a href="../index.html">Archive</a><span class="sep">/</span>
        ${crumbMid}
        <span class="sep">/</span><span>${esc(ch.title)}</span>
      </p>
      ${plate}
      <p class="eyebrow">${esc(ch.eraLabel)}</p>
      <h1>${esc(ch.title)}</h1>
      <p style="margin-top:0.6rem"><span class="badge ${ch.pending ? "is-pending" : "is-published"}">${ch.pending ? "Recently added &middot; pending review" : "In the archive"}</span>
        <button type="button" class="print-btn" onclick="window.print()" title="Save this chapter as a PDF">Save as PDF</button></p>
    </div>
    <section class="wrap article">
${ch.pending ? `      <div class="pending-banner"><strong>Recently added &middot; pending full review.</strong> This chapter is live but has not yet completed the keeper&rsquo;s review pass. It is sourced to the project&rsquo;s standard, but wording and detail may still change. The tag is removed once the chapter is cleared.</div>\n` : ""}${rendered}${figuresFor(ch)}${vaultFor(ch)}${chapterDoors(ch)}${seeAlso(ch)}${museumLink(ch)}
      <p class="print-only">From <strong>The Divine Archives</strong> &middot; ${url} &middot; a comparative library of the sacred.</p>
      <div class="chapter-nav">${backNav}<a href="../eras.html">Browse the ages &rarr;</a></div>
    </section>
  </main>

${FOOTER}
</div>
<script src="../assets/framework/archive-ledger.js?v=2" defer data-entity="chapter:${ch.id}"></script>
<script src="../assets/ambient.js?v=3" defer></script>
<script src="../site-config.js" defer></script>
</body>
</html>
`;
}

// --- write ----------------------------------------------------------------
if (!fs.existsSync(OUTDIR)) fs.mkdirSync(OUTDIR, { recursive: true });
let n = 0;
for (const ch of A.chapters) {
  if (ch.status !== "published") continue; // only baked, live chapters
  fs.writeFileSync(path.join(OUTDIR, `${ch.id}.html`), pageFor(ch), "utf8");
  n++;
}
console.log(`prerendered ${n} chapter pages -> docs/chapters/`);
