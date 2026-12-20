/* ==========================================================================
   THE DIVINE ARCHIVES — shared SEO helpers for the page builders

   - dates(key):     { published, modified } for a chapter or Vault entry, from
                     content/dates.json (kept by tools/stamp-dates.js), or null.
   - shareTags(key, alt): the og:image / twitter:image tags for the card
                     docs/assets/og/<key>.jpg (made by tools/build-og.js), or ""
                     when that card doesn't exist yet.
   - twitterCard(key): "summary_large_image" when the card exists, else "summary".
   - imageUrl(key):  the card's absolute URL, or null.
   - fontTags():     the <head> tags that load the site's web fonts (Cinzel,
                     Cormorant Garamond, EB Garamond), right after archive.css.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.getconexto.com";
const OG_DIR = path.join(ROOT, "docs", "assets", "og");
const DATES_FILE = path.join(ROOT, "content", "dates.json");

let DATES = null;
function dates(key) {
  if (DATES === null) DATES = fs.existsSync(DATES_FILE) ? JSON.parse(fs.readFileSync(DATES_FILE, "utf8")) : {};
  const d = DATES[key];
  return d ? { published: d.published, modified: d.modified } : null;
}

const hasCard = (key) => fs.existsSync(path.join(OG_DIR, key + ".jpg"));
const imageUrl = (key) => (hasCard(key) ? `${SITE}/assets/og/${key}.jpg` : null);
const twitterCard = (key) => (hasCard(key) ? "summary_large_image" : "summary");

const escAttr = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

function shareTags(key, alt) {
  const url = imageUrl(key);
  if (!url) return "";
  return (
    `  <meta property="og:image" content="${url}" />\n` +
    `  <meta property="og:image:width" content="1200" />\n` +
    `  <meta property="og:image:height" content="630" />\n` +
    `  <meta property="og:image:alt" content="${escAttr(alt)}" />\n` +
    `  <meta name="twitter:image" content="${url}" />\n`
  );
}

// The fonts used to be pulled in by an @import at the top of archive.css, which
// made the browser fetch archive.css, then the font stylesheet, before it could
// paint anything. Linking it from the page instead lets both start at once.
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap";
// The stylesheet stays render-blocking on purpose: loading it asynchronously was measured
// (Lighthouse, mobile) and made long chapters lay out twice when the fonts swapped in.
function fontTags() {
  return (
    `  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n` +
    `  <link rel="stylesheet" href="${FONT_CSS}" />\n`
  );
}

// Hand-picked share images for pages that have no generated card (Carter's order, picks in
// handoff/share-images-2026-10-25.md). They live in docs/assets/share/, not docs/assets/og/,
// because build-og.js removes any .jpg in og/ that it did not render itself.
// random.html is a hand-written page: its tags are written into it by hand and must match the
// entry here (tools/verify-share-images.js checks it). museum.html has no share image yet: the
// picked map had garbled lettering, so Carter ruled to ship without it (decisions-2026-11-01-carter-yes-x4.md 4).
const PAGE_SHARE = {
  "random": { w: 1200, h: 630, alt: "A candlelit archive hall of shelves, scrolls and books under a round window" },
  "pilgrimage": { w: 1200, h: 630, alt: "A stone path winding through moonlit hills, a lantern on a cairn beside it" },
  "great-pyramid": { w: 1200, h: 630, alt: "A rendering, not a photograph: pyramids at Giza in warm light",
    desc: "The Great Pyramid at Giza, raised for Pharaoh Khufu around 2560 BCE — the last survivor of the ancient world's seven wonders." },
  "library-of-alexandria": { w: 1200, h: 630, alt: "An evocation, not a photograph: a great hall of scroll shelves under arches, light falling from the roof",
    desc: "The Great Library of Alexandria, and the scholars and scrolls it gathered." },
  "qumran-caves": { w: 900, h: 1440, alt: "A 3D model, not a photograph: an earthenware scroll jar with its bowl lid and a rolled scroll, the Qumran Cave 1 jar form",
    desc: "The caves at Qumran, where the Dead Sea Scrolls were found — among the earliest known Hebrew Bible manuscripts." },
};
const pageShareUrl = (key) => `${SITE}/assets/share/${key}.jpg`;
function pageShareTags(key) {
  const s = PAGE_SHARE[key];
  if (!s) return "";
  const url = pageShareUrl(key);
  return (
    `  <meta property="og:image" content="${url}" />\n` +
    `  <meta property="og:image:width" content="${s.w}" />\n` +
    `  <meta property="og:image:height" content="${s.h}" />\n` +
    `  <meta property="og:image:alt" content="${escAttr(s.alt)}" />\n` +
    `  <meta name="twitter:image" content="${url}" />\n`
  );
}

// Structured data for a page that is not an Article (section indexes, walkable sites, statue
// pages): one page node plus its BreadcrumbList, in one @graph, the same shapes the chapter, era
// and home pages already carry. crumbs: [[name, path], ...] from the archive root, path relative
// to SITE ("/" for the root); the page itself is the last crumb. Text is plain (no entities).
function pageLd({ type, name, description, url, crumbs }) {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": type, name, description, url, isPartOf: { "@type": "WebSite", name: "The Divine Archives", url: SITE + "/" } },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + p }))
      }
    ]
  };
  // keep "</" out of the inline script
  return '  <script type="application/ld+json">' + JSON.stringify(ld).replace(/<\//g, "<\\/") + "</script>";
}

// Decode the entities the hand-written pages use in <title> and meta description, so the text can
// go into JSON-LD as plain text. An entity not in this list throws rather than leaking through.
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", rsquo: "\u2019", lsquo: "\u2018",
  rdquo: "\u201d", ldquo: "\u201c", mdash: "\u2014", ndash: "\u2013", middot: "\u00b7", hellip: "\u2026" };
function decodeEntities(s) {
  return String(s).replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    if (!(e in NAMED)) throw new Error("decodeEntities: unknown entity " + m);
    return NAMED[e];
  });
}

module.exports = { SITE, dates, shareTags, twitterCard, imageUrl, fontTags, FONT_CSS, PAGE_SHARE, pageShareUrl, pageShareTags, pageLd, decodeEntities };
