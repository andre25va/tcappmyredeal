import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DEAL_2400_INTEGRITY, deal2400 } from '../src/beta/data/deals/deal2400.ts';

const INTEGRITY_FILE = new URL('../src/beta/data/deals/deal2400-integrity.snapshot.json', import.meta.url);

test('deal 2400 record rows and contract versions are append-only (snapshot)', () => {
  const snapshot = JSON.parse(readFileSync(INTEGRITY_FILE, 'utf8')) as typeof DEAL_2400_INTEGRITY;
  assert.deepEqual(DEAL_2400_INTEGRITY.recordIds, snapshot.recordIds);
  assert.deepEqual(DEAL_2400_INTEGRITY.contractVersionIds, snapshot.contractVersionIds);
  assert.deepEqual(DEAL_2400_INTEGRITY.keyDateSignatures, snapshot.keyDateSignatures);
});

test('each contract version has a positive page count', () => {
  for (const v of deal2400.contractVersions) {
    assert.ok(v.pageCount > 0, v.id);
  }
});