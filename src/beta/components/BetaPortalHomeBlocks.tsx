import React from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_DEAL_ID } from '../data/deals';
import { portalClientStatusFor, titleCompanyForPortal } from '../data/deals/dealViews';
import { MoreToggle } from './BetaUi';

function formatPortalPhone(e164: string): string {
  const d = e164.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) {
    const ten = d.slice(1);
    return `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`;
  }
  if (d.length === 10) {
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  }
  return e164;
}

export function PortalCurrentStatus({ view }: { view: 'seller' | 'buyer' }) {
  const status = portalClientStatusFor(DEFAULT_DEAL_ID, view);
  const warm = status.tone !== 'cool';
  return (
    <>
      <div className="beta-sec">Current status</div>
      <div
        className="beta-portal-status-card"
        style={{
          margin: '0 16px',
          background: warm ? '#FFF7E6' : '#EEF3FB',
          border: warm ? '1px solid #FFD48A' : '1px solid #C5D9F5',
          borderRadius: 14,
          padding: '12px 14px',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700 }}>{status.statusTitle}</div>
        <div style={{ fontSize: 14, lineHeight: 1.4, marginTop: 4 }}>
          {status.statusDetail}{' '}
          {status.statusMore ? <MoreToggle detail={status.statusMore} /> : null}
        </div>
      </div>
    </>
  );
}

export function PortalTitleCompanyBlock() {
  const titleCo = titleCompanyForPortal(DEFAULT_DEAL_ID);
  if (!titleCo) return null;
  return (
  <>
    <div className="beta-sec">Your title company</div>
    <div className="beta-group" style={{ marginTop: 0 }}>
      <div className="beta-row" style={{ padding: '12px 14px', flexDirection: 'column', alignItems: 'flex-start' }}>
        <div className="beta-t">{titleCo.name}</div>
        <div className="beta-d">{titleCo.role}</div>
      </div>
    </div>
  </>
  );
}

export function PortalClosingInfoRow({ closingPath }: { closingPath: string }) {
  const titleCo = titleCompanyForPortal(DEFAULT_DEAL_ID);
  if (!titleCo) return null;
  return (
    <div className="beta-group" style={{ marginTop: 10 }}>
      <Link className="beta-row" to={closingPath} style={{ alignItems: 'center', padding: '12px 14px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="beta-t" style={{ fontSize: 16 }}>
            Closing info
          </div>
          <div className="beta-d">Who we close with · {titleCo.name}</div>
        </div>
        <div className="beta-chev">›</div>
      </Link>
    </div>
  );
}

export function PortalClosingInfoPage({ view }: { view: 'seller' | 'buyer' }) {
  const titleCo = titleCompanyForPortal(DEFAULT_DEAL_ID);
  const home = view === 'seller' ? '/beta/portal/joshua' : '/beta/portal/buyer';
  if (!titleCo) {
    return (
      <div style={{ padding: 16 }}>
        <Link to={home}>‹ Home</Link>
        <p className="beta-d">Closing info is not on file for this deal yet.</p>
      </div>
    );
  }
  const tel = titleCo.phone.replace(/[^\d+]/g, '');
  return (
    <>
      <Link to={home} className="beta-portal-messages-back" style={{ display: 'inline-block', padding: '8px 20px' }}>
        ‹ Home
      </Link>
      <div className="beta-sec">Closing info</div>
      <div className="beta-group" style={{ margin: '0 16px 24px' }}>
        <div style={{ padding: '14px 14px 16px' }}>
          <div className="beta-t" style={{ fontSize: 17 }}>
            {titleCo.name}
          </div>
          <div className="beta-d" style={{ marginTop: 6 }}>
            {titleCo.role}
          </div>
          <div className="beta-d" style={{ marginTop: 10, lineHeight: 1.45, whiteSpace: 'pre-wrap' }}>
            {titleCo.addressLine}
          </div>
          {titleCo.phone ? (
            <a href={`tel:${tel}`} className="beta-linkish" style={{ display: 'inline-block', marginTop: 10, fontSize: 15 }}>
              {formatPortalPhone(titleCo.phone)}
            </a>
          ) : null}
          <p className="beta-d" style={{ marginTop: 14, fontSize: 13 }}>
            This is your title and escrow company for closing on this transaction. Earnest money is held here per the contract.
          </p>
        </div>
      </div>
    </>
  );
}