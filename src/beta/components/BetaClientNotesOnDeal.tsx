import React from 'react';
import { Link } from 'react-router-dom';
import { MoreToggle } from './BetaUi';
import {
  BETA_DEAL_ID,
  isPortalMessageSeed,
  listAllDealMessages,
  listAllDealRequests,
  listClientInboundMessages,
  useBetaPortalRevision,
} from '../chat/betaPortalStore';

const clientTitle = (key: string) =>
  key === 'joshua' ? 'Joshua' : key === 'marco' ? 'Marco' : 'Buyers';

/** Staff: real client portal notes on this deal (beta localStorage). */
export function BetaClientNotesOnDeal() {
  useBetaPortalRevision();
  const messages = listClientInboundMessages(BETA_DEAL_ID);
  const requests = listAllDealRequests(BETA_DEAL_ID);
  const items = [
    ...messages.map((m) => ({ kind: 'msg' as const, at: m.sent_at, ...m })),
    ...requests.map((r) => ({ kind: 'req' as const, at: r.created_at, ...r })),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  const hasSamples = listAllDealMessages(BETA_DEAL_ID).some(
    (m) => m.direction === 'inbound' && isPortalMessageSeed(m),
  );

  if (items.length === 0) {
    return (
      <div className="beta-sec" id="client-notes">
        From clients{' '}
        <MoreToggle
          detail={
            hasSamples
              ? 'Sample seeded messages are labeled in the client portal only and do not appear here. When a client sends a message or file from their portal, it shows here (browser storage only).'
              : 'When a client sends a message or file from their portal Messages screen, it shows here in beta (browser storage only).'
          }
        />
      </div>
    );
  }

  return (
    <>
      <div className="beta-sec" id="client-notes">
        From clients <MoreToggle detail="Beta preview only. Client-added rows only — not seeded samples. Nothing emails or texts." />
      </div>
      <div className="beta-group">
        {items.map((item) => (
          <Link
            key={item.id}
            className="beta-row beta-row-grid-2"
            style={{ padding: '10px 14px', alignItems: 'center' }}
            to={`/beta/portal-reply/${item.clientKey}`}
          >
            <div style={{ minWidth: 0 }}>
              <div className="beta-t" style={{ fontSize: 15 }}>
                {clientTitle(item.clientKey)}
                {item.kind === 'req' ? ' · request' : ''}
              </div>
              <div className="beta-d" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.kind === 'msg' ? item.body : item.message}
              </div>
              {item.kind === 'msg' && item.metadata?.attachments?.length ? (
                <div className="beta-d" style={{ marginTop: 4 }}>
                  {item.metadata.attachments.map((att, i) => (
                    <a
                      key={i}
                      href={att.dataUrl}
                      download={att.name}
                      onClick={(e) => e.stopPropagation()}
                      style={{ display: 'inline-block', marginRight: 10, fontSize: 13, color: '#1E6FD9' }}
                    >
                      {att.name}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <span className="beta-record-chev" aria-hidden="true">
              ›
            </span>
          </Link>
        ))}
      </div>
      <div style={{ padding: '4px 16px 0', fontSize: 13 }}>
        <Link to="/beta/portal-reply/joshua">Reply · Joshua</Link>
        {' · '}
        <Link to="/beta/portal-reply/buyer">Reply · Buyers</Link>
      </div>
    </>
  );
}