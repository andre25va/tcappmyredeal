import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { BETA_OTP_CODE } from '../data/sample2400';
import { BetaBanner, MockMark } from '../components/BetaUi';
import {
  clearPortalClientAccess,
  clientKeyFromUnlockSegment,
  getPortalClientAccess,
  setPortalClientAccess,
} from '../auth/betaPortalAccess';
import { useBetaAuth } from '../auth/BetaAuthContext';

export function BetaPortalUnlockPage() {
  const { side } = useParams<{ side: string }>();
  const clientKey = side ? clientKeyFromUnlockSegment(side) : null;
  const { session } = useBetaAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (!clientKey) return <Navigate to="/beta" replace />;

  const portalHome = clientKey === 'joshua' ? '/beta/portal/joshua' : '/beta/portal/buyer';
  const label = clientKey === 'joshua' ? 'Seller portal' : 'Buyer portal';

  if (session || getPortalClientAccess() === clientKey) {
    return <Navigate to={portalHome} replace />;
  }

  const onUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() !== BETA_OTP_CODE) {
      setError('Wrong code. Use the beta sample code shown above.');
      return;
    }
    setPortalClientAccess(clientKey);
    navigate(portalHome, { replace: true });
  };

  return (
    <div className="beta-app beta-notab">
      <BetaBanner>
        Beta portal access · sample code <b>{BETA_OTP_CODE}</b> · nothing is emailed
      </BetaBanner>
      <MockMark />
      <div style={{ padding: '24px 20px' }}>
        <div style={{ fontSize: 26, fontWeight: 700 }}>{label}</div>
        <p style={{ fontSize: 14, color: '#6C6C70', lineHeight: 1.45, marginTop: 8 }}>
          Private portal for one client on 2400 N 38th St. Enter the beta code to open this side only in this browser.
        </p>
        <form onSubmit={onUnlock} style={{ marginTop: 20 }}>
          <label htmlFor="portal-code" style={{ fontSize: 13, color: '#6C6C70' }}>
            Beta code
          </label>
          <input
            id="portal-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(ev) => {
              setCode(ev.target.value);
              setError('');
            }}
            style={{
              display: 'block',
              width: '100%',
              marginTop: 6,
              padding: '12px 14px',
              fontSize: 18,
              borderRadius: 12,
              border: '1px solid #E5E5EA',
            }}
          />
          {error ? <div style={{ color: '#C00', fontSize: 13, marginTop: 8 }}>{error}</div> : null}
          <button type="submit" className="beta-btn" style={{ marginTop: 16, width: '100%' }}>
            Open {label.toLowerCase()}
          </button>
        </form>
        <button
          type="button"
          className="beta-linkish"
          style={{ marginTop: 16, fontSize: 14 }}
          onClick={() => {
            clearPortalClientAccess();
          }}
        >
          Clear portal access in this browser
        </button>
        <p style={{ marginTop: 20, fontSize: 12, color: '#8E8E93' }}>
          Staff preview:{' '}
          <Link to="/beta" className="beta-linkish">
            sign in to the TC app
          </Link>{' '}
          to open either portal without this code.
        </p>
      </div>
    </div>
  );
}