import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { markJoshuaFhaSigned } from '../signing/betaSigningStore';

/**
 * Beta DocuSeal return URL target (configure on the signing link when ready).
 * Production uses webhooks → contract_submissions; static beta has no webhook listener.
 */
export function BetaPortalJoshuaSigningReturnPage() {
  useEffect(() => {
    markJoshuaFhaSigned();
  }, []);

  return (
    <div className="beta-app beta-notab" style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700 }}>Thank you</h1>
      <p style={{ fontSize: 15, lineHeight: 1.45, color: '#6C6C70', marginTop: 8 }}>
        Your FHA Amendatory signature is recorded in this beta preview. Your portal home will show Signed.
      </p>
      <p style={{ fontSize: 13, color: '#8E8E93', marginTop: 12 }}>
        Beta only: this page should be set as the DocuSeal completed redirect URL. Live production updates{' '}
        <code>contract_submissions.signed_at</code> via webhook instead.
      </p>
      <Link to="/beta/portal/joshua" className="beta-btn" style={{ display: 'inline-block', marginTop: 20 }}>
        Back to seller portal
      </Link>
    </div>
  );
}
