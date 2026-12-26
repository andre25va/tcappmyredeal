import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appendPortalRequest, BETA_DEAL_ID, type BetaClientKey } from './betaPortalStore';
import { BackLink, MockMark, MoreToggle } from '../components/BetaUi';

const REQUEST_TYPES = [
  'Document Request',
  'Milestone Status',
  'General Question',
  'Deal Sheet',
  'Special Task Request',
] as const;

export function BetaPortalRequestPage({
  clientKey,
  portalHome,
  portalLabel,
}: {
  clientKey: BetaClientKey;
  portalHome: string;
  portalLabel: string;
}) {
  const navigate = useNavigate();
  const [type, setType] = useState<string>(REQUEST_TYPES[0]);
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Add a few words so your TC knows what you need.');
      return;
    }
    appendPortalRequest({
      dealId: BETA_DEAL_ID,
      clientKey,
      request_type: type.toLowerCase().replace(/ /g, '_'),
      message: message.trim(),
    });
    setDone(true);
  };

  if (done) {
    return (
      <div className="beta-app beta-notab">
        <BackLink to={portalHome}>{portalLabel}</BackLink>
        <MockMark />
        <div className="beta-large" style={{ fontSize: 26 }}>
          Request submitted
        </div>
        <p className="beta-sub">Saved on your deal.</p>
        <Link className="beta-btn" to={portalHome}>
          Back to portal
        </Link>
      </div>
    );
  }

  return (
    <div className="beta-app beta-notab">
      <BackLink to={portalHome}>{portalLabel}</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 26 }}>
        Request
      </div>
      <p className="beta-sub">
        For your TC{' '}
        <MoreToggle detail="Beta only — no email or text. Staff see this on the deal." />
      </p>
      {error ? <div className="beta-toast show">{error}</div> : null}
      <form onSubmit={submit} className="beta-group" style={{ marginTop: 12, padding: 14 }}>
        <label className="beta-d" htmlFor="req-type">
          Request type
        </label>
        <select
          id="req-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{
            width: '100%',
            marginTop: 6,
            marginBottom: 14,
            height: 44,
            borderRadius: 10,
            border: '0',
            background: '#F4F4F6',
            padding: '0 12px',
            fontSize: 16,
          }}
        >
          {REQUEST_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <label className="beta-d" htmlFor="req-msg">
          Details
        </label>
        <textarea
          id="req-msg"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us more about your request..."
          rows={5}
          style={{
            width: '100%',
            marginTop: 6,
            borderRadius: 10,
            border: '0',
            background: '#F4F4F6',
            padding: 12,
            fontSize: 16,
            resize: 'vertical',
          }}
        />
        <button type="submit" className="beta-btn" style={{ marginTop: 16, width: '100%' }}>
          Submit request
        </button>
        <button type="button" className="beta-btn2" style={{ marginTop: 10, width: '100%' }} onClick={() => navigate(portalHome)}>
          Cancel
        </button>
      </form>
    </div>
  );
}