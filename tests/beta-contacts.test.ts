import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_DEAL_ID } from '../src/beta/data/deals/index.ts';
import { contactsForView } from '../src/beta/data/deals/dealViews.ts';
import { deal2400 } from '../src/beta/data/deals/deal2400.ts';

test('contactsForView agent sees everyone', () => {
  assert.equal(contactsForView(DEFAULT_DEAL_ID, 'agent').length, deal2400.contacts.length);
});

test('contactsForView seller sees sell and shared only', () => {
  const list = contactsForView(DEFAULT_DEAL_ID, 'seller');
  assert.ok(list.every((c) => c.side === 'sell' || c.side === 'shared'));
  assert.ok(!list.some((c) => c.side === 'buy'));
  assert.ok(list.some((c) => c.name === 'Marco Bermudez'));
});

test('contactsForView buyer sees buy and shared only', () => {
  const list = contactsForView(DEFAULT_DEAL_ID, 'buyer');
  assert.ok(list.every((c) => c.side === 'buy' || c.side === 'shared'));
  assert.ok(!list.some((c) => c.side === 'sell'));
});