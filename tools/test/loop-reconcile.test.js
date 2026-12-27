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
