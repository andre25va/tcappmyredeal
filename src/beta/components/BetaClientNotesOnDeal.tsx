import React from 'react';
import { MoreToggle } from './BetaUi';
import {
  BETA_DEAL_ID,
  listAllDealMessages,
  listAllDealRequests,
  useBetaPortalRevision,
} from '../chat/betaPortalStore';

const clientTitle = (key: string) => (key === 'joshua' ? 'Joshua' : 'Buyers');

/** Staff: portal notes on this deal (beta localStorage). */
export function BetaClientNotesOnDeal() {
  useBetaPortalRevision();
  const messages = listAllDealMessages(BETA_DEAL_ID);
  const requests = listAllDealRequests(BETA_DEAL_ID);
  const items = [...messages.map((m) => ({ kind: 'msg' as const, at: m.sent_at, ...m })), ...requests.map((r) => ({ kind: 'req' as const, at: r.created_at, ...r }))].sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
  );

  const clientInbound = messages.filter((m) => m.direction === 'inbound');

  if (clientInbound.length === 0 && requests.length === 0) {
    return (
      <div className="beta-sec" id="client-notes">
        From clients{' '}
        <MoreToggle detail="When a client sends a message or file from their portal Messages screen, it shows here in beta (browser storage only)." />
      </div>
    );
  }

  return (
    <>
      <div className="beta-sec" id="client-notes">
        From clients <MoreToggle detail="Beta preview only. Nothing emails or texts." />
      </div>
      <div className="beta-group">
        {items.slice(0, 6).map((item) => (
          <div key={item.id} className="beta-row beta-row-grid-2" style={{ padding: '10px 14px' }}>
            <div style={{ minWidth: 0 }}>
              <div className="beta-t" style={{ fontSize: 15 }}>
                {clientTitle(item.clientKey)}
                {item.kind === 'req' ? ' · request' : ''}
              </div>
              <div className="beta-d" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.kind === 'msg' ? item.body : item.message}
              </div>
            </div>
            <span className="beta-record-chev beta-record-chev-empty" aria-hidden="true" />
          </div>
        ))}
      </div>
    </>
  );
}