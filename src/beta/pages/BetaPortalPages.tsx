import React from 'react';
import { Link, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import {
  BUYER_CHECKLIST_PDF,
  DEAL_ADDRESS,
  JOSHUA_FHA_SIGNING_URL,
  PORTAL_BUYER_CHECKLIST,
  PORTAL_BUYER_TIMELINE,
  PORTAL_SELLER_CHECKLIST,
  PORTAL_TIMELINE,
  SELLER_CHECKLIST_PDF,
} from '../data/sample2400';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { BetaPortalMessages } from '../chat/BetaPortalMessages';
import { BackLink, ChecklistList, MockMark, MoreToggle, TimelineList } from '../components/BetaUi';
import { BetaPortalTabs } from '../components/BetaPortalLayout';

type PortalCtx = { portalLabel: string; backTo: string; requestPath: string };

function PortalChrome({ portalLabel }: { portalLabel: string }) {
  return (
    <>
      <div
        style={{
          background: '#fff',
          padding: '8px 16px',
          borderBottom: '0.5px solid #E5E5EA',
          fontSize: 12,
          color: '#6C6C70',
          display: 'flex',
          gap: 6,
          alignItems: 'center',
        }}
      >
        <span>🔒</span>
        <span>Private</span>
      </div>
      <div
        style={{
          background: '#fff',
          padding: '10px 20px 12px',
          borderBottom: '0.5px solid #E5E5EA',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 17, fontWeight: 700 }}>
            Andre Vargas <span style={{ color: '#1E6FD9' }}>Team</span>
          </div>
          <div style={{ fontSize: 9, letterSpacing: '.12em', color: '#8E8E93' }}>REALTY OF AMERICA</div>
        </div>
        <div
          style={{
            fontSize: 12,
            background: '#EEF3FB',
            color: '#1E4F9A',
            padding: '4px 9px',
            borderRadius: 20,
            fontWeight: 600,
          }}
        >
          {portalLabel}
        </div>
      </div>
    </>
  );
}

export function BetaPortalJoshuaLayout() {
  const ctx: PortalCtx = {
    portalLabel: 'Seller portal',
    backTo: '/beta/portals',
    requestPath: '/beta/portal/joshua/request',
  };
  return (
    <BetaPortalShell
      ctx={ctx}
      homePath="/beta/portal/joshua"
      messagesPath="/beta/portal/joshua/messages"
      subtitle="Your sale · Joshua Thomas, Resolute Properties LLC"
    >
      <Outlet context={ctx} />
    </BetaPortalShell>
  );
}

export function BetaPortalBuyerLayout() {
  const ctx: PortalCtx = {
    portalLabel: 'Buyer portal',
    backTo: '/beta/portals',
    requestPath: '/beta/portal/buyer/request',
  };
  return (
    <BetaPortalShell
      ctx={ctx}
      homePath="/beta/portal/buyer"
      messagesPath="/beta/portal/buyer/messages"
      subtitle="Your purchase · Sheyla Pacheco Erazo & Damian Santos"
    >
      <Outlet context={ctx} />
    </BetaPortalShell>
  );
}

function BetaPortalShell({
  ctx,
  homePath,
  messagesPath,
  subtitle,
  children,
}: {
  ctx: PortalCtx;
  homePath: string;
  messagesPath: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { session } = useBetaAuth();
  const { pathname } = useLocation();
  const onMessages = pathname === messagesPath;

  if (onMessages) {
    return (
      <div className="beta-app beta-notab beta-portal-shell beta-portal-messages-mode">
        <header className="beta-portal-messages-header">
          <Link to={homePath} className="beta-portal-messages-back">
            ‹ Home
          </Link>
          <span className="beta-portal-messages-title">Messages</span>
          <span className="beta-portal-messages-beta">BETA</span>
        </header>
        <div className="beta-portal-sample-hint">Labeled “Sample” on demo messages only</div>
        {children}
      </div>
    );
  }

  return (
    <div className="beta-app beta-notab beta-portal-shell">
      <div className="beta-banner">
        <b>BETA</b> · sample portal
      </div>
      {session ? <BackLink to={ctx.backTo}>Portals</BackLink> : null}
      <PortalChrome portalLabel={ctx.portalLabel} />
      <BetaPortalTabs homePath={homePath} messagesPath={messagesPath} />
      <MockMark />
      <div style={{ padding: '4px 20px 0', fontSize: 24, fontWeight: 700 }}>{DEAL_ADDRESS}</div>
      <div className="beta-sub" style={{ paddingBottom: 8 }}>
        {subtitle}
      </div>
      {children}
    </div>
  );
}

function StatusCard() {
  return (
    <div
      style={{
        margin: '0 16px',
        background: '#FFF7E6',
        border: '1px solid #FFD48A',
        borderRadius: 14,
        padding: '12px 14px',
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 700 }}>Inspection response</div>
      <div style={{ fontSize: 14, lineHeight: 1.4, marginTop: 4 }}>
        Your review{' '}
        <MoreToggle detail="Review the response list, then we put the counter in writing. FHA Amendatory signing email went out Dec 23 — finish signing when ready." />
      </div>
    </div>
  );
}

function usePortalCtx() {
  return useOutletContext<PortalCtx>();
}

export function BetaPortalJoshuaHome() {
  const { requestPath } = usePortalCtx();
  return (
    <>
      <StatusCard />
      <div className="beta-sec">To sign</div>
      <div className="beta-group">
        <div className="beta-row" style={{ alignItems: 'center', padding: '12px 14px' }}>
          <div style={{ flex: 1 }}>
            <div className="beta-t">FHA Amendatory</div>
            <div className="beta-d">Waiting on you</div>
          </div>
          <a className="beta-signbtn" href={JOSHUA_FHA_SIGNING_URL}>
            Sign
          </a>
        </div>
      </div>
      <PortalQuickLinks messagesPath="/beta/portal/joshua/messages" requestPath={requestPath} />
      <div className="beta-sec">Timeline</div>
      <TimelineList items={PORTAL_TIMELINE} />
      <div className="beta-sec">Checklist</div>
      <ChecklistList items={PORTAL_SELLER_CHECKLIST} />
      <a href={SELLER_CHECKLIST_PDF} target="_blank" rel="noopener noreferrer" className="beta-portal-pdf-dl">
        Download my checklist PDF
      </a>
      <div style={{ margin: '14px 16px 24px' }}>
        <Link className="beta-btn2" to="/beta/contacts/seller">
          Contacts for your sale
        </Link>
      </div>
    </>
  );
}

export function BetaPortalBuyerHome() {
  const { requestPath } = usePortalCtx();
  return (
    <>
      <div className="beta-sec">Where we are</div>
      <div style={{ margin: '0 16px', background: '#EEF3FB', borderRadius: 14, padding: '12px 14px' }}>
        <div style={{ fontSize: 18, fontWeight: 700 }}>Inspection negotiation</div>
        <div style={{ fontSize: 14, marginTop: 4 }}>
          Waiting on seller{' '}
          <MoreToggle detail="The sellers are reviewing the inspection response. You will see updates here when they respond." />
        </div>
      </div>
      <PortalQuickLinks messagesPath="/beta/portal/buyer/messages" requestPath={requestPath} />
      <div className="beta-sec">Timeline</div>
      <TimelineList items={PORTAL_BUYER_TIMELINE} />
      <div className="beta-sec">Checklist</div>
      <ChecklistList items={PORTAL_BUYER_CHECKLIST} />
      <a href={BUYER_CHECKLIST_PDF} target="_blank" rel="noopener noreferrer" className="beta-portal-pdf-dl">
        Download my checklist PDF
      </a>
      <Link className="beta-btn2" to="/beta/contacts/buyer" style={{ margin: '16px 16px 24px' }}>
        Contacts for your purchase
      </Link>
    </>
  );
}

function PortalQuickLinks({ messagesPath, requestPath }: { messagesPath: string; requestPath: string }) {
  return (
    <div className="beta-group" style={{ marginTop: 10 }}>
      <Link className="beta-row" to={messagesPath} style={{ alignItems: 'center', padding: '12px 14px' }}>
        <div className="beta-t" style={{ fontSize: 16, flex: 1 }}>
          Messages
        </div>
        <div className="beta-chev">›</div>
      </Link>
      <Link className="beta-row" to={requestPath} style={{ alignItems: 'center', padding: '12px 14px' }}>
        <div className="beta-t" style={{ fontSize: 16, flex: 1 }}>
          Request
        </div>
        <div className="beta-chev">›</div>
      </Link>
    </div>
  );
}

export function BetaPortalJoshuaMessages() {
  return <BetaPortalMessages clientKey="joshua" />;
}

export function BetaPortalBuyerMessages() {
  return <BetaPortalMessages clientKey="buyer" />;
}