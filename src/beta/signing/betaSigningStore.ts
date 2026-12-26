import { DEAL_2400_ID, deal2400 } from '../data/deals/deal2400';

/** Mirrors production contract_submissions fields. */
export type BetaSubmissionStatus = 'submitted' | 'signed';

export interface BetaContractSubmission {
  id: string;
  dealId: string;
  clientKey: 'joshua';
  title: string;
  signUrl: string;
  status: BetaSubmissionStatus;
  sent_at: string;
  signed_at: string | null;
}

export const BETA_FHA_JOSHUA_SUBMISSION_ID = 'fha-amendatory-2400-joshua';

export const FHA_JOSHUA_DEFAULT: BetaContractSubmission = {
  id: BETA_FHA_JOSHUA_SUBMISSION_ID,
  dealId: DEAL_2400_ID,
  clientKey: 'joshua',
  title: 'FHA Amendatory',
  signUrl: deal2400.sellerPortalSignUrl,
  status: 'submitted',
  sent_at: '2026-12-23T14:00:00.000Z',
  signed_at: null,
};

/** Deal / portal display timezone (Joshua · 2400 N 38th St). */
export const PORTAL_DISPLAY_TZ = 'America/Cancun';

export function formatSigningDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: PORTAL_DISPLAY_TZ,
  });
}

/** Store signed calendar day at noon UTC so Cancun display matches DocuSeal date. */
export function signingDateIsoNoonUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12, 0, 0)).toISOString();
}