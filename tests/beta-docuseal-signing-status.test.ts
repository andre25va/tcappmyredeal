import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  docusealStatusFromResponse,
  fetchDocusealSubmitterStatus,
  parseSignedDateFromDocusealHtml,
} from '../src/beta/signing/docusealSigningParse.ts';
import { formatSigningDate, signingDateIsoNoonUtc } from '../src/beta/signing/betaSigningStore.ts';

test('parses DocuSeal completed HTML date', () => {
  const html = '<div>Signed on 26 December 2026</div>';
  const iso = parseSignedDateFromDocusealHtml(html);
  assert.ok(iso);
  assert.equal(iso!.slice(0, 10), '2026-12-26');
  assert.equal(iso, '2026-12-26T12:00:00.000Z');
});

test('formatSigningDate shows Dec 26 in America/Cancun for noon UTC anchor', () => {
  const iso = signingDateIsoNoonUtc('2026-12-26T00:00:00.000Z');
  assert.equal(formatSigningDate(iso), 'Dec 26, 2026');
  assert.equal(formatSigningDate('2026-12-26T12:00:00.000Z'), 'Dec 26, 2026');
});

test('docusealStatusFromResponse detects completed redirect', () => {
  const r = docusealStatusFromResponse('https://sign.myredeal.com/s/x/completed', '<html></html>');
  assert.equal(r.status, 'signed');
});

test('2400 Joshua FHA slug reads signed from live DocuSeal public page', { timeout: 20000 }, async () => {
  const r = await fetchDocusealSubmitterStatus('Cq1yTMQWQ2x5qa');
  assert.equal(r.status, 'signed');
  assert.ok(r.signed_at);
  assert.equal(r.signed_at!.slice(0, 10), '2026-12-26');
});