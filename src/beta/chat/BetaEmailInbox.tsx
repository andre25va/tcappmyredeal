import React, { useState } from 'react';
import { DEAL_ADDRESS, SKYSLOPE_EMAIL } from '../data/sample2400';

type Thread = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  when: string;
  label?: string;
};

const SAMPLE_THREADS: Thread[] = [
  {
    id: 't1',
    from: 'Andre Vargas',
    subject: `RE: ${DEAL_ADDRESS} — inspection package`,
    preview: 'Attached reports and notice for seller review. Nothing auto-sends in beta.',
    when: 'Dec 24',
    label: '2400 deal',
  },
  {
    id: 't2',
    from: 'SkySlope',
    subject: 'Executed packet received',
    preview: `Filed to ${SKYSLOPE_EMAIL}`,
    when: 'Dec 18',
    label: 'Filing',
  },
  {
    id: 't3',
    from: 'Prime Title',
    subject: 'Earnest money receipt',
    preview: '$2,550 received · Dec 18',
    when: 'Dec 18',
    label: '2400 deal',
  },
  {
    id: 't4',
    from: 'Hunter Gunther',
    subject: 'FHA Amendatory signing',
    preview: 'Signing email sent Dec 23 (sample)',
    when: 'Dec 23',
    label: 'Signing',
  },
];

export function BetaEmailInbox() {
  const [selected, setSelected] = useState<Thread | null>(null);

  if (selected) {
    return (
      <div className="beta-inbox-panel">
        <button type="button" className="beta-inbox-back" onClick={() => setSelected(null)}>
          ‹ Inbox
        </button>
        <MotionThreadDetail thread={selected} />
      </div>
    );
  }

  return (
    <div className="beta-inbox-panel">
      <div className="beta-inbox-note">Sample emails for {DEAL_ADDRESS}. Gmail is not used in beta.</div>
      {SAMPLE_THREADS.map((t) => (
        <button key={t.id} type="button" className="beta-inbox-row" onClick={() => setSelected(t)}>
          <div className="beta-inbox-row-top">
            <span className="beta-inbox-from">{t.from}</span>
            <span className="beta-inbox-when">{t.when}</span>
          </div>
          <div className="beta-inbox-subject">{t.subject}</div>
          <div className="beta-inbox-preview">{t.preview}</div>
          {t.label ? <span className="beta-pill blue beta-inbox-pill">{t.label}</span> : null}
        </button>
      ))}
    </div>
  );
}

function MotionThreadDetail({ thread }: { thread: Thread }) {
  return (
    <div style={{ padding: '8px 12px 20px' }}>
      <div className="beta-t" style={{ fontSize: 17 }}>
        {thread.subject}
      </div>
      <div className="beta-d" style={{ marginTop: 6 }}>
        From {thread.from} · {thread.when}
      </div>
      <p style={{ fontSize: 15, lineHeight: 1.45, marginTop: 14 }}>{thread.preview}</p>
      <p className="beta-d" style={{ marginTop: 16 }}>
        Beta preview only — cannot reply or sync Gmail.
      </p>
    </div>
  );
}