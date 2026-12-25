import { EXECUTED_CONTRACT_2400_ROUTE } from './contracts2400';
import type { TimelineItem } from './sample2400';

/** Listing-side flow rebuilt from 2400 N 38th emails. */
export const LISTING_PROCESS_STEPS: { n: number; short: string; detail: string }[] = [
  { n: 1, short: 'Listing setup', detail: 'Seller disclosure, lead paint, agency, cyber, ERTS in Dotloop. Seller signs.' },
  { n: 2, short: 'SkySlope listing', detail: 'Listing checklist in SkySlope.' },
  { n: 3, short: 'On market', detail: 'Showings, feedback, market updates. Price changes via Change Form in Dotloop.' },
  { n: 4, short: 'Offer in', detail: 'Buyer agent Dotloop share forwarded to seller.' },
  { n: 5, short: 'Counter', detail: 'Revised offer or counter same pattern.' },
  { n: 6, short: 'Accepted', detail: 'Files in loop, everyone signed, packet to buyer agent. Under contract starts.' },
  { n: 7, short: 'Buyer TC intro', detail: 'Key dates email. Title opened; title asks for contract and seller disclosure.' },
  { n: 8, short: 'Earnest money', detail: 'Title sends earnest money receipt.' },
  { n: 9, short: 'SkySlope file', detail: `Executed packet filed to ${'N38thSt2400@skyslope.com'}.` },
  { n: 10, short: 'Inspection', detail: 'Reports, Inspection Notice, repair amendment forwarded to seller.' },
  { n: 11, short: 'Seller response', detail: 'Short response list, then written counter. On 2400 list drafted; no sent email in file.' },
  { n: 12, short: 'Lender docs', detail: 'Signing request with explanation — FHA Amendatory on 2400.' },
  { n: 13, short: 'Backups', detail: 'Backup offers forwarded while listing shows for backups.' },
  { n: 14, short: 'Ahead', detail: 'Appraisal, title commitment, loan approval, settlement, walkthrough, closing.' },
];

/** Dec 25, 2026 — inspection response / lender docs. */
export const CURRENT_LISTING_STEP = 11;

export const DEAL_FACTS_2400 = {
  contractDate: 'Dec 16, 2026',
  price: '$255,000',
  financing: 'FHA',
  earnest: '$2,550',
  earnestHolder: 'Prime Title',
  earnestReceived: 'Dec 18, 2026',
  skyslopeEmail: 'N38thSt2400@skyslope.com',
  signingFrom: 'info@andrevargasteam.com',
  fhaEmailSent: 'Dec 23, 2026',
  inspectionEmailSent: 'Dec 24, 2026',
  termiteShared: 'Dec 24, 2026',
};

/** Staff / agent timeline (listing side). */
export const STAFF_TIMELINE: TimelineItem[] = [
  { when: 'Earlier', title: 'Listing & on market', detail: 'Dotloop listing docs signed', dot: 'done' },
  {
    when: 'Dec 16',
    title: 'Contract accepted',
    detail: '$255,000 · FHA · executed contract PDF',
    dot: 'done',
    route: EXECUTED_CONTRACT_2400_ROUTE,
  },
  { when: 'Dec 17–18', title: 'Title & earnest money', detail: 'Prime Title · $2,550 received Dec 18', dot: 'done' },
  { when: 'Dec 18', title: 'SkySlope packet filed', detail: DEAL_FACTS_2400.skyslopeEmail, dot: 'done' },
  { when: 'Dec 23', title: 'FHA signing email sent', detail: `From ${DEAL_FACTS_2400.signingFrom}`, dot: 'done' },
  { when: 'Dec 23–24', title: 'Inspection package to seller', detail: 'Reports + notice + termite Dec 24', dot: 'done' },
  { when: 'Now', title: 'Seller inspection response', detail: 'Review list drafted', dot: 'now' },
  { when: 'Next', title: 'Lender & FHA signatures', detail: 'FHA amendatory outstanding', dot: 'next' },
  { when: 'Ahead', title: 'Appraisal · title · close', detail: 'Appraisal due Dec 29 · close Jan 5, 2027', dot: 'future' },
];