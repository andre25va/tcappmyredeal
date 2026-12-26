import { Link } from 'react-router-dom';

/** Legacy beta return URL — portal home loads status from DocuSeal via server API. */
export function BetaPortalJoshuaSigningReturnPage() {
  return (
    <div className="beta-app beta-notab" style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700 }}>Thank you</h1>
      <p style={{ fontSize: 15, lineHeight: 1.45, color: '#6C6C70', marginTop: 8 }}>
        When your signature is saved, your seller portal will show FHA Amendatory as Signed after it checks DocuSeal.
      </p>
      <Link to="/beta/portal/joshua" className="beta-btn" style={{ display: 'inline-block', marginTop: 20 }}>
        Back to seller portal
      </Link>
    </div>
  );
}