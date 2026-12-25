import React, { useState } from 'react';
import { DealChatPanel } from '../../components/DealChatPanel';
import { Inbox } from '../../components/Inbox';
import { SmsInbox } from '../../components/SmsInbox';
import type { Deal } from '../../types';
import { MOCK_DEAL_2400 } from '../data/mockDeal2400';
import { DEAL_ADDRESS } from '../data/sample2400';
import { BackLink, BetaTabBar, MockMark } from '../components/BetaUi';

export function BetaDealChatPage() {
  const [deal, setDeal] = useState<Deal>(MOCK_DEAL_2400);

  return (
    <div
      className="beta-app beta-deal-chat-page"
      style={{ paddingBottom: 0, height: '100dvh', maxHeight: '100dvh', display: 'flex', flexDirection: 'column' }}
    >
      <div className="beta-banner">
        <b>BETA</b> · AI Chat
      </div>
      <BackLink to="/beta/transaction">{DEAL_ADDRESS}</BackLink>
      <div style={{ flex: 1, minHeight: 0 }}>
        <DealChatPanel deal={deal} onUpdate={setDeal} />
      </div>
    </div>
  );
}

export function BetaInboxPage() {
  return (
    <>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28 }}>
        Inbox
      </div>
      <p className="beta-sub">Email</p>
      <div className="beta-legacy-inbox-wrap">
        <Inbox />
      </div>
      <BetaTabBar active="today" />
    </>
  );
}

export function BetaTextsPage() {
  return (
    <>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 28 }}>
        Texts
      </div>
      <p className="beta-sub">SMS</p>
      <div className="beta-legacy-inbox-wrap">
        <SmsInbox />
      </div>
      <BetaTabBar active="today" />
    </>
  );
}
