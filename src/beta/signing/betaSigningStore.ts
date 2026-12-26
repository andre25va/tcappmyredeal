import React from 'react';
import { DEAL_2400_ID, deal2400 } from '../data/deals/deal2400';

/** Mirrors production contract_submissions fields — beta localStorage only. */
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

const STORAGE_KEY = 'tc-beta-contract-submissions';

const FHA_DEFAULT: BetaContractSubmission = {
  id: BETA_FHA_JOSHUA_SUBMISSION_ID,
  dealId: DEAL_2400_ID,
  clientKey: 'joshua',
  title: 'FHA Amendatory',
  signUrl: deal2400.sellerPortalSignUrl,
  status: 'submitted',
  sent_at: '2026-12-23T14:00:00.000Z',
  signed_at: null,
};

function readAll(): BetaContractSubmission[] {
  if (typeof localStorage === 'undefined') return [FHA_DEFAULT];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [FHA_DEFAULT];
    const parsed = JSON.parse(raw) as BetaContractSubmission[];
    const fha = parsed.find((s) => s.id === BETA_FHA_JOSHUA_SUBMISSION_ID);
    if (!fha) return [...parsed, FHA_DEFAULT];
    return parsed;
  } catch {
    return [FHA_DEFAULT];
  }
}

function writeAll(rows: BetaContractSubmission[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('tc-beta-signing-update'));
  }
}

export function getJoshuaFhaSubmission(): BetaContractSubmission {
  const rows = readAll();
  return rows.find((s) => s.id === BETA_FHA_JOSHUA_SUBMISSION_ID) ?? FHA_DEFAULT;
}

export function markJoshuaFhaSigned(signedAt?: string) {
  const at = signedAt ?? new Date().toISOString();
  const rows = readAll().map((s) =>
    s.id === BETA_FHA_JOSHUA_SUBMISSION_ID
      ? { ...s, status: 'signed' as const, signed_at: at }
      : s,
  );
  writeAll(rows);
}

export function resetJoshuaFhaToUnsigned() {
  writeAll(readAll().map((s) => (s.id === BETA_FHA_JOSHUA_SUBMISSION_ID ? { ...FHA_DEFAULT } : s)));
}

export function useBetaSigningRevision(): number {
  const [rev, setRev] = React.useState(0);
  React.useEffect(() => {
    const bump = () => setRev((r) => r + 1);
    window.addEventListener('tc-beta-signing-update', bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('tc-beta-signing-update', bump);
      window.removeEventListener('storage', bump);
    };
  }, []);
  return rev;
}

export function formatSigningDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}