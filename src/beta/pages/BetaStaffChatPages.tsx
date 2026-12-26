import React, { useState } from 'react';
import { BetaDealChatPanel } from '../chat/BetaDealChatPanel';
import { BetaEmailInbox } from '../chat/BetaEmailInbox';
import { SmsInbox } from '../../components/SmsInbox';
import type { Deal } from '../../types';
import { MOCK_DEAL_2400 } from '../data/mockDeal2400';
import { DEAL_ADDRESS } from '../data/sample2400';
import { BackLink, BetaTabBar, MockMark } from '../components/BetaUi';

export function BetaDealChatPage() {
  const [deal] = useState<Deal>(MOCK_DEAL_2400);

  return (
    <div className="beta-app beta-notab beta-deal-chat-page">
      <div className="beta-banner">
        <b>BETA</b> · AI Chat
      </div>
      <BackLink to="/beta/transaction">{DEAL_ADDRESS}</BackLink>
      <div className="beta-deal-chat-body">
        <BetaDealChatPanel deal={deal} />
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
      <BetaEmailInbox />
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
