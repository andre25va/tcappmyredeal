/** 2400 N 38th St sale contract versions — all kept on the record. */

export type ContractVersionId = 'original' | 'revised' | 'executed';

export interface ContractVersion2400 {
  id: ContractVersionId;
  route: string;
  pdf: string;
  /** Record row title */
  recordTitle: string;
  /** Short plain version line (record detail + PDF page) */
  versionLabel: string;
  pageHeading: string;
  metaLine: string;
}

const ROUTE_BASE = '/beta/contract';

export const CONTRACT_2400_VERSIONS: Record<ContractVersionId, ContractVersion2400> = {
  original: {
    id: 'original',
    route: `${ROUTE_BASE}/original`,
    pdf: '/beta/pdfs/2400-N-38th-Contract-Original-Offer-Dec15.pdf',
    recordTitle: 'Sale contract',
    versionLabel: 'Original offer · Dec 15 · buyers signed Dec 14',
    pageHeading: 'Sale contract',
    metaLine: 'Original offer · Dotloop dtlp.us/6yZB-3bsm-FGqz',
  },
  revised: {
    id: 'revised',
    route: `${ROUTE_BASE}/revised`,
    pdf: '/beta/pdfs/2400-N-38th-Contract-Revised-Offer-Dec16.pdf',
    recordTitle: 'Sale contract',
    versionLabel: 'Revised offer · Dec 16 · before seller signed',
    pageHeading: 'Sale contract',
    metaLine: 'Revised offer · Dotloop dtlp.us/xcXa-DlW9-0Rcb · no seller signature yet',
  },
  executed: {
    id: 'executed',
    route: `${ROUTE_BASE}/executed`,
    pdf: '/beta/pdfs/2400-N-38th-Executed-Contract.pdf',
    recordTitle: 'Executed contract',
    versionLabel: 'Executed · seller signed Dec 16, 8:20 PM CST',
    pageHeading: 'Executed contract',
    metaLine: 'Revised offer executed · Dotloop dtlp.us/xcXa-DlW9-0Rcb · dtlp.us/CgGo-uzlY-TZST',
  },
};

/** @deprecated use CONTRACT_2400_VERSIONS.executed.route */
export const EXECUTED_CONTRACT_2400_ROUTE = CONTRACT_2400_VERSIONS.executed.route;
export const EXECUTED_CONTRACT_2400_PDF = CONTRACT_2400_VERSIONS.executed.pdf;

export function contractVersionByRoute(pathname: string): ContractVersion2400 | null {
  const hit = Object.values(CONTRACT_2400_VERSIONS).find((v) => v.route === pathname);
  return hit ?? null;
}

export function contractVersionById(id: string | undefined): ContractVersion2400 | null {
  if (!id || !(id in CONTRACT_2400_VERSIONS)) return null;
  return CONTRACT_2400_VERSIONS[id as ContractVersionId];
}