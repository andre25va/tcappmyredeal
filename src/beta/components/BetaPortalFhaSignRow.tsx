import React from 'react';
import { JOSHUA_FHA_SIGNING_URL } from '../data/sample2400';
import { formatSigningDate } from '../signing/betaSigningStore';
import { useJoshuaFhaSigningStatus } from '../signing/useJoshuaFhaSigningStatus';

/** Seller-only FHA row on portal home. */
export function BetaPortalFhaSignRow() {
  const { submission: sub, loading } = useJoshuaFhaSigningStatus();
  const signed = sub.status === 'signed' && sub.signed_at;
  const showAwaiting = !loading && !signed;

  return (
    <div className="beta-group">
      {showAwaiting ? <div className="beta-portal-awaiting-sig">Awaiting signature</div> : null}
      <div className="beta-row" style={{ alignItems: 'center', padding: '12px 14px' }}>
        <div style={{ flex: 1 }}>
          <div className="beta-t">FHA Amendatory</div>
          <div className="beta-d" style={signed ? { color: '#1B7D3A', fontWeight: 600 } : undefined}>
            {loading ? 'Checking signature…' : signed ? `Signed · ${formatSigningDate(sub.signed_at!)}` : 'Waiting on you'}
          </div>
        </div>
        {signed ? (
          <span
            className="beta-signbtn"
            style={{ background: '#E8F5EC', color: '#1B7D3A', pointerEvents: 'none', fontWeight: 700 }}
          >
            Signed
          </span>
        ) : (
          <a className="beta-signbtn" href={JOSHUA_FHA_SIGNING_URL} target="_blank" rel="noopener noreferrer">
            Sign
          </a>
        )}
      </div>
    </div>
  );
}