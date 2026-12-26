import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  normalizePortalPhoneDigits,
  pathAllowedForClient,
  portalHomeForClient,
  verifyBetaPortalClientLogin,
} from '../src/beta/auth/betaPortalClientAuth.ts';

test('normalizePortalPhoneDigits accepts 10-digit and +1', () => {
  assert.equal(normalizePortalPhoneDigits('8166793665'), '8166793665');
  assert.equal(normalizePortalPhoneDigits('(816) 679-3665'), '8166793665');
  assert.equal(normalizePortalPhoneDigits('+1 816 679 3665'), '8166793665');
});

test('Joshua beta login opens seller only', () => {
  const a = verifyBetaPortalClientLogin('(816) 679-3665', '1234');
  const b = verifyBetaPortalClientLogin('8166793665', '1234');
  assert.equal(a.ok && a.clientKey, 'joshua');
  assert.equal(b.ok && b.clientKey, 'joshua');
  assert.equal(portalHomeForClient('joshua'), '/beta/portal/joshua');
  assert.equal(pathAllowedForClient('/beta/portal/buyer', 'joshua'), false);
  assert.equal(pathAllowedForClient('/beta/portal/joshua/messages', 'joshua'), true);
});

test('Marco beta login opens seller portal without Joshua routes', () => {
  assert.equal(normalizePortalPhoneDigits('(816) 332-7042'), '8163327042');
  const m = verifyBetaPortalClientLogin('8163327042', '1234');
  assert.equal(m.ok && m.clientKey, 'marco');
  assert.equal(portalHomeForClient('marco'), '/beta/portal/marco');
  assert.equal(pathAllowedForClient('/beta/portal/marco/messages', 'marco'), true);
  assert.equal(pathAllowedForClient('/beta/contacts/seller', 'marco'), true);
  assert.equal(pathAllowedForClient('/beta/portal/joshua', 'marco'), false);
  assert.equal(pathAllowedForClient('/beta/contacts/buyer', 'marco'), false);
});

test('wrong pin fails without revealing which field', () => {
  const r = verifyBetaPortalClientLogin('8166793665', '9999');
  assert.equal(r.ok, false);
  if (!r.ok) assert.match(r.error, /incorrect/i);
});