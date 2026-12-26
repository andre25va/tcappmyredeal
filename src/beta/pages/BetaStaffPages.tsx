import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatRecordDate, formatStatusAsOf, formatTodayHeading } from '../data/betaDates';
import { dealStaffPath, DEFAULT_DEAL_ID, getBetaDeal, legacyDealPath, tryGetBetaDeal } from '../data/deals';
import {
  buildContractDatesTimeline,
  checklistForDisplay,
  contactsForView,
  keyDatesForDisplay,
} from '../data/deals/dealViews';
import {
  BackLink,
  BetaTabBar,
  BetaToastAction,
  ChecklistList,
  MockMark,
  MoreToggle,
  TimelineList,
} from '../components/BetaUi';
import { KCRAR_FORM_SECTIONS } from '../data/kcrarForms';
import { BetaClientNotesOnDeal } from '../components/BetaClientNotesOnDeal';
import { BetaDealRecord } from '../components/BetaDealRecord';
import { Beta2400Now } from '../components/Beta2400Process';
import { useBetaDeal } from '../hooks/useBetaDeal';
import { useDealId } from '../hooks/useDealId';
import {
  formatSigningDate,
  getJoshuaFhaSubmission,
  markJoshuaFhaSigned,
  resetJoshuaFhaToUnsigned,
  useBetaSigningRevision,
} from '../signing/betaSigningStore';

const SAMPLE_DEAL_ADDRESS = getBetaDeal(DEFAULT_DEAL_ID).address;

function staffPath(dealId: string, segment: string): string {
  return dealId === DEFAULT_DEAL_ID ? legacyDealPath(segment) : dealStaffPath(dealId, segment);
}

function BetaUnknownDealMessage({ dealId }: { dealId: string }) {
  return (
    <div className="beta-deal-page">
      <BackLink to="/beta/listings">Listings</BackLink>
      <MockMark />
      <p className="beta-sub" style={{ padding: '16px 20px', lineHeight: 1.45 }}>
        This beta preview does not have a sample deal for &quot;{dealId}&quot;. Only{' '}
        <strong>2400-n-38th</strong> (2400 N 38th St) is on file.
      </p>
      <Link className="beta-btn" to="/beta/transaction" style={{ margin: '0 16px 16px' }}>
        Open 2400 N 38th St
      </Link>
      <BetaTabBar active="listings" />
    </div>
  );
}

function DealTitle({ children }: { children?: React.ReactNode }) {
  const deal = useBetaDeal();
  return (
    <div style={{ padding: '2px 20px 0', fontSize: 28, fontWeight: 700, letterSpacing: '-.02em' }}>
      {children ?? deal.address}
    </div>
  );
}

export function BetaTodayPage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  return (
    <>
      <MockMark />
      <div className="beta-large">Today</div>
      <MotionSub>{formatTodayHeading(deal.statusAsOfIso)}</MotionSub>
      <MotionSec>{deal.address}</MotionSec>
      <div className="beta-group">
        <DraftRow to="/beta/seller-list" icon="📝" title="Seller review list" desc="Draft · not emailed" pill="Draft" />
        <Link className="beta-row" to="/beta/signing-email">
          <MotionIcon bg="#FFE9E5">✍️</MotionIcon>
          <MotionFlex title="FHA signing" desc="Sent Dec 23 · waiting on Joshua" />
          <MotionChev />
        </Link>
        <Link className="beta-row" to="/beta/checklist">
          <MotionIcon bg="#E1F6E8">🏦</MotionIcon>
          <MotionFlex title="Lender" desc="Disclosure · LLC · FHA" />
          <MotionChev />
        </Link>
        <Link className="beta-row" to="/beta/inbox">
          <MotionIcon bg="#E5F0FF">📧</MotionIcon>
          <MotionFlex title="Inbox" desc="Email" />
          <MotionChev />
        </Link>
        <Link className="beta-row" to="/beta/texts">
          <MotionIcon bg="#E1F6E8">💬</MotionIcon>
          <MotionFlex title="Texts" desc="SMS" />
          <MotionChev />
        </Link>
      </div>
      <BetaTabBar active="today" />
    </>
  );
}

type ListingFilter = 'all' | 'active' | 'under_contract';

export function BetaListingsPage() {
  const [filter, setFilter] = useState<ListingFilter>('all');
  const showUnderContract = filter === 'all' || filter === 'under_contract';
  const showActiveListing = filter === 'all' || filter === 'active';

  return (
    <>
      <MockMark />
      <div className="beta-large">Listings</div>
      <MotionSub>Your seller clients</MotionSub>
      <ListingsFilterSeg value={filter} onChange={setFilter} />
      {showUnderContract ? (
      <div className="beta-group">
        <Link className="beta-row" to="/beta/transaction">
          <MotionIcon bg="#FFF3D6">🏠</MotionIcon>
          <div style={{ flex: 1 }}>
            <div className="beta-t">{SAMPLE_DEAL_ADDRESS}</div>
            <div className="beta-d">
              Seller: Resolute Properties LLC · Joshua Thomas
              <br />
              Listing side · Inspection response
            </div>
            <span className="beta-pill amber">Under contract · transaction open</span>
          </div>
          <div className="beta-chev">›</div>
        </Link>
      </div>
      ) : null}
      <div className="beta-group" style={{ marginTop: 14 }}>
        {showActiveListing ? (
        <Link className="beta-row" to="/beta/listing" style={{ alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div className="beta-t" style={{ fontSize: 15 }}>
              See a listing before it is under contract
            </div>
            <div className="beta-d">Shows the Under contract button that starts the transaction side</div>
          </div>
          <div className="beta-chev">›</div>
        </Link>
        ) : null}
        <Link className="beta-row" to="/beta/forms" style={{ alignItems: 'center' }}>
          <PdfIcon />
          <div style={{ flex: 1 }}>
            <div className="beta-t" style={{ fontSize: 15 }}>
              KCRAR forms library
            </div>
            <div className="beta-d">52 blank forms · listing, buyer, and both sides</div>
          </div>
          <div className="beta-chev">›</div>
        </Link>
        <Link className="beta-row" to="/beta/portals" style={{ alignItems: 'center' }}>
          <MotionIcon bg="#E5F0FF">🔗</MotionIcon>
          <div style={{ flex: 1 }}>
            <div className="beta-t" style={{ fontSize: 15 }}>
              Client portals
            </div>
            <div className="beta-d">One private portal per client</div>
          </div>
          <div className="beta-chev">›</div>
        </Link>
      </div>
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaListingPage() {
  return (
    <>
      <BackLink to="/beta/listings">Listings</BackLink>
      <MockMark />
      <DealTitle />
      <MotionSub>Kansas City, KS 66104 · Listing · Seller: Joshua Thomas, Resolute Properties LLC</MotionSub>
      <div className="beta-group">
        <p className="beta-row" style={{ alignItems: 'center' }}>
          <span style={{ flex: 1 }}>
            <span className="beta-d" style={{ margin: 0 }}>
              Status
            </span>
            <span className="beta-t">Active listing</span>
          </span>
          <span className="beta-pill green" style={{ margin: 0 }}>
            MLS #2651575
          </span>
        </p>
        <p className="beta-row" style={{ alignItems: 'center' }}>
          <span style={{ flex: 1 }}>
            <span className="beta-d" style={{ margin: 0 }}>
              Listing agreement
            </span>
            <span className="beta-t">Exclusive Right to Sell</span>
          </span>
        </p>
        <p className="beta-row" style={{ alignItems: 'center' }}>
          <span style={{ flex: 1 }}>
            <span className="beta-d" style={{ margin: 0 }}>
              Co-listing agent
            </span>
            <span className="beta-t">Genesis Molina, Realty of America</span>
          </span>
        </p>
      </div>
      <MotionSec>When an offer is accepted</MotionSec>
      <div style={{ margin: '0 16px', background: '#fff', borderRadius: 14, padding: 14 }}>
        <MoreToggle detail="Opens the transaction side. The listing file and every document stay on record; nothing is deleted." />
        <div style={{ position: 'relative', marginTop: 12 }}>
          <Link className="beta-btn" to="/beta/transaction" style={{ margin: 0 }}>
            Under contract
          </Link>
        </div>
      </div>
      <BetaTabBar active="listings" />
    </>
  );
}

function dealShortcuts(dealId: string): [string, string, string, string][] {
  return [
    ['📋', 'Record', 'Every document on this deal', staffPath(dealId, 'record')],
    ['✅', 'Checklist', 'Who owes what', staffPath(dealId, 'checklist')],
    ['📅', 'All key dates', 'Summary of every date', staffPath(dealId, 'dates')],
    ['📝', 'Drafts', 'Emails and texts to review', staffPath(dealId, 'drafts')],
    ['✍️', 'Signing', 'DocuSeal link and status', staffPath(dealId, 'signing')],
    ['🔗', 'Client portal', "Joshua's own portal", '/beta/portal/joshua'],
    ['🤖', 'AI Chat', 'Deal assistant', staffPath(dealId, 'transaction/chat')],
    ['👥', 'Contacts', 'Everyone on this deal', staffPath(dealId, 'contacts')],
  ];
}

function BetaDealShortcuts() {
  const dealId = useDealId();
  return (
    <nav className="beta-deal-shortcuts beta-deal-shortcuts-top" aria-label="Deal shortcuts">
      {dealShortcuts(dealId).map(([emoji, title, desc, to]) => (
        <Link key={`${title}-${to}`} className="beta-deal-shortcut-btn" to={to} aria-label={`${title}: ${desc}`}>
          <span className="beta-deal-shortcut-icon" aria-hidden>
            {emoji}
          </span>
          <span className="beta-deal-shortcut-label">{title}</span>
        </Link>
      ))}
    </nav>
  );
}

export function BetaTransactionPage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  const timeline = buildContractDatesTimeline(dealId, 'staff');
  const effectiveIso = deal.keyDates.find((k) => k.id === 'kd-contract')!.dateIso;
  const closingIso = deal.keyDates.find((k) => k.id === 'kd-closing')!.dateIso;
  return (
    <div className="beta-deal-page">
      <BackLink to="/beta/listings">Listings</BackLink>
      <MockMark />
      <DealTitle />
      <MotionSub>Listing · Under contract · inspection response</MotionSub>
      <BetaDealShortcuts />
      <Beta2400Now showFullTimelineLink={false} />
      <MotionSec style={{ paddingTop: 4 }}>Filing</MotionSec>
      <div className="beta-group beta-filing-group">
        <MotionRow filing top>
          <MotionIcon bg="#E1F6E8" small>
            SS
          </MotionIcon>
          <div className="beta-filing-stack">
            <div className="beta-d" style={{ margin: 0 }}>
              SkySlope
            </div>
            <div className="beta-t beta-filing-email beta-filing-email-oneline">{deal.skyslopeEmail}</div>
          </div>
        </MotionRow>
        <MotionRow filing top>
          <MotionIcon bg="#E5F0FF" small>
            DL
          </MotionIcon>
          <div className="beta-filing-stack">
            <div className="beta-d" style={{ margin: 0 }}>
              Dotloop · offer folder
            </div>
            <div className="beta-t beta-filing-email beta-filing-email-long">
              <FilingEmailWrap email={deal.dotloopFolderEmail} />
            </div>
          </div>
        </MotionRow>
        <Link className="beta-row beta-row-grid" to="/beta/inspection-sent">
          <MotionIcon bg="#E5F0FF" small>
            ✉
          </MotionIcon>
          <MotionFlex title="Inspection to seller" desc="Sent Dec 24" />
          <MotionChev />
        </Link>
        <Link className="beta-row beta-row-grid" to="/beta/dotloop-share">
          <MotionIcon bg="#E5F0FF" small>
            DL
          </MotionIcon>
          <MotionFlex title="Termite report" desc="Shared Dec 24" />
          <MotionChev />
        </Link>
      </div>
      <MotionSec>Timeline</MotionSec>
      <TimelineList items={timeline} />
      <BetaClientNotesOnDeal />
      <MotionGroupLink to="/beta/forms" />
      <MotionSec>Please confirm these dates</MotionSec>
      <div className="beta-group">
        <Link className="beta-row beta-confirm-date-row" to="/beta/confirm-dates">
          <span className="beta-t" style={{ fontSize: 15 }}>
            Effective date · {formatRecordDate(effectiveIso)}
          </span>
          <span className="beta-pill amber" style={{ margin: 0 }}>
            Confirm?
          </span>
          <span className="beta-record-chev">›</span>
        </Link>
        <Link className="beta-row beta-confirm-date-row" to="/beta/confirm-dates">
          <span className="beta-t" style={{ fontSize: 15 }}>
            Closing · on or before {formatRecordDate(closingIso)}
          </span>
          <span className="beta-pill amber" style={{ margin: 0 }}>
            Confirm?
          </span>
          <span className="beta-record-chev">›</span>
        </Link>
      </div>
      <BetaTabBar active="listings" />
    </div>
  );
}

export function BetaBuyersPage() {
  return (
    <>
      <MockMark />
      <div className="beta-large">Buyers</div>
      <MotionSub>Your buyer clients</MotionSub>
      <MotionSec>{SAMPLE_DEAL_ADDRESS}</MotionSec>
      <div className="beta-group">
        <Link className="beta-row" to="/beta/buyer-transaction">
          <MotionIcon bg="#E5F0FF">🏠</MotionIcon>
          <div style={{ flex: 1 }}>
            <div className="beta-t">{SAMPLE_DEAL_ADDRESS}</div>
            <div className="beta-d">Buyers: S. Pacheco-Erazo & D. Santos · Buyer agent Ayanna Alvarez</div>
            <span className="beta-pill blue">Under contract</span>
          </div>
          <div className="beta-chev">›</div>
        </Link>
      </div>
      <div className="beta-group" style={{ marginTop: 14 }}>
        <Link className="beta-row" to="/beta/buyer" style={{ alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div className="beta-t" style={{ fontSize: 15 }}>
              Buyer side before under contract
            </div>
            <div className="beta-d">Shows how a buyer file looks pre-contract</div>
          </div>
          <div className="beta-chev">›</div>
        </Link>
      </div>
      <BetaTabBar active="buyers" />
    </>
  );
}

export function BetaBuyerPage() {
  return (
    <>
      <BackLink to="/beta/buyers">Buyers</BackLink>
      <MockMark />
      <DealTitle>Buyer search · Johnson family</DealTitle>
      <MotionSub>Buyer agency · Not under contract yet</MotionSub>
      <p className="beta-sub">
        <MoreToggle detail="When a contract is accepted, tap Under contract to open the transaction side for this buyer file." />
      </p>
      <Link className="beta-btn" to="/beta/buyer-transaction">
        Under contract (sample)
      </Link>
      <BetaTabBar active="buyers" />
    </>
  );
}

export function BetaBuyerTransactionPage() {
  return (
    <>
      <BackLink to="/beta/buyers">Buyers</BackLink>
      <MockMark />
      <DealTitle />
      <MotionSub>Transaction side · Buyer · Under contract</MotionSub>
      <div className="beta-group" style={{ marginTop: 8 }}>
        <Link className="beta-row" to="/beta/portal/buyer" style={{ alignItems: 'center' }}>
          <MotionIcon bg="#E5F0FF">🔗</MotionIcon>
          <MotionFlex title="Buyer portal" desc="Private portal for the buyers on this deal" />
          <MotionChev />
        </Link>
        <Link className="beta-row" to="/beta/contacts/buyer" style={{ alignItems: 'center' }}>
          <MotionIcon bg="#E5F0FF">👥</MotionIcon>
          <MotionFlex title="Contacts" desc="Proposed buyer-side split" />
          <MotionChev />
        </Link>
      </div>
      <BetaTabBar active="buyers" />
    </>
  );
}

export function BetaDraftsPage() {
  return (
    <>
      <MockMark />
      <div className="beta-large">Drafts</div>
      <MotionSub>Emails and texts waiting for your review</MotionSub>
      <MotionSec>{SAMPLE_DEAL_ADDRESS}</MotionSec>
      <div className="beta-group">
        <DraftRow to="/beta/seller-list" icon="📝" title="Seller review list" desc="Inspection response · not emailed" pill="Draft" />
      </div>
      <BetaTabBar active="drafts" />
    </>
  );
}

export function BetaSigningPage() {
  useBetaSigningRevision();
  const sub = getJoshuaFhaSubmission();
  const signed = sub.status === 'signed' && sub.signed_at;
  const detail = signed
    ? `Joshua signed · ${formatSigningDate(sub.signed_at!)}`
    : 'Email sent Dec 23 · waiting on Joshua';

  return (
    <>
      <MockMark />
      <div className="beta-large">Signing</div>
      <MotionSub>DocuSeal · beta status in this browser only</MotionSub>
      <MotionSec>{SAMPLE_DEAL_ADDRESS}</MotionSec>
      <div className="beta-group">
        <div className="beta-row" style={{ alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div className="beta-t">FHA Amendatory</div>
            <div className="beta-d">{detail}</div>
          </div>
          <Link className="beta-signbtn" to="/beta/docuseal">
            Open
          </Link>
        </div>
      </div>
      <h3 className="beta-sec">Beta sample controls</h3>
      <p className="beta-d" style={{ padding: '0 16px 8px', fontSize: 13 }}>
        Not connected to live DocuSeal on this static preview. Record signature after Joshua signs, or use the signing-return URL as DocuSeal redirect when configured.
      </p>
      <div className="beta-group">
        {signed ? (
          <button type="button" className="beta-row" style={{ width: '100%', textAlign: 'left', padding: '12px 14px' }} onClick={() => resetJoshuaFhaToUnsigned()}>
            <div className="beta-t">Reset to unsigned (beta demo)</div>
          </button>
        ) : (
          <button type="button" className="beta-row" style={{ width: '100%', textAlign: 'left', padding: '12px 14px' }} onClick={() => markJoshuaFhaSigned()}>
            <div className="beta-t">Record Joshua signed (beta)</div>
            <div className="beta-d">Updates seller portal · mirrors contract_submissions.signed_at</div>
          </button>
        )}
      </div>
      <BetaTabBar active="signing" />
    </>
  );
}

export function BetaPortalsListPage() {
  return (
    <>
      <BackLink to="/beta/listings">Listings</BackLink>
      <MockMark />
      <div className="beta-large" style={{ paddingTop: 4 }}>
        Client portals
      </div>
      <MotionSub>Private · one per client</MotionSub>
      <div className="beta-group">
        <Link className="beta-row" to="/beta/portal/joshua">
          <MotionIcon bg="#FFF3D6">J</MotionIcon>
          <MotionFlex title="Joshua Thomas · Seller" desc={SAMPLE_DEAL_ADDRESS} />
          <MotionChev />
        </Link>
        <Link className="beta-row" to="/beta/portal/buyer">
          <MotionIcon bg="#E5F0FF">B</MotionIcon>
          <MotionFlex title="Buyers · S. Pacheco-Erazo & D. Santos" desc={SAMPLE_DEAL_ADDRESS} />
          <MotionChev />
        </Link>
      </div>
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaTimelinePage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  const timeline = buildContractDatesTimeline(dealId, 'staff');
  return (
    <>
      <BackLink to={staffPath(dealId, 'transaction')}>{deal.address}</BackLink>
      <MockMark />
      <DealTitle />
      <MotionSub>Contract dates · same as deal page timeline</MotionSub>
      <MotionSec>Timeline</MotionSec>
      <TimelineList items={timeline} />
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaRecordPage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  return (
    <>
      <BackLink to={staffPath(dealId, 'transaction')}>{deal.address}</BackLink>
      <MockMark />
      <DealTitle />
      <MotionSub>Listing · every version kept</MotionSub>
      <BetaDealRecord />
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaChecklistPage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  const checklist = checklistForDisplay(dealId);
  return (
    <>
      <BackLink to={staffPath(dealId, 'transaction')}>{deal.address}</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28 }}>
        Checklist
      </div>
      <MotionSub>Who owes what · staff view</MotionSub>
      <ChecklistList items={checklist} />
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaDatesPage() {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  const keyDates = keyDatesForDisplay(dealId);
  const done = keyDates.filter((d) => d.pills.includes('done')).length;
  const now = keyDates.filter((d) => d.pills.includes('now')).length;
  return (
    <>
      <BackLink to={staffPath(dealId, 'transaction')}>{deal.address}</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28, paddingTop: 4 }}>
        All key dates
      </div>
      <MotionSub>
        {deal.address} · summary · status as of {formatStatusAsOf(deal.statusAsOfIso)}
      </MotionSub>
      <div style={{ display: 'flex', gap: 8, padding: '0 16px 10px' }}>
        {(
          [
            { n: done, label: 'Done', color: '#1B7A3A' },
            { n: now, label: 'Now', color: '#8A5A00' },
            {
              n: keyDates.filter((d) => !d.pills.includes('done') && !d.pills.includes('now')).length,
              label: 'Upcoming',
              color: '#555',
            },
          ] as const
        ).map(({ n, label, color }) => (
          <div key={label} style={{ flex: 1, background: '#fff', borderRadius: 12, padding: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color }}>{n}</div>
            <div style={{ fontSize: 12, color: '#6C6C70' }}>{label}</div>
          </div>
        ))}
      </div>
      <div className="beta-group" style={{ padding: '2px 0' }}>
        {keyDates.map((row, i) => (
          <div key={`${row.title}-${row.dateIso}`} style={{ display: 'flex', gap: 10, padding: '0 14px' }}>
            <div style={{ width: 58, flex: 'none', textAlign: 'right', paddingTop: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{row.date}</div>
              {row.dow ? <div style={{ fontSize: 11, color: '#8E8E93' }}>{row.dow}</div> : null}
            </div>
            <MotionTimelineRail last={i === keyDates.length - 1} done={!row.pills.includes('now')} />
            <div style={{ flex: 1, padding: '9px 0', borderBottom: i === keyDates.length - 1 ? undefined : '0.5px solid #E5E5EA' }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{row.title}</div>
              <div className="beta-d">{row.detail}</div>
              {row.note ? <div style={{ fontSize: 11.5, color: '#8E8E93', marginTop: 2 }}>{row.note}</div> : null}
              <div>
                {row.pills.includes('done') ? <span className="beta-pill green">Done</span> : null}
                {row.pills.includes('unconfirmed') ? <span className="beta-pill amber">Unconfirmed</span> : null}
                {row.pills.includes('now') ? <span className="beta-pill amber">Now</span> : null}
              </div>
            </div>
          </div>
        ))}
      </div>
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaConfirmDatesPage() {
  return (
    <>
      <BackLink to="/beta/dates">All key dates</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28 }}>
        Confirm dates
      </div>
      <MotionSub>Tap a row to mark confirmed · beta only stores in memory</MotionSub>
      <div className="beta-group">
        <p className="beta-row">
          <span style={{ flex: 1, fontSize: 15 }} className="beta-t">
            Effective date · Dec 16, 2026
          </span>
          <BetaToastAction label="Confirm?" toast="Saved in beta only · not written to live data." />
        </p>
        <p className="beta-row">
          <span style={{ flex: 1, fontSize: 15 }} className="beta-t">
            Closing · on or before Jan 5, 2027
          </span>
          <BetaToastAction label="Confirm?" toast="Saved in beta only · not written to live data." />
        </p>
      </div>
      <BetaTabBar active="listings" />
    </>
  );
}

export function BetaFormsPage() {
  const [q, setQ] = React.useState('');
  const v = q.trim().toLowerCase();
  return (
    <>
      <BackLink to="/beta/listings">Listings</BackLink>
      <MockMark />
      <div className="beta-large" style={{ paddingTop: 4 }}>
        Forms library
      </div>
      <MotionSub>52 blank KCRAR forms</MotionSub>
      <input className="beta-search" placeholder="Search forms" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
      {KCRAR_FORM_SECTIONS.map((section) => {
        const items = section.items.filter((item) => !v || `${item.title} ${item.pages}`.toLowerCase().includes(v));
        if (!items.length) return null;
        return (
          <React.Fragment key={section.section}>
            <MotionSec>{section.section}</MotionSec>
            <div className="beta-group">
              {items.map((item) => (
                <a
                  key={item.href}
                  className="beta-row"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ alignItems: 'center', padding: '10px 14px' }}
                >
                  <PdfIcon />
                  <div style={{ flex: 1 }}>
                    <div className="beta-t" style={{ fontSize: 14.5 }}>
                      {item.title}
                    </div>
                    <div className="beta-d">{item.pages}</div>
                  </div>
                  <div className="beta-chev">›</div>
                </a>
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
}

export function BetaFormViewerPage() {
  return (
    <>
      <BackLink to="/beta/forms">Forms library</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 24 }}>
        Resolution of Unacceptable Conditions
      </div>
      <MotionSub>Open blank PDF · sample form screen</MotionSub>
      <a className="beta-btn" href="/beta/pdfs/forms/Resolution-of-Unacceptable-Conditions-Amendment.pdf" target="_blank" rel="noopener noreferrer">
        Open PDF
      </a>
      <Link className="beta-btn2" to="/beta/form-send" style={{ marginTop: 12 }}>
        Send for signature (beta)
      </Link>
    </>
  );
}

export function BetaFormSendPage() {
  return (
    <>
      <BackLink to="/beta/form">Form</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 24 }}>
        Send for signature
      </div>
      <MotionSub>Draft only · does not call DocuSeal</MotionSub>
      <button type="button" className="beta-btn" onClick={() => alert('Beta: nothing was sent.')}>
        Review draft
      </button>
    </>
  );
}

type ContactsView = 'agent' | 'seller' | 'buyer';

export function BetaContactsPage({
  view,
  backTo,
  backLabel,
  showTabBar = true,
}: {
  view: ContactsView;
  backTo?: string;
  backLabel?: string;
  showTabBar?: boolean;
}) {
  const dealId = useDealId();
  const deal = tryGetBetaDeal(dealId);
  if (!deal) return <BetaUnknownDealMessage dealId={dealId} />;
  const contacts = contactsForView(dealId, view);
  const transactionBack = backTo ?? staffPath(dealId, 'transaction');
  const label = backLabel ?? deal.address;
  const groups: { label: string; side: 'sell' | 'buy' | 'shared' }[] =
    view === 'agent'
      ? [
          { label: 'Sell side', side: 'sell' },
          { label: 'Buy side', side: 'buy' },
          { label: 'Shared', side: 'shared' },
        ]
      : view === 'seller'
        ? [
            { label: 'Sell side', side: 'sell' },
            { label: 'Shared', side: 'shared' },
          ]
        : [
            { label: 'Buy side', side: 'buy' },
            { label: 'Shared', side: 'shared' },
          ];

  const subtitle =
    view === 'agent'
      ? `${deal.address} · Agent view · sees everyone`
      : view === 'seller'
        ? `${deal.address} · Seller view · proposed split`
        : `${deal.address} · Buyer view · proposed split`;

  return (
    <>
      <BackLink to={transactionBack}>{label}</BackLink>
      {view === 'agent' ? (
        <div className="beta-banner">
          <b>MOCKUP</b> · Agent view. Real contacts from the {deal.address} deal file. Nothing here sends or changes anything.
        </div>
      ) : null}
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28, paddingTop: 2 }}>
        Contacts
      </div>
      <MotionSub>{subtitle}</MotionSub>
      {view === 'agent' ? <ContactsTabs active="agent" /> : null}
      {groups.map((g) => (
        <React.Fragment key={g.label}>
          <MotionSec style={{ paddingTop: 6 }}>{g.label}</MotionSec>
          <div className="beta-group">
            {contacts
              .filter((c) => c.side === g.side)
              .map((c) => (
                <div key={c.name} className="beta-row" style={{ alignItems: 'flex-start' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <div className="beta-t">{c.name}</div>
                      <span className={`beta-pill ${c.side === 'sell' ? 'amber' : c.side === 'buy' ? 'blue' : 'green'}`} style={{ marginTop: 0 }}>
                        {c.side === 'sell' ? 'Sell side' : c.side === 'buy' ? 'Buy side' : 'Shared'}
                      </span>
                    </div>
                    <div className="beta-d">{c.role}</div>
                    {c.lines.map((line) => (
                      <div key={line} className="beta-d">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </React.Fragment>
      ))}
      {view === 'agent' ? (
        <p className="beta-sub">
          <MoreToggle detail="Agent view sees every contact on this deal. Switch to Seller or Buyer to see the proposed client split." />
        </p>
      ) : (
        <p className="beta-sub" style={{ fontSize: 12 }}>
          Proposed split only — not confirmed by Andre yet.
        </p>
      )}
      {showTabBar ? <BetaTabBar active="listings" /> : null}
    </>
  );
}

function ContactsTabs({ active }: { active: ContactsView }) {
  const tabs: { key: ContactsView; to: string; label: string }[] = [
    { key: 'agent', to: '/beta/contacts', label: 'Agent' },
    { key: 'seller', to: '/beta/contacts/seller', label: 'Seller' },
    { key: 'buyer', to: '/beta/contacts/buyer', label: 'Buyer' },
  ];
  return (
    <div style={{ display: 'flex', gap: 4, margin: '0 16px 8px', padding: 3, background: '#E3E3E8', borderRadius: 12 }}>
      {tabs.map((t) => (
        <Link
          key={t.key}
          to={t.to}
          style={{
            flex: 1,
            textAlign: 'center',
            minHeight: 40,
            lineHeight: '40px',
            borderRadius: 9,
            background: active === t.key ? '#fff' : 'transparent',
            fontSize: 14,
            fontWeight: active === t.key ? 700 : 500,
            color: active === t.key ? '#111' : '#3A3A3C',
          }}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}

function DraftRow({
  to,
  icon,
  title,
  desc,
  pill,
  pillClass = 'amber',
}: {
  to: string;
  icon: string;
  title: string;
  desc: string;
  pill: string;
  pillClass?: string;
}) {
  return (
    <Link className="beta-row" to={to}>
      <MotionIcon bg="#FFF3D6">{icon}</MotionIcon>
      <MotionFlex title={title} desc={desc} pill={pill} pillClass={pillClass} />
      <MotionChev />
    </Link>
  );
}

function PdfIcon() {
  return (
    <div className="ic" style={{ width: 36, height: 36, borderRadius: 10, background: '#FFE9E5', color: '#D0342C', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
      PDF
    </div>
  );
}

function MotionSub({ children }: { children: React.ReactNode }) {
  return <div className="beta-sub">{children}</div>;
}

function MotionSec({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="beta-sec" style={style}>
      {children}
    </div>
  );
}

function ListingsFilterSeg({
  value,
  onChange,
}: {
  value: ListingFilter;
  onChange: (f: ListingFilter) => void;
}) {
  const tabs: { key: ListingFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'under_contract', label: 'Under contract' },
  ];
  return (
    <div className="beta-seg">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          className={value === t.key ? 'on' : ''}
          onClick={() => onChange(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function MotionIcon({ children, bg, small }: { children: React.ReactNode; bg: string; small?: boolean }) {
  return (
    <div
      style={{
        width: small ? 32 : 36,
        height: small ? 32 : 36,
        borderRadius: 10,
        background: bg,
        fontSize: small ? 12 : 18,
        fontWeight: small ? 700 : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Prefer breaks at hyphens and @ for long upload addresses. */
function FilingEmailWrap({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at <= 0) {
    return <>{email}</>;
  }
  const local = email.slice(0, at);
  const domain = email.slice(at);
  const localParts = local.split('-');
  return (
    <>
      {localParts.map((part, i) => (
        <React.Fragment key={i}>
          {part}
          {i < localParts.length - 1 ? (
            <>
              -<wbr />
            </>
          ) : null}
        </React.Fragment>
      ))}
      <wbr />
      {domain}
    </>
  );
}

function MotionRow({
  children,
  grid,
  filing,
  top,
}: {
  children: React.ReactNode;
  grid?: boolean;
  filing?: boolean;
  top?: boolean;
}) {
  const rowClass = filing ? ' beta-row-grid-filing' : grid ? ' beta-row-grid' : '';
  return (
    <MotionDiv
      className={`beta-row${rowClass}${top ? ' beta-row-top' : ''}`}
      style={{ padding: '9px 14px' }}
    >
      {children}
    </MotionDiv>
  );
}

function MotionDiv(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />;
}

function MotionFlex({ title, desc, pill, pillClass }: { title: string; desc: string; pill?: string; pillClass?: string }) {
  return (
    <MotionDiv style={{ flex: 1 }}>
      <MotionDiv className="beta-t" style={{ fontSize: pill ? undefined : 15 }}>
        {title}
      </MotionDiv>
      <MotionDiv className="beta-d">{desc}</MotionDiv>
      {pill ? <span className={`beta-pill ${pillClass}`}>{pill}</span> : null}
    </MotionDiv>
  );
}

function MotionChev() {
  return <span className="beta-record-chev">›</span>;
}

function MotionGroupLink({ to }: { to: string }) {
  return (
    <MotionDiv className="beta-group" style={{ marginTop: 10 }}>
      <Link className="beta-row" to={to} style={{ alignItems: 'center' }}>
        <PdfIcon />
        <MotionFlex title="KCRAR forms library" desc="Open a blank form or send it for signature" />
        <MotionChev />
      </Link>
    </MotionDiv>
  );
}

function MotionTimelineRail({ last, done }: { last: boolean; done: boolean }) {
  return (
    <MotionDiv style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 14 }}>
      <MotionDiv
        style={{
          width: 13,
          height: 13,
          borderRadius: 7,
          marginTop: 13,
          background: done ? '#34C759' : '#FF9F0A',
          boxSizing: 'border-box',
        }}
      />
      {!last ? <MotionDiv style={{ width: 2, flex: 1, background: '#E5E5EA' }} /> : null}
    </MotionDiv>
  );
}