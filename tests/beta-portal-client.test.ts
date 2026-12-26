import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { deal2400 } from '../src/beta/data/deals/deal2400.ts';
import {
  buildContractDatesTimeline,
  checklistForDisplay,
  titleCompanyForPortal,
} from '../src/beta/data/deals/dealViews.ts';
import { DEFAULT_DEAL_ID } from '../src/beta/data/deals/index.ts';

test('buyer portal checklist has no seller-only actions', () => {
  const titles = checklistForDisplay(DEFAULT_DEAL_ID, 'buyer').map((c) => c.title);
  assert.ok(!titles.some((t) => t === 'FHA Amendatory'));
  assert.ok(!titles.some((t) => t === 'Inspection response' && checklistForDisplay(DEFAULT_DEAL_ID, 'buyer').find((c) => c.title === t)?.sub === 'Your review'));
  const buyerSubs = checklistForDisplay(DEFAULT_DEAL_ID, 'buyer').map((c) => c.sub);
  assert.ok(!buyerSubs.includes('Your review'));
  assert.ok(!buyerSubs.some((s) => s.startsWith('Sign ·')));
});

test('buyer timeline hides staff seller-response wording', () => {
  const row = buildContractDatesTimeline(DEFAULT_DEAL_ID, 'buyer').find((t) => t.title === 'Seller inspection response');
  assert.ok(row);
  assert.ok(!row.detail?.includes('list drafted'));
  assert.ok(row.detail?.includes('Waiting on seller'));
});

test('portal title company comes from deal contacts', () => {
  const t = titleCompanyForPortal(DEFAULT_DEAL_ID);
  assert.ok(t);
  assert.equal(t!.name, 'Prime Title & Escrow LLC');
  assert.match(t!.addressLine, /7304 W 130th St/);
  assert.equal(t!.phone, '+19133428183');
});

test('buyer checklist PDF exists on disk', () => {
  const path = deal2400.buyerChecklistPdf.replace(/^\//, 'public/');
  const buf = readFileSync(path);
  assert.ok(buf.length > 500);
  assert.equal(buf.subarray(0, 4).toString(), '%PDF');
});