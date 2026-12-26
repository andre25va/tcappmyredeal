import type { Deal } from '../../../types';
import {
  formatKeyDateShort,
  formatRecordDate,
  formatTimelineWhen,
  formatWeekdayShort,
  isoSortKey,
} from '../betaDates';
import { formatSigningDate } from '../../signing/betaSigningStore';
import { getBetaDeal } from './index';
import type { BetaDealFile, DealChecklistItem, DealContractVersion, DealKeyDate, DealRecordRow } from './types';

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
  /** Seller signature document still unsigned — show micro-header on this row only */
  awaitingSignature?: boolean;
}

export interface KeyDateRow {
  dateIso: string;
  date: string;
  dow: string;
  title: string;
  detail: string;
  note?: string;
  pills: DealKeyDate['pills'];
}

export interface DealRecordItem {
  id: string;
  date: string;
  title: string;
  detail?: string;
  href?: string;
  route?: string;
}

export interface ContractVersionView extends DealContractVersion {
  route: string;
}

const ROUTE_CONTRACT_BASE = '/beta/contract';

export function contractRouteFor(dealId: string, versionId: string): string {
  return `${ROUTE_CONTRACT_BASE}/${versionId}`;
}

export function contractVersionView(deal: BetaDealFile, versionId: string): ContractVersionView | null {
  const v = deal.contractVersions.find((c) => c.id === versionId);
  if (!v) return null;
  return { ...v, route: contractRouteFor(deal.id, v.id) };
}

export function contractVersionByRoute(deal: BetaDealFile, pathname: string): ContractVersionView | null {
  const suffix = pathname.replace(`${ROUTE_CONTRACT_BASE}/`, '');
  return contractVersionView(deal, suffix);
}

export function contractPageImageUrls(doc: DealContractVersion): string[] {
  return Array.from({ length: doc.pageCount }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return `${doc.pageImagesBase}-${n}.png`;
  });
}

function executedRoute(deal: BetaDealFile): string {
  const ex = deal.contractVersions.find((v) => v.id === 'executed');
  return ex ? contractRouteFor(deal.id, ex.id) : contractRouteFor(deal.id, 'executed');
}

function keyDatePillsToDot(pills: DealKeyDate['pills']): TimelineDot {
  if (pills.includes('done')) return 'done';
  if (pills.includes('now') || pills.includes('unconfirmed')) return 'now';
  return 'future';
}

function timelineTitleForView(row: DealKeyDate, view: 'staff' | 'seller' | 'buyer'): string {
  if (row.title === 'Contract date' && view !== 'staff') return 'Under contract';
  if (view === 'seller' && row.title === 'Seller inspection response') return 'Your inspection response';
  return row.title;
}

function timelineDetailFromKeyDate(row: DealKeyDate): string {
  const parts = [row.detail];
  if (row.pills.includes('unconfirmed')) parts.push('Unconfirmed');
  return parts.join(' · ');
}

function timelineDetailForView(row: DealKeyDate, view: 'staff' | 'seller' | 'buyer'): string {
  if (view === 'buyer' && row.id === 'kd-seller-response') {
    return 'Waiting on seller · due Dec 29';
  }
  if (view === 'seller' && row.id === 'kd-loan') {
    return 'Per contract · Dec 31';
  }
  if (view === 'buyer' && row.id === 'kd-loan') {
    return 'Dec 31 deadline';
  }
  return timelineDetailFromKeyDate(row);
}

export function buildContractDatesTimeline(dealId: string, view: 'staff' | 'seller' | 'buyer'): TimelineItem[] {
  const deal = getBetaDeal(dealId);
  const execRoute = executedRoute(deal);
  return [...deal.keyDates]
    .sort((a, b) => isoSortKey(a.dateIso) - isoSortKey(b.dateIso))
    .map((row) => ({
      when: formatTimelineWhen(row.dateIso),
      title: timelineTitleForView(row, view),
      detail: timelineDetailForView(row, view),
      dot: keyDatePillsToDot(row.pills),
      route: row.linkExecutedContract ? execRoute : undefined,
    }));
}

export function keyDatesForDisplay(dealId: string): KeyDateRow[] {
  const deal = getBetaDeal(dealId);
  return [...deal.keyDates]
    .sort((a, b) => isoSortKey(a.dateIso) - isoSortKey(b.dateIso))
    .map((row) => ({
      dateIso: row.dateIso,
      date: formatKeyDateShort(row.dateIso),
      dow: formatWeekdayShort(row.dateIso),
      title: row.title,
      detail: row.detail,
      note: row.note,
      pills: row.pills,
    }));
}

export function checklistForDisplay(dealId: string, view: 'staff' | 'seller' | 'buyer' = 'staff'): ChecklistItem[] {
  const deal = getBetaDeal(dealId);
  const rows = view === 'buyer' ? deal.buyerChecklist : deal.checklist;
  return rows.map((row) => checklistRowToItem(deal, row));
}

/** Seller portal checklist — merges beta FHA signing state when provided. */
export function sellerPortalChecklistForDisplay(
  dealId: string,
  fhaSignedAt: string | null,
  fhaAwaitingSignature: boolean,
): ChecklistItem[] {
  return checklistForDisplay(dealId, 'seller').map((item) => {
    if (item.title !== 'FHA Amendatory') return item;
    if (fhaSignedAt) {
      return {
        ...item,
        sub: `Signed · ${formatSigningDate(fhaSignedAt)}`,
        when: 'Done',
        status: 'done' as const,
      };
    }
    if (fhaAwaitingSignature) {
      return { ...item, awaitingSignature: true };
    }
    return item;
  });
}

export function checklistPdfForView(dealId: string, view: 'seller' | 'buyer'): string {
  const deal = getBetaDeal(dealId);
  return view === 'buyer' ? deal.buyerChecklistPdf : deal.checklistPdf;
}

function checklistRowToItem(deal: BetaDealFile, row: DealChecklistItem): ChecklistItem {
  return {
    title: row.title,
    sub: row.sub,
    when: row.status === 'now' ? 'Now' : formatTimelineWhen(row.dateIso),
    status: row.status,
    route: row.contractVersionId ? contractRouteFor(deal.id, row.contractVersionId) : undefined,
  };
}

export function recordForDisplay(dealId: string): DealRecordItem[] {
  const deal = getBetaDeal(dealId);
  return deal.record.map((row) => recordRowToItem(deal, row));
}

function recordRowToItem(deal: BetaDealFile, row: DealRecordRow): DealRecordItem {
  return {
    id: row.id,
    date: formatRecordDate(row.dateIso),
    title: row.title,
    detail: row.detail,
    href: row.href,
    route: row.contractVersionId
      ? contractRouteFor(deal.id, row.contractVersionId)
      : row.route,
  };
}

export interface PortalTitleCompany {
  name: string;
  role: string;
  addressLine: string;
  phone: string;
}

export function portalClientStatusFor(dealId: string, view: 'seller' | 'buyer') {
  const deal = getBetaDeal(dealId);
  return deal.portalClientStatus[view];
}

export function titleCompanyForPortal(dealId: string): PortalTitleCompany | null {
  const deal = getBetaDeal(dealId);
  const row = deal.contacts.find((c) => c.name === 'Prime Title & Escrow LLC');
  if (!row) return null;
  const addressLine = row.lines.find((l) => /\d/.test(l) && l.includes(',')) ?? '';
  const phone = row.lines.find((l) => l.startsWith('+')) ?? '';
  return { name: row.name, role: row.role, addressLine, phone };
}

export function contactsForView(dealId: string, view: 'agent' | 'seller' | 'buyer') {
  const deal = getBetaDeal(dealId);
  if (view === 'agent') return deal.contacts;
  if (view === 'seller') return deal.contacts.filter((c) => c.side === 'sell' || c.side === 'shared');
  return deal.contacts.filter((c) => c.side === 'buy' || c.side === 'shared');
}

export function buildMockDealForChat(dealId: string): Deal {
  const deal = getBetaDeal(dealId);
  const now = `${deal.statusAsOfIso}T12:00:00.000Z`;
  return {
    id: `beta-deal-${deal.id}`,
    propertyAddress: deal.address,
    city: deal.city,
    state: deal.state,
    zipCode: deal.zipCode,
    mlsNumber: deal.mlsNumber,
    listPrice: deal.listPrice,
    contractPrice: deal.contractPrice,
    propertyType: 'single-family',
    status: 'due-diligence',
    milestone: 'inspections-due',
    transactionType: 'listing',
    contractDate: deal.keyDates.find((k) => k.id === 'kd-contract')?.dateIso ?? deal.statusAsOfIso,
    closingDate: deal.keyDates.find((k) => k.id === 'kd-closing')?.dateIso ?? '2027-01-05',
    agentId: 'beta-agent-andre',
    agentName: 'Andre Vargas',
    sellerName: 'Joshua Thomas',
    buyerName: 'Sheyla Pacheco Erazo & Damian Santos',
    titleCompanyName: 'Prime Title & Escrow LLC',
    loanOfficerName: 'Hunter Gunther',
    earnestMoney: 2_550,
    notes: 'Beta sample · inspection response.',
    contacts: deal.contacts.map((c, i) => ({
      id: `beta-c-${i}`,
      name: c.name,
      role: 'other' as const,
      email: c.lines.find((l) => l.includes('@')) ?? '',
      phone: c.lines.find((l) => l.startsWith('+')) ?? '',
      inNotificationList: false,
      side: c.side === 'shared' ? 'both' : c.side,
    })),
    tasks: [],
    dueDiligenceChecklist: [],
    complianceChecklist: [],
    documentRequests: [],
    reminders: [],
    activityLog: [],
    participants: [],
    createdAt: now,
    updatedAt: now,
  };
}