import type { BetaClientKey } from '../chat/betaPortalStore';

const KEY = 'tc-beta-portal-client';

export function getPortalClientAccess(): BetaClientKey | null {
  if (typeof sessionStorage === 'undefined') return null;
  const v = sessionStorage.getItem(KEY);
  if (v === 'joshua' || v === 'marco' || v === 'buyer') return v;
  return null;
}

export function setPortalClientAccess(client: BetaClientKey) {
  sessionStorage.setItem(KEY, client);
}

export function clearPortalClientAccess() {
  sessionStorage.removeItem(KEY);
}

export function portalUnlockSegment(client: BetaClientKey): 'seller' | 'buyer' {
  return client === 'buyer' ? 'buyer' : 'seller';
}

export function clientKeyFromUnlockSegment(segment: string): BetaClientKey | null {
  if (segment === 'seller') return 'joshua';
  if (segment === 'buyer') return 'buyer';
  return null;
}

export function isSellerPortalClient(client: BetaClientKey): client is 'joshua' | 'marco' {
  return client === 'joshua' || client === 'marco';
}