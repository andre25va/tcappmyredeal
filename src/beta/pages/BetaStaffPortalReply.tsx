import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import {
  appendPortalMessage,
  BETA_DEAL_ID,
  type BetaClientKey,
  listPortalMessages,
  useBetaPortalRevision,
} from '../chat/betaPortalStore';
import { BackLink } from '../components/BetaUi';
import { DEFAULT_DEAL_ID } from '../data/deals';

const clientLabel: Record<BetaClientKey, string> = {
  joshua: 'Joshua (seller)',
  marco: 'Marco (seller-side)',
  buyer: 'Buyers',
};

function formatWhen(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function BetaStaffPortalReplyPage() {
  const { clientKey: raw } = useParams<{ clientKey: string }>();
  const clientKey = raw === 'joshua' || raw === 'marco' || raw === 'buyer' ? raw : null;
  useBetaPortalRevision();
  const [text, setText] = useState('');

  if (!clientKey) return <Navigate to="/beta/transaction" replace />;

  const messages = listPortalMessages(BETA_DEAL_ID, clientKey);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    appendPortalMessage({
      dealId: BETA_DEAL_ID,
      clientKey,
      direction: 'outbound',
      body,
    });
    setText('');
  };

  return (
    <>
      <BackLink to={`/beta/deals/${DEFAULT_DEAL_ID}/transaction`}>2400 N 38th St</BackLink>
      <div className="beta-large" style={{ fontSize: 22, paddingTop: 4 }}>
        Portal thread · {clientLabel[clientKey]}
      </div>
      <p className="beta-d" style={{ padding: '0 16px 12px' }}>
        Beta only · saves in this browser · client sees it on their portal Messages screen. Nothing emails or texts.
      </p>
      <div className="beta-group" style={{ margin: '0 16px', maxHeight: 360, overflowY: 'auto' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              padding: '10px 14px',
              borderBottom: '0.5px solid #E5E5EA',
              background: msg.direction === 'outbound' ? '#F2F7FF' : '#fff',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: '#6C6C70' }}>
              {msg.direction === 'outbound' ? 'You (TC)' : clientLabel[clientKey]}
              {msg.isSample || msg.id.startsWith('seed-') ? ' · sample' : ''}
            </div>
            <div style={{ fontSize: 15, marginTop: 4 }}>{msg.body}</div>
            <div style={{ fontSize: 11, color: '#8E8E93', marginTop: 4 }}>{formatWhen(msg.sent_at)}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} style={{ display: 'flex', gap: 8, padding: 16 }}>
        <input
          value={text}
          onChange={(ev) => setText(ev.target.value)}
          placeholder="Reply on portal thread…"
          style={{
            flex: 1,
            padding: '10px 12px',
            borderRadius: 12,
            border: '1px solid #E5E5EA',
            fontSize: 15,
          }}
        />
        <button type="submit" className="beta-portal-send-btn" aria-label="Send reply" disabled={!text.trim()}>
          <Send size={20} />
        </button>
      </form>
      <Link
        className="beta-row"
        to={
          clientKey === 'joshua'
            ? '/beta/portal/joshua/messages'
            : clientKey === 'marco'
              ? '/beta/portal/marco/messages'
              : '/beta/portal/buyer/messages'
        }
        style={{ margin: '0 16px 24px' }}
      >
        Open client portal messages (preview)
      </Link>
    </>
  );
}