import { deal2400, DEAL_2400_ID } from './deal2400';
import type { BetaDealFile } from './types';

export const DEFAULT_DEAL_ID = DEAL_2400_ID;

export const ADMIN_EMAIL = 'tc@myredeal.com';
export const BETA_OTP_CODE = '482913';

const DEALS: Record<string, BetaDealFile> = {
  [DEAL_2400_ID]: deal2400,
};

export function tryGetBetaDeal(dealId: string): BetaDealFile | null {
  return DEALS[dealId] ?? null;
}

export function getBetaDeal(dealId: string = DEFAULT_DEAL_ID): BetaDealFile {
  const deal = tryGetBetaDeal(dealId);
  if (!deal) throw new Error(`Unknown beta deal: ${dealId}`);
  return deal;
}

export function listBetaDealIds(): string[] {
  return Object.keys(DEALS);
}

/** Deal-scoped staff path; legacy `/beta/transaction` aliases default deal. */
export function dealStaffPath(dealId: string, segment: string): string {
  return `/beta/deals/${dealId}/${segment}`;
}

export function legacyDealPath(segment: string): string {
  return `/beta/${segment}`;
}

export { deal2400, DEAL_2400_ID, DEAL_2400_INTEGRITY } from './deal2400';
export type * from './types';