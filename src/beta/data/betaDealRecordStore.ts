import { DEFAULT_DEAL_ID } from './deals';
import { recordForDisplay, type DealRecordItem } from './deals/dealViews';

export type BetaDealListItem = { id: string; address: string; side: string };

const DEALS_SEED: BetaDealListItem[] = [
  { id: 'beta-deal-2400-n-38th', address: '2400 N 38th St', side: 'Listing · under contract' },
];

/** Committed record rows from deal files (append-only in source; no runtime deletes). */
export function listDealRecord2400(dealId: string = DEFAULT_DEAL_ID): DealRecordItem[] {
  return recordForDisplay(dealId);
}

export function listBetaDeals(): BetaDealListItem[] {
  return [...DEALS_SEED];
}