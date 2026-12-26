import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DEAL_2400_INTEGRITY, deal2400 } from '../src/beta/data/deals/deal2400.ts';

const INTEGRITY_FILE = new URL('../src/beta/data/deals/deal2400-integrity.snapshot.json', import.meta.url);

/** Pinned in test source so dropping a row cannot pass by editing only the JSON snapshot. */
const PINNED_RECORD_CONTRACT_DIGEST =
  '1e3c8c48b1b139f93953094e8401cdcb269994e918cd7583f1df213a4e5aa729';

function digestRecordAndContracts() {
  return createHash('sha256')
    .update(
      JSON.stringify({
        recordRows: DEAL_2400_INTEGRITY.recordRows,
        contractVersions: DEAL_2400_INTEGRITY.contractVersions,
      }),
    )
    .digest('hex');
}

test('deal 2400 integrity snapshot matches committed deal file', () => {
  const snapshot = JSON.parse(readFileSync(INTEGRITY_FILE, 'utf8')) as typeof DEAL_2400_INTEGRITY;
  assert.deepEqual(DEAL_2400_INTEGRITY.recordIds, snapshot.recordIds);
  assert.deepEqual(DEAL_2400_INTEGRITY.recordRows, snapshot.recordRows);
  assert.deepEqual(DEAL_2400_INTEGRITY.contractVersionIds, snapshot.contractVersionIds);
  assert.deepEqual(DEAL_2400_INTEGRITY.contractVersions, snapshot.contractVersions);
  assert.deepEqual(DEAL_2400_INTEGRITY.keyDateSignatures, snapshot.keyDateSignatures);
  assert.equal(DEAL_2400_INTEGRITY.minRecordRowCount, snapshot.minRecordRowCount);
});

test('deal 2400 record rows are append-only (count and row details)', () => {
  assert.ok(deal2400.record.length >= DEAL_2400_INTEGRITY.minRecordRowCount);
  assert.equal(deal2400.record.length, DEAL_2400_INTEGRITY.recordRows.length);
  for (let i = 0; i < DEAL_2400_INTEGRITY.recordRows.length; i++) {
    const expected = DEAL_2400_INTEGRITY.recordRows[i];
    const row = deal2400.record[i];
    assert.equal(row.id, expected.id);
    assert.equal(row.dateIso, expected.dateIso);
    assert.equal(row.title, expected.title);
    assert.equal(row.detail ?? null, expected.detail);
    assert.equal(row.href ?? null, expected.href);
    assert.equal(row.route ?? null, expected.route);
    assert.equal(row.contractVersionId ?? null, expected.contractVersionId);
  }
});

test('deal 2400 contract version labels and PDFs are frozen', () => {
  assert.equal(deal2400.contractVersions.length, DEAL_2400_INTEGRITY.contractVersions.length);
  for (const expected of DEAL_2400_INTEGRITY.contractVersions) {
    const version = deal2400.contractVersions.find((v) => v.id === expected.id);
    assert.ok(version, expected.id);
    assert.equal(version.pageCount, expected.pageCount);
    assert.equal(version.pdf, expected.pdf);
    assert.equal(version.recordTitle, expected.recordTitle);
    assert.equal(version.versionLabel, expected.versionLabel);
  }
});

test('pinned digest matches record rows and contract versions', () => {
  assert.equal(digestRecordAndContracts(), PINNED_RECORD_CONTRACT_DIGEST);
});

test('each contract version has a positive page count', () => {
  for (const v of deal2400.contractVersions) {
    assert.ok(v.pageCount > 0, v.id);
  }
});