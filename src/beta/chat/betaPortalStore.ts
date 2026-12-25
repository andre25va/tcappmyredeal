import React from 'react';

/** Beta-only portal messages & requests — localStorage, not live Supabase. */

export const BETA_DEAL_ID = 'beta-deal-2400-n-38th';

export type BetaClientKey = 'joshua' | 'buyer';

export interface BetaPortalAttachment {
  name: string;
  type: string;
  dataUrl: string;
}

export interface BetaPortalMessage {
  id: string;
  dealId: string;
  clientKey: BetaClientKey;
  /** inbound = client → TC (matches production portal-messages) */
  direction: 'inbound' | 'outbound';
  body: string;
  sent_at: string;
  metadata?: { attachments?: BetaPortalAttachment[] };
}

export interface BetaPortalRequest {
  id: string;
  dealId: string;
  clientKey: BetaClientKey;
  request_type: string;
  message: string;
  created_at: string;
}

const MSG_KEY = 'tc-beta-portal-messages';
const REQ_KEY = 'tc-beta-portal-requests';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function listPortalMessages(dealId: string, clientKey: BetaClientKey): BetaPortalMessage[] {
  const all = readJson<BetaPortalMessage[]>(MSG_KEY, []);
  return all
    .filter((m) => m.dealId === dealId && m.clientKey === clientKey)
    .sort((a, b) => a.sent_at.localeCompare(b.sent_at));
}

export function listAllDealMessages(dealId: string): BetaPortalMessage[] {
  const all = readJson<BetaPortalMessage[]>(MSG_KEY, []);
  return all.filter((m) => m.dealId === dealId).sort((a, b) => a.sent_at.localeCompare(b.sent_at));
}

export function appendPortalMessage(msg: Omit<BetaPortalMessage, 'id' | 'sent_at'> & { sent_at?: string }) {
  const all = readJson<BetaPortalMessage[]>(MSG_KEY, []);
  const next: BetaPortalMessage = {
    ...msg,
    id: `bpm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    sent_at: msg.sent_at ?? new Date().toISOString(),
  };
  writeJson(MSG_KEY, [...all, next]);
  window.dispatchEvent(new CustomEvent('tc-beta-portal-update'));
  return next;
}

export function listPortalRequests(dealId: string, clientKey: BetaClientKey): BetaPortalRequest[] {
  const all = readJson<BetaPortalRequest[]>(REQ_KEY, []);
  return all.filter((r) => r.dealId === dealId && r.clientKey === clientKey);
}

export function listAllDealRequests(dealId: string): BetaPortalRequest[] {
  const all = readJson<BetaPortalRequest[]>(REQ_KEY, []);
  return all.filter((r) => r.dealId === dealId);
}

export function appendPortalRequest(
  req: Omit<BetaPortalRequest, 'id' | 'created_at'> & { created_at?: string },
) {
  const all = readJson<BetaPortalRequest[]>(REQ_KEY, []);
  const next: BetaPortalRequest = {
    ...req,
    id: `bpr-${Date.now()}`,
    created_at: req.created_at ?? new Date().toISOString(),
  };
  writeJson(REQ_KEY, [...all, next]);
  window.dispatchEvent(new CustomEvent('tc-beta-portal-update'));
  return next;
}

export function useBetaPortalRevision(): number {
  const [rev, setRev] = React.useState(0);
  React.useEffect(() => {
    const bump = () => setRev((r) => r + 1);
    window.addEventListener('tc-beta-portal-update', bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('tc-beta-portal-update', bump);
      window.removeEventListener('storage', bump);
    };
  }, []);
  return rev;
}