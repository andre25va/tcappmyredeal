import { EXECUTED_CONTRACT_2400_ROUTE } from './contracts2400';

export const DEAL_ADDRESS = '2400 N 38th St';
export const SKYSLOPE_EMAIL = 'N38thSt2400@skyslope.com';
/** Offer loop upload address from Dec 16, 2026 sent mail (info@). */
export const DOTLOOP_FOLDER_EMAIL =
  'loop-2400N38thStKansasCit-offer-d3c99846-ceaa-43ce-8ca1-bcfb7f2b127az480292009@upload.dotloop.com';
export const ADMIN_EMAIL = 'tc@myredeal.com';
export const BETA_OTP_CODE = '482913';

/** Joshua seller FHA Amendatory · from Dec 23 signing email (seller link only). */
export const JOSHUA_FHA_SIGNING_URL = 'https://sign.myredeal.com/s/Cq1yTMQWQ2x5qa';

export { EXECUTED_CONTRACT_2400_PDF, EXECUTED_CONTRACT_2400_ROUTE } from './contracts2400';
export type { ContractVersionId } from './contracts2400';

export type ContactSide = 'sell' | 'buy' | 'shared';

export interface DealContact {
  name: string;
  side: ContactSide;
  role: string;
  lines: string[];
}

export const ALL_CONTACTS: DealContact[] = [
  {
    name: 'Joshua Thomas',
    side: 'sell',
    role: 'Seller · Resolute Properties LLC',
    lines: ['jthomas@propertiesresolute.com', 'Phone: Not on file'],
  },
  {
    name: 'Andre Vargas',
    side: 'sell',
    role: 'Listing agent · Realty of America',
    lines: ['Listing agent +13129989898', 'Brokerage +18168125818', 'info@andrevargasteam.com'],
  },
  {
    name: 'Genesis Molina',
    side: 'sell',
    role: 'Co-listing agent · Realty of America',
    lines: ['rewithgenesis@gmail.com', '+19133881265'],
  },
  {
    name: 'Sheyla Pacheco Erazo',
    side: 'buy',
    role: 'Buyer',
    lines: ['Email: Not on file', 'Phone: Not on file'],
  },
  {
    name: 'Damian Santos',
    side: 'buy',
    role: 'Buyer',
    lines: ['Email: Not on file', 'Phone: Not on file'],
  },
  {
    name: 'Ayanna Alvarez',
    side: 'buy',
    role: 'Buyer agent · VIVE In KC Team, eXp Realty LLC',
    lines: ['Buyer agent +19132800319', 'Brokerage +19134516767', 'ayanna.alvarez@exprealty.com'],
  },
  {
    name: 'Transaction coordinator',
    side: 'shared',
    role: 'Admin account for the TC app',
    lines: [ADMIN_EMAIL, 'Phone: Not on file'],
  },
  {
    name: 'Prime Title & Escrow LLC',
    side: 'shared',
    role: 'Title and escrow · holds the earnest money',
    lines: [
      '7304 W 130th St, Suite 105, Overland Park, KS 66213',
      '+19133428183',
      'Escrow officer: Not on file',
    ],
  },
  {
    name: 'Hunter Gunther',
    side: 'shared',
    role: 'Lender · Flat Branch Home Loans',
    lines: ['+17859172447', 'hunterg@fbhl.com'],
  },
];

/** Proposed client split — easy to change. */
export function contactsForView(view: 'agent' | 'seller' | 'buyer'): DealContact[] {
  if (view === 'agent') return ALL_CONTACTS;
  if (view === 'seller') return ALL_CONTACTS.filter((c) => c.side === 'sell' || c.side === 'shared');
  return ALL_CONTACTS.filter((c) => c.side === 'buy' || c.side === 'shared');
}

export type TimelineDot = 'done' | 'now' | 'next' | 'future';

export interface TimelineItem {
  when: string;
  title: string;
  detail?: string;
  dot: TimelineDot;
  route?: string;
}

export interface ChecklistItem {
  title: string;
  sub: string;
  when: string;
  status: 'done' | 'now' | 'pending';
  route?: string;
}

export const PORTAL_CHECKLIST: ChecklistItem[] = [
  {
    title: 'Contract executed',
    sub: 'Both sides',
    when: 'Dec 16',
    status: 'done',
    route: EXECUTED_CONTRACT_2400_ROUTE,
  },
  { title: 'Earnest money receipt', sub: 'Prime Title', when: 'Dec 18', status: 'done' },
  { title: 'Inspection packet', sub: 'Sent Dec 24', when: 'Dec 24', status: 'done' },
  { title: 'Inspection response', sub: 'Your review', when: 'Now', status: 'now' },
  { title: 'FHA Amendatory', sub: 'Sign · email Dec 23', when: 'Now', status: 'now' },
  { title: 'Appraisal', sub: 'Ordered · due Dec 29', when: 'Dec 29', status: 'pending' },
  { title: 'Closing', sub: 'Title', when: 'Jan 5, 2027', status: 'pending' },
];

export const CHECKLIST_PDF = '/beta/pdfs/2400-N-38th-Client-Checklist-MOCKUP.pdf';

export interface KeyDateRow {
  date: string;
  dow: string;
  title: string;
  detail: string;
  note?: string;
  pills: Array<'done' | 'now' | 'unconfirmed'>;
}

export const KEY_DATES: KeyDateRow[] = [
  {
    date: 'Dec 16',
    dow: 'Wed',
    title: 'Contract date',
    detail: '$255,000 · FHA',
    pills: ['done'],
  },
  {
    date: 'Dec 18',
    dow: 'Fri',
    title: 'Earnest money received',
    detail: '$2,550 · Prime Title',
    pills: ['done'],
  },
  {
    date: 'Dec 19',
    dow: 'Sat',
    title: 'Earnest money due',
    detail: 'Contract deadline',
    pills: ['done'],
  },
  {
    date: 'Dec 24',
    dow: 'Thu',
    title: 'Inspection period ended',
    detail: 'Notice back Dec 24 · 10-day date Dec 26',
    pills: ['done'],
  },
  {
    date: 'Dec 29',
    dow: 'Tue',
    title: 'Seller inspection response',
    detail: '5 days from notice · list drafted · not emailed',
    pills: ['now'],
  },
  {
    date: 'Dec 29',
    dow: 'Tue',
    title: 'Appraisal due',
    detail: 'Ordered · expected Dec 29',
    pills: [],
  },
  {
    date: 'Dec 31',
    dow: 'Thu',
    title: 'Loan approval deadline',
    detail: 'Buyer-side intro',
    pills: [],
  },
  {
    date: 'Jan 5, 2027',
    dow: 'Tue',
    title: 'Closing on or before',
    detail: 'Possession at funding',
    pills: [],
  },
];

const MONTH_SORT: Record<string, number> = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };

function contractDateSortKey(date: string): number {
  const m = date.match(/^([A-Za-z]+)\s+(\d{1,2})(?:,\s*(\d{4}))?$/);
  if (!m) return 9_999_999;
  const mon = MONTH_SORT[m[1]] ?? 0;
  const day = Number(m[2]);
  const year = m[3] ? Number(m[3]) : 2026;
  return year * 10_000 + mon * 100 + day;
}

function keyDatePillsToDot(pills: KeyDateRow['pills']): TimelineDot {
  if (pills.includes('done')) return 'done';
  if (pills.includes('now') || pills.includes('unconfirmed')) return 'now';
  return 'future';
}

function timelineDetailFromKeyDate(row: KeyDateRow): string {
  const parts = [row.detail];
  if (row.pills.includes('unconfirmed')) parts.push('Unconfirmed');
  return parts.join(' · ');
}

function timelineTitleForView(row: KeyDateRow, view: 'staff' | 'seller' | 'buyer'): string {
  if (row.title === 'Contract date' && view !== 'staff') return 'Under contract';
  if (view === 'seller' && row.title === 'Seller inspection response') return 'Your inspection response';
  return row.title;
}

/** Contract-date timeline (from KEY_DATES), sorted chronologically. */
export function buildContractDatesTimeline(view: 'staff' | 'seller' | 'buyer'): TimelineItem[] {
  return KEY_DATES.map((row, index) => ({ row, index }))
    .sort(
      (a, b) =>
        contractDateSortKey(a.row.date) - contractDateSortKey(b.row.date) || a.index - b.index,
    )
    .map(({ row }) => ({
      when: row.date,
      title: timelineTitleForView(row, view),
      detail: timelineDetailFromKeyDate(row),
      dot: keyDatePillsToDot(row.pills),
      route: row.title === 'Contract date' ? EXECUTED_CONTRACT_2400_ROUTE : undefined,
    }));
}

export const STAFF_CONTRACT_TIMELINE = buildContractDatesTimeline('staff');
export const PORTAL_TIMELINE = buildContractDatesTimeline('seller');
export const PORTAL_BUYER_TIMELINE = buildContractDatesTimeline('buyer');