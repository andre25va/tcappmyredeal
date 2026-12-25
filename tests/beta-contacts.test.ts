import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_CONTACTS, contactsForView } from '../src/beta/data/sample2400.ts';

test('contactsForView agent sees everyone', () => {
  assert.equal(contactsForView('agent').length, ALL_CONTACTS.length);
});

test('contactsForView seller sees sell and shared only', () => {
  const list = contactsForView('seller');
  assert.ok(list.every((c) => c.side === 'sell' || c.side === 'shared'));
  assert.ok(!list.some((c) => c.side === 'buy'));
});

test('contactsForView buyer sees buy and shared only', () => {
  const list = contactsForView('buyer');
  assert.ok(list.every((c) => c.side === 'buy' || c.side === 'shared'));
  assert.ok(!list.some((c) => c.side === 'sell'));
});