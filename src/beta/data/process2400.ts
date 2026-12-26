/** @deprecated Listing process lives on the deal file (`deals/deal2400.ts`). */
import { deal2400 } from './deals/deal2400';

export const LISTING_PROCESS_STEPS = deal2400.listingProcessSteps;
export const CURRENT_LISTING_STEP = deal2400.currentListingStep;

export const DEAL_FACTS_2400 = {
  contractDate: 'Dec 16, 2026',
  price: '$255,000',
  financing: deal2400.financingLabel,
  earnest: '$2,550',
  earnestHolder: 'Prime Title',
  earnestReceived: 'Dec 18, 2026',
  skyslopeEmail: deal2400.skyslopeEmail,
  signingFrom: deal2400.signingFromEmail,
  fhaEmailSent: 'Dec 23, 2026',
  inspectionEmailSent: '2026-12-24',
  termiteShared: '2026-12-24',
};