import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PORTAL_MESSAGE_SEED_IDS } from '../src/beta/chat/betaPortalStore.ts';

test('portal message seeds are stable per client', () => {
  assert.deepEqual(PORTAL_MESSAGE_SEED_IDS, [
    'seed-joshua-out-1',
    'seed-joshua-out-2',
    'seed-joshua-in-1',
    'seed-buyer-out-1',
    'seed-buyer-out-2',
    'seed-buyer-in-1',
  ]);
});