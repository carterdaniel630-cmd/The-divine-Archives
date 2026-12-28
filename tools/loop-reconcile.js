#!/usr/bin/env node
/* ==========================================================================
   THE DIVINE ARCHIVES — loop reconcile (the build loop's write-back check)

   Closes gaps G1, G2, G5 and G6 of the loop's reverse map
   (handoff/replies/reverse-map-own-operation-2026-12-27.md, fix queue steps 2–3).
   It reports; it never edits a file. The run reads every flag, fixes the line
   that disagrees, and pastes this script's output into its dated reply.

   What it checks
     pr-state     every PR number named in STATUS "In progress" and in MERGEABLE's
                  "Mergeable now" / "Waiting to qualify" is looked up on GitHub:
                  state, merged_at, head SHA, every check run, and every Actions
                  run on that head with its run_attempt. Flags:
                    - merged or closed on GitHub, but the line does not say so
                      (no done-statement about that PR in the bullet: see DONE;
                      "the live session" or "not merged" do not count);
                    - open, but no SHA in the bullet matches the PR's head;
                    - the bullet says "green" but a check on the head is not
                      completed+success (the check and its attempt are printed).
     unrecorded   a PR merged in the last --days days (default 3) whose number
                  appears in no merge record: MERGEABLE, CURRENT, VR-STATUS, or their
                  word-for-word archives in handoff/archive/ (a merge with no write-back).
     caps         STATUS <= 25 KB, MERGEABLE <= 20 KB, CURRENT <= 15 KB; at most 10
                  "Answered" paragraphs in STATUS "Needs Carter" and at most 10
                  bullets in MERGEABLE "Merged" (LOOP.md "Lean handoff files").

   Heuristics, said plainly: a bullet is matched to the PRs named in its bold or
   struck spans that open with "PR #n" or "#n" (every "#<number>" in it when it has
   none), and "says green" means the word "green" is in the bullet; a check still
   running is not held against it when the bullet says so in the same clause
   ("Lighthouse in progress"). A flag
   is a question for the run to answer from the API output printed with it, not
   a verdict.

   Usage
     node tools/loop-reconcile.js                  read handoff/ from the working tree
     node tools/loop-reconcile.js --dir <path>     the checkout holding handoff/
     node tools/loop-reconcile.js --repo o/name    GitHub repo (default: from origin)
     node tools/loop-reconcile.js --days 3         window for "unrecorded"
     node tools/loop-reconcile.js --json out.json  also write the result as JSON
     node tools/loop-reconcile.js --no-github      caps only (no network)
   Exit 0 = nothing flagged, 1 = flags, 2 = could not run.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CAPS = { STATUS: 25 * 1024, MERGEABLE: 20 * 1024, CURRENT: 15 * 1024 };
const MAX_ANSWERED = 10;
const MAX_MERGED = 10;

/* Split markdown into { heading: body } on "## " headings. */
function sections(md) {
  const out = {};
  let cur = '_top';
  out[cur] = [];
  for (const line of md.split('\n')) {
    const m = /^##\s+(.+?)\s*$/.exec(line);
    if (m) { cur = m[1]; out[cur] = []; continue; }
    out[cur].push(line);
  }
  for (const k of Object.keys(out)) out[k] = out[k].join('\n');
  return out;
}

function findSection(secs, prefix) {
  const key = Object.keys(secs).find(k => k.toLowerCase().startsWith(prefix.toLowerCase()));
  return key ? secs[key] : '';
}

/* Top-level bullets ("- " at column 0), with their wrapped continuation lines. */
function bullets(text) {
  const out = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (/^- /.test(line)) { if (cur) out.push(cur); cur = line; }
    else if (cur && /^\s+\S/.test(line)) cur += '\n' + line;
    else { if (cur) out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out;
}

function prNumbers(text) {
  const nums = new Set();
  const re = /#(\d{2,5})\b/g;
  let m;
  while ((m = re.exec(text))) nums.add(Number(m[1]));
  return [...nums];
}

function shas(text) {
  const out = new Set();
  const re = /`([0-9a-f]{7,40})`/g;
  let m;
  while ((m = re.exec(text))) out.add(m[1]);
  return [...out];
}

/* The PRs a bullet is about: the "#<n>" inside its **bold** or ~~struck~~ spans
   that start with "PR", "PRs" or "#" (so "**stacked on #291**" is context, not the
   subject, and "~~PR #299 lively shop~~ **live** … stacked on #300" is about #299
   only); if there are none, every "#<n>" in the bullet. */
function primaryPrs(text) {
  const spans = (text.match(/\*\*(?:PRs?\s+)?#\d[^*]*\*\*|~~(?:PRs?\s+)?#\d[^~]*~~/g) || []).join(' ');
  const inSpans = prNumbers(spans);
  return inSpans.length ? inSpans : prNumbers(text);
}

/* Does the bullet say PR n is done (merged, live or closed)? Bare words are not
   enough: this repo's bullets say "the live session", "not merged", "until live"
   and "once #299 is live" about work still open. So only a done-statement counts
   ("merged 2026-12-26", "merged `sha`", "**live**", ": live", "now live",
   "live `sha`", "live (main …", "closed unmerged"), and only in a clause (split on
   ; ( ) and ". ") that names #n or names no PR at all, so "#296 live `38f804b0`"
   inside #291's bullet is about #296, not #291. */
const DONE = [
  /\bmerged\s+(?:on\s+|at\s+|by\s+fast-forward\s+)?(?:~?\d{4}-\d\d-\d\d|`[0-9a-f]{7,40}`|~?\d{1,2}:\d\d)/i,
  /\*\*(?:now\s+)?live\*\*/i,
  /:\s*(?:now\s+)?live\b(?!\s+session)/i,
  /\b(?:now|went|gone|already)\s+live\b(?!\s+session)/i,
  /\blive\s+(?:`[0-9a-f]{7,40}`|\(?main\b|on\s+`?main|~?\d{4}-\d\d-\d\d)/i,
  /\bclosed\s+(?:unmerged|without\s+merg)/i,
];
function saysDone(text, n) {
  for (const clause of text.split(/[;()]|\.\s/)) {
    if (!DONE.some(re => re.test(clause))) continue;
    const named = prNumbers(clause);
    if (n == null || !named.length || named.includes(n)) return true;
  }
  return false;
}
const saysGreen = t => /\bgreen\b/i.test(t);

/* A check that has not finished yet is not a false "green" claim when the line
   itself says that check is still going: a clause naming the check's first word
   ("Lighthouse", "verify") together with "in progress", "running", "pending",
   "queued" or "waiting". A check that finished red is never excused. */
const STILL = /\bin[ -]progress\b|\brunning\b|\bpending\b|\bqueued\b|\bwaiting\b/i;
function saysStillRunning(text, check) {
  if (check.status === 'completed') return false;
  const word = String(check.name || '').replace(/^run:/, '').split(/[\s(]/)[0].toLowerCase();
  if (!word) return false;
  // Whole word only: "latest" must not excuse a running `test` check, nor "safeguard" a running `guard` (review run 03:46).
  const named = new RegExp('(?<![a-z0-9])' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z0-9])');
  return text.split(/[;()]|\.\s|,\s/).some(cl => named.test(cl.toLowerCase()) && STILL.test(cl));
}

/* Count "**Answered" paragraphs in a section. */
function answeredCount(text) {
  return text.split('\n').filter(l => /^\*\*Answered\b/.test(l.trim())).length;
}

function summariseChecks(checkRuns, actionRuns) {
  const attempts = {};
  for (const r of actionRuns || []) {
    const k = r.name;
    if (!attempts[k] || r.run_attempt > attempts[k].run_attempt) attempts[k] = r;
  }
  return (checkRuns || []).map(c => ({
    name: c.name,
    status: c.status,
    conclusion: c.conclusion,
    ok: c.status === 'completed' && c.conclusion === 'success',
  })).concat(Object.values(attempts).map(r => ({
    name: `run:${r.name}`,
    status: r.status,
    conclusion: r.conclusion,
    run_attempt: r.run_attempt,
    ok: r.status === 'completed' && r.conclusion === 'success',
    actions_only: true,
  })));
}

/* The core: pure apart from api(path) -> parsed JSON. */
function reconcile({ status, mergeable, current, records = '', api, now = new Date(), days = 3 }) {
  const flags = [];
  const prs = {};
  const sizes = {
    STATUS: Buffer.byteLength(status || ''),
    MERGEABLE: Buffer.byteLength(mergeable || ''),
    CURRENT: Buffer.byteLength(current || ''),
  };

  // caps
  for (const [k, cap] of Object.entries(CAPS)) {
    if (sizes[k] > cap) flags.push({ kind: 'caps', file: k, msg: `${k} is ${sizes[k]} bytes, cap ${cap}` });
  }
  const sSecs = sections(status || '');
  const mSecs = sections(mergeable || '');
  const answered = answeredCount(findSection(sSecs, 'Needs Carter'));
  if (answered > MAX_ANSWERED) flags.push({ kind: 'caps', file: 'STATUS', msg: `Needs Carter keeps ${answered} answered paragraphs, cap ${MAX_ANSWERED}` });
  const merged = bullets(findSection(mSecs, 'Merged')).length;
  if (merged > MAX_MERGED) flags.push({ kind: 'caps', file: 'MERGEABLE', msg: `Merged keeps ${merged} bullets, cap ${MAX_MERGED}` });

  if (!api) return { flags, prs, sizes, answered, merged };

  // pr-state
  const lines = [];
  for (const b of bullets(findSection(sSecs, 'In progress'))) lines.push({ file: 'STATUS', section: 'In progress', text: b });
  for (const sec of ['Mergeable now', 'Waiting to qualify']) {
    for (const b of bullets(findSection(mSecs, sec))) lines.push({ file: 'MERGEABLE', section: sec, text: b });
  }
  const look = n => {
    if (prs[n]) return prs[n];
    const p = api(`pulls/${n}`);
    const info = { number: n, state: p.state, merged_at: p.merged_at, head: p.head && p.head.sha, title: p.title };
    if (p.state === 'open' && info.head) {
      const cr = api(`commits/${info.head}/check-runs?per_page=100`);
      let ar = { workflow_runs: [] };
      try { ar = api(`actions/runs?head_sha=${info.head}&per_page=100`); } catch (e) { info.actions_error = String(e.message || e); }
      info.checks = summariseChecks(cr.check_runs, ar.workflow_runs);
    }
    prs[n] = info;
    return info;
  };
  for (const l of lines) {
    const first = l.text.split('\n')[0].slice(0, 90);
    for (const n of primaryPrs(l.text)) {
      let p;
      try { p = look(n); } catch (e) { flags.push({ kind: 'pr-state', pr: n, file: l.file, msg: `GitHub lookup failed: ${e.message || e}` }); continue; }
      if (!p.state) continue; // an issue number or not a PR
      if (p.merged_at && !saysDone(l.text, n)) {
        flags.push({ kind: 'pr-state', pr: n, file: l.file, section: l.section, msg: `merged on GitHub at ${p.merged_at}, but the line does not say merged/live: "${first}"` });
      } else if (p.state === 'closed' && !p.merged_at && !saysDone(l.text, n)) {
        flags.push({ kind: 'pr-state', pr: n, file: l.file, section: l.section, msg: `closed unmerged on GitHub, but the line does not say so: "${first}"` });
      } else if (p.state === 'open') {
        const named = shas(l.text);
        if (!named.some(s => p.head.startsWith(s))) {
          flags.push({ kind: 'pr-state', pr: n, file: l.file, section: l.section, msg: `head on GitHub is ${p.head.slice(0, 8)}; the line names ${named.length ? named.join(', ') : 'no SHA'}` });
        }
        const bad = (p.checks || []).filter(c => !c.ok && !saysStillRunning(l.text, c));
        if (saysGreen(l.text) && bad.length) {
          flags.push({ kind: 'pr-state', pr: n, file: l.file, section: l.section, msg: `the line says green; on ${p.head.slice(0, 8)}: ` + bad.map(c => `${c.name} ${c.status}/${c.conclusion}${c.run_attempt ? ' attempt ' + c.run_attempt : ''}`).join('; ') });
        }
      }
    }
  }

  // unrecorded merges
  const closed = api('pulls?state=closed&sort=updated&direction=desc&per_page=50');
  const since = now.getTime() - days * 86400e3;
  const known = new Set(prNumbers((mergeable || '') + '\n' + (current || '') + '\n' + records));
  for (const p of closed) {
    if (!p.merged_at || Date.parse(p.merged_at) < since) continue;
    if (!known.has(p.number)) flags.push({ kind: 'unrecorded', pr: p.number, msg: `merged ${p.merged_at} ("${(p.title || '').slice(0, 60)}") but named in no merge record (MERGEABLE, CURRENT, VR-STATUS or their archives)` });
  }
  const seen = new Set();
  const uniq = flags.filter(f => { const k = `${f.kind}|${f.pr}|${f.file}|${f.msg.split(':')[0]}`; if (seen.has(k)) return false; seen.add(k); return true; });
  flags.length = 0;
  flags.push(...uniq);
  return { flags, prs, sizes, answered, merged };
}

function repoFromOrigin(dir) {
  const url = execFileSync('git', ['-C', dir, 'remote', 'get-url', 'origin'], { encoding: 'utf8' }).trim();
  const m = /github\.com[/:]([^/]+)\/([^/.]+?)(?:\.git)?$/.exec(url);
  if (!m) throw new Error(`cannot read owner/repo from origin ${url}`);
  return `${m[1]}/${m[2]}`;
}

function ghApi(repo) {
  return p => JSON.parse(execFileSync('gh', ['api', `repos/${repo}/${p}`], { encoding: 'utf8', maxBuffer: 32 << 20 }));
}

function format(res) {
  const out = [];
  out.push(`sizes: STATUS ${res.sizes.STATUS} / MERGEABLE ${res.sizes.MERGEABLE} / CURRENT ${res.sizes.CURRENT} bytes; answered ${res.answered}; merged bullets ${res.merged}`);
  for (const p of Object.values(res.prs).sort((a, b) => a.number - b.number)) {
    let s = `#${p.number} ${p.state}${p.merged_at ? ' merged ' + p.merged_at : ''} head ${(p.head || '').slice(0, 8)}`;
    if (p.checks) s += ' | ' + p.checks.map(c => `${c.name}=${c.status === 'completed' ? c.conclusion : c.status}${c.run_attempt ? '#' + c.run_attempt : ''}`).join(' ');
    out.push(s);
  }
  out.push(res.flags.length ? `FLAGS (${res.flags.length}):` : 'no flags');
  for (const f of res.flags) out.push(`  [${f.kind}]${f.pr ? ' #' + f.pr : ''}${f.file ? ' ' + f.file : ''}: ${f.msg}`);
  return out.join('\n');
}

function main(argv) {
  const arg = (name, def) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : def; };
  const dir = path.resolve(arg('--dir', process.cwd()));
  const read = f => { try { return fs.readFileSync(path.join(dir, f), 'utf8'); } catch (e) { return null; } };
  const status = read('handoff/replies/STATUS.md');
  const mergeable = read('handoff/replies/MERGEABLE.md');
  const current = read('handoff/CURRENT.md');
  if (status == null || mergeable == null || current == null) {
    console.error(`loop-reconcile: handoff files not found under ${dir} (needs handoff/replies/STATUS.md, MERGEABLE.md, handoff/CURRENT.md)`);
    return 2;
  }
  // other merge records: VR-STATUS and the word-for-word archives of MERGEABLE, CURRENT and VR-STATUS
  const extra = ['handoff/replies/VR-STATUS.md'];
  try {
    for (const f of fs.readdirSync(path.join(dir, 'handoff/archive'))) {
      if (/^(MERGEABLE|CURRENT|VR-STATUS)-.*\.md$/.test(f)) extra.push('handoff/archive/' + f);
    }
  } catch (e) { /* no archive folder */ }
  const records = extra.map(read).filter(Boolean).join('\n');
  let api = null;
  if (!argv.includes('--no-github')) api = ghApi(arg('--repo', null) || repoFromOrigin(dir));
  let res;
  try {
    res = reconcile({ status, mergeable, current, records, api, days: Number(arg('--days', 3)) });
  } catch (e) {
    console.error(`loop-reconcile: could not run: ${e.message || e}`);
    return 2;
  }
  console.log(format(res));
  const j = arg('--json', null);
  if (j) fs.writeFileSync(j, JSON.stringify(res, null, 2));
  return res.flags.length ? 1 : 0;
}

module.exports = { sections, bullets, prNumbers, primaryPrs, shas, saysDone, saysStillRunning, answeredCount, summariseChecks, reconcile, format };
if (require.main === module) process.exitCode = main(process.argv.slice(2));
