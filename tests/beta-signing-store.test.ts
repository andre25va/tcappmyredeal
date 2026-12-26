import assert from 'node:assert/strict';
import { test } from 'node:test';

// Node has no localStorage — test pure helpers via dynamic import would still need mock.
// Test mark/reset logic with a minimal in-memory shim.
test('beta FHA submission defaults to submitted without signed_at', async () => {
  const g = globalThis as typeof globalThis & { localStorage?: Storage };
  const mem = new Map<string, string>();
  g.localStorage = {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => {
      mem.set(k, v);
    },
    removeItem: (k) => mem.delete(k),
    clear: () => mem.clear(),
    key: () => null,
    length: 0,
  };
  const { getJoshuaFhaSubmission, markJoshuaFhaSigned, resetJoshuaFhaToUnsigned } = await import(
    '../src/beta/signing/betaSigningStore.ts'
  );
  const initial = getJoshuaFhaSubmission();
  assert.equal(initial.status, 'submitted');
  assert.equal(initial.signed_at, null);
  markJoshuaFhaSigned('2026-12-26T15:00:00.000Z');
  const signed = getJoshuaFhaSubmission();
  assert.equal(signed.status, 'signed');
  assert.equal(signed.signed_at, '2026-12-26T15:00:00.000Z');
  resetJoshuaFhaToUnsigned();
  assert.equal(getJoshuaFhaSubmission().signed_at, null);
  delete g.localStorage;
});