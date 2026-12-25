import { DEAL_RECORD_2400_SEED, type DealRecordItem } from './record2400';

const RECORD_KEY = 'tc-beta-deal-record-2400-append';
const DEALS_KEY = 'tc-beta-deals-append';

export type BetaDealListItem = { id: string; address: string; side: string };

const DEALS_SEED: BetaDealListItem[] = [
  { id: 'beta-deal-2400-n-38th', address: '2400 N 38th St', side: 'Listing · under contract' },
];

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

/** Full document record: seed history + anything appended in beta (append-only). */
export function listDealRecord2400(): DealRecordItem[] {
  const appended = readJson<DealRecordItem[]>(RECORD_KEY, []);
  return [...DEAL_RECORD_2400_SEED, ...appended];
}

/** Add a document row — never removes or replaces earlier items. */
export function appendDealRecord2400(item: Omit<DealRecordItem, 'id'>) {
  const appended = readJson<DealRecordItem[]>(RECORD_KEY, []);
  const next: DealRecordItem = {
    ...item,
    id: `rec-app-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };
  writeJson(RECORD_KEY, [...appended, next]);
  window.dispatchEvent(new CustomEvent('tc-beta-record-update'));
  return next;
}

/** Deals on file — seed + appended; no delete API. */
export function listBetaDeals(): BetaDealListItem[] {
  const appended = readJson<BetaDealListItem[]>(DEALS_KEY, []);
  const ids = new Set(DEALS_SEED.map((d) => d.id));
  const merged = [...DEALS_SEED, ...appended.filter((d) => !ids.has(d.id))];
  return merged;
}

export function appendBetaDeal(deal: BetaDealListItem) {
  const all = listBetaDeals();
  if (all.some((d) => d.id === deal.id)) return;
  const appended = readJson<BetaDealListItem[]>(DEALS_KEY, []);
  writeJson(DEALS_KEY, [...appended, deal]);
  window.dispatchEvent(new CustomEvent('tc-beta-record-update'));
}