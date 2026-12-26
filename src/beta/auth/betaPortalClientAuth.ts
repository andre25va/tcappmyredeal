import type { BetaClientKey } from '../chat/betaPortalStore';
import { setPortalClientAccess } from './betaPortalAccess';

/** Beta-only mock client credentials — not live DB / not production PINs. */
const BETA_PORTAL_LOGINS: ReadonlyArray<{ phoneDigits: string; pin: string; clientKey: BetaClientKey }> = [
  { phoneDigits: '8166793665', pin: '1234', clientKey: 'joshua' },
];

export function normalizePortalPhoneDigits(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }
  return digits;
}

export function verifyBetaPortalClientLogin(
  phone: string,
  pin: string,
): { ok: true; clientKey: BetaClientKey } | { ok: false; error: string } {
  const digits = normalizePortalPhoneDigits(phone);
  if (digits.length !== 10) {
    return { ok: false, error: 'Please enter a valid 10-digit phone number.' };
  }
  if (!/^\d{4,6}$/.test(pin)) {
    return { ok: false, error: 'Please enter your PIN (4–6 digits).' };
  }
  const match = BETA_PORTAL_LOGINS.find((c) => c.phoneDigits === digits && c.pin === pin);
  if (!match) {
    return { ok: false, error: 'Phone number or PIN is incorrect.' };
  }
  return { ok: true, clientKey: match.clientKey };
}

export function portalHomeForClient(clientKey: BetaClientKey): string {
  return clientKey === 'joshua' ? '/beta/portal/joshua' : '/beta/portal/buyer';
}

export function pathAllowedForClient(pathname: string, clientKey: BetaClientKey): boolean {
  if (clientKey === 'joshua') {
    return (
      pathname.startsWith('/beta/portal/joshua') ||
      pathname === '/beta/contacts/seller' ||
      pathname.startsWith('/beta/portal/joshua/')
    );
  }
  return (
    pathname.startsWith('/beta/portal/buyer') ||
    pathname === '/beta/contacts/buyer' ||
    pathname.startsWith('/beta/portal/buyer/')
  );
}

export function completeBetaPortalLogin(clientKey: BetaClientKey) {
  setPortalClientAccess(clientKey);
}