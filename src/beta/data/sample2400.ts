/** @deprecated Import from `src/beta/data/deals` and `dealViews` for new code. */
import { deal2400 } from './deals/deal2400';
import { ADMIN_EMAIL, BETA_OTP_CODE, DEFAULT_DEAL_ID } from './deals';
import {
  buildContractDatesTimeline,
  checklistForDisplay,
  contactsForView,
  keyDatesForDisplay,
  type ChecklistItem,
  type TimelineDot,
  type TimelineItem,
} from './deals/dealViews';
import { contractRouteFor } from './deals/dealViews';

export { ADMIN_EMAIL, BETA_OTP_CODE };
export { contactsForView };
export type { ChecklistItem, TimelineDot, TimelineItem };

export const DEAL_ADDRESS = deal2400.address;
export const SKYSLOPE_EMAIL = deal2400.skyslopeEmail;
export const DOTLOOP_FOLDER_EMAIL = deal2400.dotloopFolderEmail;
export const JOSHUA_FHA_SIGNING_URL = deal2400.sellerPortalSignUrl;

export type { DealContact, ContactSide } from './deals/types';
export type { KeyDateRow } from './deals/dealViews';

export const KEY_DATES = keyDatesForDisplay(DEFAULT_DEAL_ID);
export const PORTAL_SELLER_CHECKLIST = checklistForDisplay(DEFAULT_DEAL_ID, 'seller');
export const PORTAL_BUYER_CHECKLIST = checklistForDisplay(DEFAULT_DEAL_ID, 'buyer');
/** @deprecated use PORTAL_SELLER_CHECKLIST */
export const PORTAL_CHECKLIST = PORTAL_SELLER_CHECKLIST;
export const SELLER_CHECKLIST_PDF = deal2400.checklistPdf;
export const BUYER_CHECKLIST_PDF = deal2400.buyerChecklistPdf;
/** @deprecated use SELLER_CHECKLIST_PDF */
export const CHECKLIST_PDF = SELLER_CHECKLIST_PDF;
export const STAFF_CONTRACT_TIMELINE = buildContractDatesTimeline(DEFAULT_DEAL_ID, 'staff');
export const PORTAL_TIMELINE = buildContractDatesTimeline(DEFAULT_DEAL_ID, 'seller');
export const PORTAL_BUYER_TIMELINE = buildContractDatesTimeline(DEFAULT_DEAL_ID, 'buyer');

export const EXECUTED_CONTRACT_2400_ROUTE = contractRouteFor(DEFAULT_DEAL_ID, 'executed');
export const EXECUTED_CONTRACT_2400_PDF = deal2400.contractVersions.find((v) => v.id === 'executed')!.pdf;
export type ContractVersionId = string;