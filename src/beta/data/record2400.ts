import { CONTRACT_2400_VERSIONS } from './contracts2400';

/** Document / contract history for 2400 — from sample emails & process only. */

export interface DealRecordItem {
  id: string;
  date: string;
  title: string;
  detail?: string;
  href?: string;
  route?: string;
}

/** Chronological kept record (nothing replaces an earlier row). */
export const DEAL_RECORD_2400_SEED: DealRecordItem[] = [
  {
    id: 'rec-contract-original',
    date: 'Dec 15, 2026',
    title: CONTRACT_2400_VERSIONS.original.recordTitle,
    detail: `${CONTRACT_2400_VERSIONS.original.versionLabel} · $255,000 · FHA`,
    route: CONTRACT_2400_VERSIONS.original.route,
  },
  {
    id: 'rec-contract-revised',
    date: 'Dec 16, 2026',
    title: CONTRACT_2400_VERSIONS.revised.recordTitle,
    detail: `${CONTRACT_2400_VERSIONS.revised.versionLabel} · $255,000 · FHA`,
    route: CONTRACT_2400_VERSIONS.revised.route,
  },
  {
    id: 'rec-offer-accepted',
    date: 'Dec 16, 2026',
    title: CONTRACT_2400_VERSIONS.executed.recordTitle,
    detail: `${CONTRACT_2400_VERSIONS.executed.versionLabel} · $255,000 · FHA`,
    route: CONTRACT_2400_VERSIONS.executed.route,
  },
  {
    id: 'rec-em-receipt',
    date: 'Dec 18, 2026',
    title: 'Earnest money receipt',
    detail: 'Prime Title · $2,550',
  },
  {
    id: 'rec-skyslope-packet',
    date: 'Dec 18, 2026',
    title: 'Executed packet filed',
    detail: 'SkySlope · N38thSt2400@skyslope.com',
  },
  {
    id: 'rec-fha-sign',
    date: 'Dec 23, 2026',
    title: 'FHA Amendatory',
    detail: 'Signing email to seller',
    route: '/beta/signing-email',
  },
  {
    id: 'rec-inspection-packet',
    date: 'Dec 24, 2026',
    title: 'Inspection package',
    detail: 'Reports · notice · amendment',
    route: '/beta/inspection-sent',
  },
  {
    id: 'rec-inspection-notice',
    date: 'Dec 24, 2026',
    title: 'Inspection Notice',
    href: '/beta/pdfs/forms/Inspection-Notice.pdf',
  },
  {
    id: 'rec-termite',
    date: 'Dec 24, 2026',
    title: 'Termite report',
    detail: 'Dotloop share',
    route: '/beta/dotloop-share',
  },
  {
    id: 'rec-seller-list-draft',
    date: 'Dec 25, 2026',
    title: 'Seller response list',
    detail: 'Draft · not emailed',
    route: '/beta/seller-list',
  },
];