import type { Deal } from '../../types';
import { ALL_CONTACTS, DEAL_ADDRESS } from './sample2400';

const now = '2026-12-25T12:00:00.000Z';

/** Sample deal for beta deal-scoped chat — not loaded from live DB. */
export const MOCK_DEAL_2400: Deal = {
  id: 'beta-deal-2400-n-38th',
  propertyAddress: DEAL_ADDRESS,
  city: 'Kansas City',
  state: 'KS',
  zipCode: '66104',
  mlsNumber: '2651575',
  listPrice: 255_000,
  contractPrice: 255_000,
  propertyType: 'single-family',
  status: 'due-diligence',
  milestone: 'inspections-due',
  transactionType: 'listing',
  contractDate: '2026-12-16',
  closingDate: '2027-01-05',
  agentId: 'beta-agent-andre',
  agentName: 'Andre Vargas',
  sellerName: 'Joshua Thomas',
  buyerName: 'Sheyla Pacheco Erazo & Damian Santos',
  titleCompanyName: 'Prime Title & Escrow LLC',
  loanOfficerName: 'Hunter Gunther',
  earnestMoney: 2_550,
  notes: 'Beta sample · inspection response.',
  contacts: ALL_CONTACTS.map((c, i) => ({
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