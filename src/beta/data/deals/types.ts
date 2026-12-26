export type ContactSide = 'sell' | 'buy' | 'shared';

export interface DealContact {
  name: string;
  side: ContactSide;
  role: string;
  lines: string[];
}

export type KeyDatePill = 'done' | 'now' | 'unconfirmed';

export interface DealKeyDate {
  id: string;
  dateIso: string;
  title: string;
  detail: string;
  note?: string;
  pills: KeyDatePill[];
  /** Opens executed contract from timeline / key dates */
  linkExecutedContract?: boolean;
}

export interface DealChecklistItem {
  id: string;
  title: string;
  sub: string;
  dateIso: string;
  status: 'done' | 'now' | 'pending';
  contractVersionId?: string;
}

export interface DealRecordRow {
  id: string;
  dateIso: string;
  title: string;
  detail?: string;
  href?: string;
  /** In-app route segment (legacy /beta/... or deal-scoped) */
  route?: string;
  contractVersionId?: string;
}

export interface DealContractVersion {
  id: string;
  pageCount: number;
  pdf: string;
  pageImagesBase: string;
  recordTitle: string;
  versionLabel: string;
  pageHeading: string;
  metaLine: string;
}

export interface ListingProcessStep {
  n: number;
  short: string;
  detail: string;
}

/** Client portal home — per side, not shared across seller/buyer copy */
export interface PortalClientStatus {
  statusTitle: string;
  statusDetail: string;
  statusMore?: string;
  tone?: 'warm' | 'cool';
}

export interface BetaDealFile {
  id: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  mlsNumber: string;
  listPrice: number;
  contractPrice: number;
  financingLabel: string;
  statusAsOfIso: string;
  skyslopeEmail: string;
  dotloopFolderEmail: string;
  signingFromEmail: string;
  sellerPortalSignUrl: string;
  /** Seller client checklist PDF */
  checklistPdf: string;
  buyerChecklistPdf: string;
  currentListingStep: number;
  listingProcessSteps: ListingProcessStep[];
  contractVersions: DealContractVersion[];
  keyDates: DealKeyDate[];
  record: DealRecordRow[];
  /** Seller portal + staff checklist */
  checklist: DealChecklistItem[];
  buyerChecklist: DealChecklistItem[];
  contacts: DealContact[];
  portalClientStatus: { seller: PortalClientStatus; buyer: PortalClientStatus };
}