'use strict';
// node --test tools/test/loop-reconcile.test.js
const test = require('node:test');
const assert = require('node:assert');
const { reconcile, bullets, prNumbers, shas } = require('../loop-reconcile.js');

const STATUS = `# STATUS
**As of:** now

## In progress
- **PR #10** (\`loop/a\` \`aaaaaaaa\`): reviewed, all green.
- **PR #11** (\`loop/b\` \`bbbbbbbb\`): waiting.
- **PR #12** (\`loop/c\` \`cccccccc\`): open.
- (#13 listed until run 21:35, **merged 2026-12-26**.)

## Next
- #99 not looked at here.

## Needs Carter
**Answered 1** x
**Answered 2** y
`;
const MERGEABLE = `# Mergeable
## Mergeable now
- **PR #10** \`aaaaaaaa\` green.
## Waiting to qualify
## Merged
- **#13** live.
`;
const CURRENT = '# Handoff\n- #13 live.\n';

function fakeApi(map) {
  return p => { if (!(p in map)) throw new Error('no fixture ' + p); return map[p]; };
}

test('helpers', () => {
  assert.deepStrictEqual(prNumbers('PR #10 and #297, not #1'), [10, 297]);
  assert.deepStrictEqual(shas('`abcdef12` and `loop/x` and `0123456`'), ['abcdef12', '0123456']);
  assert.strictEqual(bullets('- a\n  b\n- c\n\ntext').length, 2);
});

test('flags merged-but-open, moved head, green-but-running, unrecorded merge', () => {
  const ok = { status: 'completed', conclusion: 'success' };
  const api = fakeApi({
    'pulls/10': { state: 'open', merged_at: null, head: { sha: 'aaaaaaaa1111' } },
    'commits/aaaaaaaa1111/check-runs?per_page=100': { check_runs: [{ name: 'checks', ...ok }, { name: 'lighthouse', status: 'in_progress', conclusion: null }] },
    'actions/runs?head_sha=aaaaaaaa1111&per_page=100': { workflow_runs: [{ name: 'perf', status: 'in_progress', conclusion: null, run_attempt: 2 }] },
    'pulls/11': { state: 'closed', merged_at: '2026-12-27T20:00:00Z', head: { sha: 'bbbbbbbb' } },
    'pulls/12': { state: 'open', merged_at: null, head: { sha: 'dddddddd' } },
    'commits/dddddddd/check-runs?per_page=100': { check_runs: [{ name: 'checks', ...ok }] },
    'actions/runs?head_sha=dddddddd&per_page=100': { workflow_runs: [] },
    'pulls/13': { state: 'closed', merged_at: '2026-12-26T18:46:00Z', head: { sha: 'eeeeeeee' } },
    'pulls?state=closed&sort=updated&direction=desc&per_page=50': [
      { number: 13, merged_at: '2026-12-26T18:46:00Z', title: 'x' },
      { number: 14, merged_at: '2026-12-27T21:00:00Z', title: 'unrecorded one' },
      { number: 15, merged_at: '2026-12-01T21:00:00Z', title: 'too old' },
    ],
  });
  const res = reconcile({ status: STATUS, mergeable: MERGEABLE, current: CURRENT, api, now: new Date('2026-12-27T23:00:00Z') });
  const msgs = res.flags.map(f => `${f.kind}#${f.pr}`);
  assert.ok(msgs.includes('pr-state#11'), 'merged #11 still in progress');
  assert.ok(msgs.includes('pr-state#12'), 'head moved for #12');
  assert.ok(res.flags.some(f => f.pr === 10 && /lighthouse in_progress/.test(f.msg) && /attempt 2/.test(f.msg)), 'green claim vs running check, with attempt');
  assert.ok(msgs.includes('unrecorded#14'));
  assert.ok(!msgs.includes('unrecorded#15'), 'outside the window');
  assert.ok(!msgs.includes('pr-state#13'), 'line says merged');
  assert.ok(!msgs.some(m => m.endsWith('#99')), 'Next is not checked');
});

test('caps', () => {
  const big = '## Needs Carter\n' + Array.from({ length: 11 }, (_, i) => `**Answered ${i}** x`).join('\n') + '\n' + 'x'.repeat(26 * 1024);
  const res = reconcile({ status: big, mergeable: MERGEABLE, current: CURRENT, api: null });
  assert.strictEqual(res.flags.filter(f => f.kind === 'caps').length, 2);
});

test('primaryPrs: bold subject spans only', () => {
  const { primaryPrs } = require('../loop-reconcile.js');
  assert.deepStrictEqual(primaryPrs('- **PR #295 VR** (**stacked on #291**; #12)'), [295]);
  assert.deepStrictEqual(primaryPrs('- **PRs #296** (x) and **#297** (y), on #250'), [296, 297]);
  assert.deepStrictEqual(primaryPrs('- PR #265 (re-synced; #268 **merged 2026-12-26**)'), [265, 268]);
});

test('saysDone: a done-statement about that PR, not the bare words', () => {
  const { saysDone } = require('../loop-reconcile.js');
  // review run 22:49 F1: these say nothing about the PR being done
  assert.strictEqual(saysDone('- **PR #300 ch43** (`09733714`, re-synced by the live session; the live session\'s claim). **Needs:** yes.', 300), false);
  assert.strictEqual(saysDone('- **PR #301** not merged yet; goes on main once #299 is live.', 301), false);
  assert.strictEqual(saysDone('- **PR #291** (`2d454759`): `main` has moved since (#296 live `38f804b0`).', 291), false);
  assert.strictEqual(saysDone('- **PR #12** until live; merge yes ~22:40.', 12), false);
  // these do
  assert.strictEqual(saysDone('- (#268, #272, #273, listed until run 21:35, **merged 2026-12-26 18:46 UTC**)', 272), true);
  assert.strictEqual(saysDone('- **#296, #297, #298: live** (main `eebdd728`)', 297), true);
  assert.strictEqual(saysDone('- **PR #294** **live** `c595eae9`', 294), true);
  assert.strictEqual(saysDone('- **PR #5** closed unmerged (superseded by #6).', 5), true);
  assert.strictEqual(saysDone('- **PR #7**: merged `abc1234` by the live session.', 7), true);
});

test('a merged PR whose bullet only mentions the live session is flagged', () => {
  const api = fakeApi({
    'pulls/300': { state: 'closed', merged_at: '2026-12-27T23:00:00Z', head: { sha: '09733714aaaa' } },
    'pulls?state=closed&sort=updated&direction=desc&per_page=50': [],
  });
  const status = '## In progress\n- **PR #300 ch43** (`09733714`, re-synced by the live session; GitHub all green). **Needs:** Carter\'s yes.\n';
  const res = reconcile({ status, mergeable: '', current: '', api });
  assert.ok(res.flags.some(f => f.kind === 'pr-state' && f.pr === 300 && /merged on GitHub/.test(f.msg)));
});

test('primaryPrs: struck subject spans count too (run 03:33 note: #299 line quoted for #300)', () => {
  const { primaryPrs } = require('../loop-reconcile.js');
  assert.deepStrictEqual(primaryPrs('- ~~PR #299 lively shop v1 + cross-shelf~~ **live** 2026-12-27 23:19 (main `6a3a09d1`, stacked on #300; Lighthouse green)'), [299]);
  assert.deepStrictEqual(primaryPrs('- ~~PR #303 Crown of Thorns V06~~ **live** 2026-12-28 03:04 (main `ab3f3ada`)'), [303]);
  assert.deepStrictEqual(primaryPrs('- ~~#268~~ and **#272** merged'), [268, 272]);
});

test('a check the line says is still running is not a false green; a red one always is', () => {
  const { saysStillRunning } = require('../loop-reconcile.js');
  const lh = { name: 'lighthouse', status: 'in_progress', conclusion: null };
  const lhRun = { name: 'run:Lighthouse (mobile performance)', status: 'in_progress', conclusion: null };
  const line = '- **PR #304** (`e8e26aba`): local green; GitHub 7 of 8 green, Lighthouse in progress at 03:37.';
  assert.strictEqual(saysStillRunning(line, lh), true);
  assert.strictEqual(saysStillRunning(line, lhRun), true);
  assert.strictEqual(saysStillRunning('- **PR #304** (`e8e26aba`): all green.', lh), false);
  assert.strictEqual(saysStillRunning(line, { name: 'lighthouse', status: 'completed', conclusion: 'failure' }), false);
  assert.strictEqual(saysStillRunning('- **PR #1**: verify running; all green.', lh), false, 'another check named');
  // Review run 03:46: the check name is a whole word, not a substring.
  assert.strictEqual(saysStillRunning('- **PR #9**: all green; the latest Lighthouse still running.', { name: 'test', status: 'in_progress' }), false, '"latest" is not "test"');
  assert.strictEqual(saysStillRunning('- **PR #9**: all green; the safeguard step still running.', { name: 'guard', status: 'queued' }), false, '"safeguard" is not "guard"');
  assert.strictEqual(saysStillRunning('- **PR #9**: all green; test still running.', { name: 'test', status: 'in_progress' }), true, 'the word itself still counts');

  const ok = { status: 'completed', conclusion: 'success' };
  const api = fakeApi({
    'pulls/304': { state: 'open', merged_at: null, head: { sha: 'e8e26aba99' } },
    'commits/e8e26aba99/check-runs?per_page=100': { check_runs: [{ name: 'checks', ...ok }, lh] },
    'actions/runs?head_sha=e8e26aba99&per_page=100': { workflow_runs: [{ name: 'Lighthouse (mobile performance)', status: 'in_progress', conclusion: null, run_attempt: 1 }] },
    'pulls/299': { state: 'closed', merged_at: '2026-12-27T23:19:05Z', head: { sha: '6a3a09d1' } },
    'pulls?state=closed&sort=updated&direction=desc&per_page=50': [],
  });
  const status = '## In progress\n' + line + '\n- ~~PR #299 lively shop~~ **live** 2026-12-27 23:19 (main `6a3a09d1`, stacked on #300).\n';
  const res = reconcile({ status, mergeable: '', current: '', api });
  assert.deepStrictEqual(res.flags, [], 'no flags: #304 says Lighthouse is running, #300 is context');
});
