import React from 'react';

/** Beta-only portal messages & requests — localStorage, not live Supabase. */

export const BETA_DEAL_ID = 'beta-deal-2400-n-38th';

export type BetaClientKey = 'joshua' | 'marco' | 'buyer';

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
  /** Seeded demo thread — not a real client message */
  isSample?: boolean;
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
const SEED_FLAG_KEY = 'tc-beta-portal-seeds-v1';

const PORTAL_MESSAGE_SEEDS: BetaPortalMessage[] = [
  {
    id: 'seed-joshua-out-1',
    dealId: BETA_DEAL_ID,
    clientKey: 'joshua',
    direction: 'outbound',
    body: 'Inspection reports and notice are in your email. When you have a minute, we can walk through your response list.',
    sent_at: '2026-12-24T17:10:00.000Z',
    isSample: true,
  },
  {
    id: 'seed-joshua-out-2',
    dealId: BETA_DEAL_ID,
    clientKey: 'joshua',
    direction: 'outbound',
    body: 'FHA Amendatory — use the Sign button on your portal home when you are ready. Same link as the Dec 23 email.',
    sent_at: '2026-12-23T14:05:00.000Z',
    isSample: true,
  },
  {
    id: 'seed-joshua-in-1',
    dealId: BETA_DEAL_ID,
    clientKey: 'joshua',
    direction: 'inbound',
    body: 'Got the inspection packet. Working through the list — will message if I have questions.',
    sent_at: '2026-12-24T20:15:00.000Z',
    isSample: true,
  },
  {
    id: 'seed-buyer-out-1',
    dealId: BETA_DEAL_ID,
    clientKey: 'buyer',
    direction: 'outbound',
    body: 'Inspection period ended Dec 24. Sellers have until Dec 29 to respond in writing. I will update you when we hear back.',
    sent_at: '2026-12-24T18:00:00.000Z',
    isSample: true,
  },
  {
    id: 'seed-buyer-out-2',
    dealId: BETA_DEAL_ID,
    clientKey: 'buyer',
    direction: 'outbound',
    body: 'Appraisal is ordered — due Dec 29 per contract. Closing remains Jan 5, 2027.',
    sent_at: '2026-12-22T16:30:00.000Z',
    isSample: true,
  },
  {
    id: 'seed-buyer-in-1',
    dealId: BETA_DEAL_ID,
    clientKey: 'buyer',
    direction: 'inbound',
    body: 'Thanks for the update. We will wait to hear from the seller.',
    sent_at: '2026-12-24T19:40:00.000Z',
    isSample: true,
  },
];

export function isPortalMessageSeed(msg: BetaPortalMessage): boolean {
  return msg.isSample === true || msg.id.startsWith('seed-');
}

export function listClientInboundMessages(dealId: string): BetaPortalMessage[] {
  return listAllDealMessages(dealId).filter((m) => m.direction === 'inbound' && !isPortalMessageSeed(m));
}

/** For tests — seed ids must remain stable. */
export const PORTAL_MESSAGE_SEED_IDS = PORTAL_MESSAGE_SEEDS.map((m) => m.id);

function ensurePortalMessageSeeds() {
  if (typeof localStorage === 'undefined') return;
  if (localStorage.getItem(SEED_FLAG_KEY) === '1') return;
  const all = readJson<BetaPortalMessage[]>(MSG_KEY, []);
  const ids = new Set(all.map((m) => m.id));
  const merged = [...all];
  for (const seed of PORTAL_MESSAGE_SEEDS) {
    if (!ids.has(seed.id)) merged.push(seed);
  }
  writeJson(MSG_KEY, merged);
  localStorage.setItem(SEED_FLAG_KEY, '1');
}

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
  ensurePortalMessageSeeds();
  const all = readJson<BetaPortalMessage[]>(MSG_KEY, []);
  return all
    .filter((m) => m.dealId === dealId && m.clientKey === clientKey)
    .sort((a, b) => a.sent_at.localeCompare(b.sent_at));
}

export function listAllDealMessages(dealId: string): BetaPortalMessage[] {
  ensurePortalMessageSeeds();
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