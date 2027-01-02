#!/usr/bin/env node
// Regression test for INDEX/header agreement. The real checkout is read-only;
// the deliberately stale row lives only in a disposable copy.

import assert from 'node:assert/strict';
import {
  cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const wiki = dirname(fileURLToPath(import.meta.url));
const root = dirname(wiki);
const temp = mkdtempSync(join(tmpdir(), 'pistol-wiki-lint-test-'));

try {
  cpSync(wiki, join(temp, 'wiki'), { recursive: true });
  for (const dir of ['spec', 'notes', 'reviews', 'text', 'epics', 'examples']) {
    cpSync(join(root, dir), join(temp, dir), { recursive: true });
  }
  for (const file of [
    'OPEN-PROBLEMS.md', 'README.md', 'AGENTS.md',
    'objective-logic-roadmap.md', 'PHASE-0-PLAN.md', 'PHASE-0-ASSESSMENT.md',
  ]) {
    cpSync(join(root, file), join(temp, file));
  }

  const indexPath = join(temp, 'wiki/INDEX.md');
  const index = readFileSync(indexPath, 'utf8');
  const stale = index.replace(
    '| sourced | source-audited | established (the mathematics); the *reading* is exposition, not a claim | checked | Track H;',
    '| folklore | unverified | conjectural | disputed | Track H;',
  );
  assert.notEqual(stale, index, 'W-0001 control row was not found');
  writeFileSync(indexPath, stale);

  const result = spawnSync(
    process.execPath,
    [join(temp, 'wiki/lint.mjs')],
    { encoding: 'utf8' },
  );
  assert.notEqual(result.status, 0, result.stdout + result.stderr);
  assert.match(
    result.stdout,
    /ERROR INDEX\.md: labels for W-0001 do not exactly match entry headers/,
  );
  console.log('PASS  stale INDEX labels are rejected');

  // Restore clean INDEX.md and test rosetta.md citation + T-cell backing rules.
  writeFileSync(indexPath, index);
  const rosettaPath = join(temp, 'wiki/rosetta.md');
  const rosetta = readFileSync(rosettaPath, 'utf8');
  const badRosetta = rosetta.replace(
    'Multiplicative quadratic norm (`ℝ`, Hurwitz) & trace `1`. T: [W-0040](entries/w-0040-one-summit-cone-luders-fierz-and-glennie.md)',
    'Multiplicative quadratic norm (`ℝ`, Hurwitz) & trace `1`. T: W-9999',
  ).replace(
    'Product rule (`C_min = C_max`, zero entanglement); universal affine `copy` forces finite simplices. T: [W-0037](entries/w-0037-thread-p-markov-luders-petz-and-gks.md), [W-0044](entries/w-0044-classical-interface-and-selection.md)',
    'Product rule. T: [W-0015](entries/w-0015-codomain-ladder-in-the-stems.md)',
  );
  assert.notEqual(badRosetta, rosetta, 'rosetta.md control cells were not found');
  writeFileSync(rosettaPath, badRosetta);

  const rResult = spawnSync(
    process.execPath,
    [join(temp, 'wiki/lint.mjs')],
    { encoding: 'utf8' },
  );
  assert.notEqual(rResult.status, 0, rResult.stdout + rResult.stderr);
  assert.match(rResult.stdout, /ERROR rosetta\.md: cited entry W-9999 does not exist/);
  assert.match(rResult.stdout, /ERROR rosetta\.md: .*T: cell cites only non-audited or disposed entries \(W-0015\)/);
  console.log('PASS  rosetta.md unknown W-IDs and non-audited T: cells are rejected');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
