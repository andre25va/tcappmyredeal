import React from 'react';
import { JOSHUA_FHA_SIGNING_URL } from '../data/sample2400';
import { formatSigningDate } from '../signing/betaSigningStore';
import { useJoshuaFhaSigningStatus } from '../signing/useJoshuaFhaSigningStatus';

/** Seller portal FHA row — Joshua can sign; Marco sees status only. */
export function BetaPortalFhaSignRow({ canSign = true }: { canSign?: boolean }) {
  const { submission: sub, loading } = useJoshuaFhaSigningStatus();
  const signed = sub.status === 'signed' && sub.signed_at;
  const showAwaiting = canSign && !loading && !signed;

  const detail = loading
    ? 'Checking signature…'
    : signed
      ? `Signed · ${formatSigningDate(sub.signed_at!)}`
      : canSign
        ? 'Waiting on you'
        : 'Not signed yet';

  return (
    <div className="beta-group">
      {showAwaiting ? <div className="beta-portal-awaiting-sig">Awaiting signature</div> : null}
      <div className="beta-row" style={{ alignItems: 'center', padding: '12px 14px' }}>
        <div style={{ flex: 1 }}>
          <div className="beta-t">FHA Amendatory</div>
          <div className="beta-d" style={signed ? { color: '#1B7D3A', fontWeight: 600 } : undefined}>
            {detail}
          </div>
        </div>
        {signed ? (
          <span
            className="beta-signbtn"
            style={{ background: '#E8F5EC', color: '#1B7D3A', pointerEvents: 'none', fontWeight: 700 }}
          >
            Signed
          </span>
        ) : canSign ? (
          <a className="beta-signbtn" href={JOSHUA_FHA_SIGNING_URL} target="_blank" rel="noopener noreferrer">
            Sign
          </a>
        ) : null}
      </div>
    </div>
  );
}