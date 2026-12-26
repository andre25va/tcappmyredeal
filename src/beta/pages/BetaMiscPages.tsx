import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DEAL_ADDRESS } from '../data/sample2400';
import { DEAL_FACTS_2400 } from '../data/process2400';
import { BackLink, BetaToastAction, MockMark, MoreToggle } from '../components/BetaUi';

function DraftShell({
  title,
  backTo,
  backLabel,
  children,
}: {
  title: string;
  backTo: string;
  backLabel: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <BackLink to={backTo}>{backLabel}</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 26 }}>
        {title}
      </div>
      <div className="beta-sub">Draft · not sent</div>
      {children}
      <div style={{ margin: '16px 16px 0' }}>
        <BetaToastAction label="Send" toast="Beta: nothing was sent." />
      </div>
    </>
  );
}

function SentShell({
  title,
  sent,
  from,
  backTo,
  backLabel,
  children,
}: {
  title: string;
  sent: string;
  from: string;
  backTo: string;
  backLabel: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <BackLink to={backTo}>{backLabel}</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 26 }}>
        {title}
      </div>
      <p className="beta-sub">
        Sent {sent} · {from}
      </p>
      {children}
    </>
  );
}

export function BetaSellerListPage() {
  return (
    <DraftShell title="Seller review list" backTo="/beta/drafts" backLabel="Drafts">
      <div className="beta-group" style={{ marginTop: 8 }}>
        <p className="beta-row">
          <span className="beta-d" style={{ margin: 0 }}>
            Informal inspection response · commission $6,375.{' '}
            <MoreToggle detail="No sent email was found in the 2400 thread for this list; TC drafts before the written counter." />
          </span>
        </p>
      </div>
    </DraftShell>
  );
}

export function BetaClientUpdatePage() {
  return (
    <DraftShell title="Client update" backTo="/beta/drafts" backLabel="Drafts">
      <p className="beta-sub">Portal timeline is the live update for Joshua.</p>
    </DraftShell>
  );
}

export function BetaDotloopSharePage() {
  return (
    <SentShell title="Termite report" sent={DEAL_FACTS_2400.termiteShared} from="Dotloop share" backTo="/beta/transaction" backLabel="Deal">
      <p className="beta-sub">Ayanna Alvarez · shared with seller Dec 24.</p>
    </SentShell>
  );
}

export function BetaInspectionSentPage() {
  return (
    <SentShell
      title="Inspection packet"
      sent={DEAL_FACTS_2400.inspectionEmailSent}
      from={DEAL_FACTS_2400.signingFrom}
      backTo="/beta/transaction"
      backLabel="Deal"
    >
      <p className="beta-sub">Reports, Inspection Notice, and amendment forwarded to Joshua.</p>
    </SentShell>
  );
}

export function BetaSigningEmailPage() {
  return (
    <SentShell
      title="FHA Amendatory"
      sent={DEAL_FACTS_2400.fhaEmailSent}
      from={DEAL_FACTS_2400.signingFrom}
      backTo="/beta/signing"
      backLabel="Signing"
    >
      <MotionEmailPreview />
    </SentShell>
  );
}

function MotionEmailPreview() {
  return (
    <div style={{ margin: '12px 16px', background: '#fff', borderRadius: 12, padding: 14 }}>
      <p style={{ fontSize: 14, fontWeight: 600 }}>Review &amp; Sign</p>
      <p className="beta-d">Joshua Thomas · {DEAL_ADDRESS}</p>
      <Link className="beta-btn" to="/beta/signer-email" style={{ margin: '14px 0 0', width: '100%' }}>
        Preview email
      </Link>
    </div>
  );
}

export function BetaSignerEmailPage() {
  return (
    <>
      <BackLink to="/beta/signing-email">FHA email</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 22 }}>
        Signer email
      </div>
      <p className="beta-sub">From info@ · Dec 23 · beta preview</p>
      <Link className="beta-btn" to="/beta/docuseal">
        Review &amp; Sign
      </Link>
    </>
  );
}

export function BetaSigningPreviewPage() {
  return (
    <>
      <BackLink to="/beta/signing">Signing</BackLink>
      <MockMark />
      <div className="beta-large" style={{ fontSize: 22 }}>
        Signing status
      </div>
      <p className="beta-sub">DocuSeal preview</p>
    </>
  );
}

export function BetaSignedFiledPage() {
  return (
    <>
      <BackLink to="/beta/signing">Signing</BackLink>
      <MockMark />
      <MotionSub>Filed copy · sample</MotionSub>
      <a className="beta-btn" href="/beta/pdfs/forms/Amendment.pdf" target="_blank" rel="noopener noreferrer">
        View PDF
      </a>
    </>
  );
}

function MotionSub({ children }: { children: React.ReactNode }) {
  return <div className="beta-sub">{children}</div>;
}

const DOCUSEAL_SPOTS = ['p1-seller', 'p2-seller', 'p2-agent'] as const;
type SpotId = (typeof DOCUSEAL_SPOTS)[number];

export function BetaDocusealPage() {
  const [signed, setSigned] = useState<Set<SpotId>>(new Set());
  const allSigned = DOCUSEAL_SPOTS.every((id) => signed.has(id));

  const signSpot = (id: SpotId) => {
    setSigned((prev) => new Set(prev).add(id));
  };

  const startSigning = () => {
    setSigned(new Set(DOCUSEAL_SPOTS));
  };

  return (
    <div className="beta-app beta-notab" style={{ background: '#F3F4F6' }}>
      <div className="beta-banner">
        <b>BETA</b> · DocuSeal mock
      </div>
      <BackLink to="/beta/portal/joshua">Back</BackLink>
      <MotionHeader />
      <MockMark />
      <MotionSignerNote />
      {allSigned ? (
        <div className="beta-docuseal-signed-banner">Signed (beta mock) · nothing was sent to DocuSeal</div>
      ) : null}
      <FhaPage n={1} src="/beta/img/fha/page-1.png" spotId="p1-seller" signed={signed.has('p1-seller')} onSign={signSpot} />
      <FhaPage n={2} src="/beta/img/fha/page-2.png" agent spotId="p2-seller" signed={signed.has('p2-seller')} onSign={signSpot} agentSpotId="p2-agent" agentSigned={signed.has('p2-agent')} />
      <button
        type="button"
        className="beta-btn"
        style={{ background: allSigned ? '#34C759' : '#E5484D', marginBottom: 24 }}
        onClick={startSigning}
      >
        {allSigned ? 'All spots signed' : 'Start signing'}
      </button>
      <p style={{ textAlign: 'center', color: '#8E8E93', fontSize: 11, margin: '-16px 0 20px' }}>sign.myredeal.com</p>
    </div>
  );
}

function MotionHeader() {
  return (
    <p style={{ background: '#fff', borderBottom: '0.5px solid #E5E5EA', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 22, height: 22, borderRadius: 6, background: '#E5484D' }} />
      <span style={{ fontSize: 15, fontWeight: 700 }}>{DEAL_ADDRESS} - FHA Amendatory</span>
    </p>
  );
}

function MotionSignerNote() {
  return (
    <MotionDiv style={{ margin: '0 10px 10px', background: '#fff', borderRadius: 12, padding: '10px 12px' }}>
      <p style={{ fontSize: 13.5 }}>
        <b>Signing as:</b> Joshua Thomas, Seller, for Resolute Properties LLC
      </p>
      <p style={{ fontSize: 12.5, color: '#6C6C70', marginTop: 3 }}>
        Sign each spot <MoreToggle detail="Tap each Sign spot on both pages." />
      </p>
    </MotionDiv>
  );
}

function MotionDiv({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={style}>{children}</div>;
}

function FhaPage({
  n,
  src,
  agent,
  spotId,
  signed,
  onSign,
  agentSpotId,
  agentSigned,
}: {
  n: number;
  src: string;
  agent?: boolean;
  spotId: SpotId;
  signed: boolean;
  onSign: (id: SpotId) => void;
  agentSpotId?: SpotId;
  agentSigned?: boolean;
}) {
  return (
    <MotionDiv style={{ position: 'relative', margin: '0 10px 12px', background: '#fff', boxShadow: '0 1px 6px rgba(0,0,0,.12)', borderRadius: 4, overflow: 'hidden' }}>
      <img src={src} alt={`FHA amendatory page ${n}`} style={{ display: 'block', width: '100%' }} />
      <MotionDiv style={{ position: 'absolute', left: 10, top: 8, background: '#111', color: '#fff', fontSize: 10, padding: '2px 6px', borderRadius: 6, opacity: 0.8 }}>
        Page {n} of 2
      </MotionDiv>
      <SignHotspot left="19.5%" top={n === 1 ? '68.73%' : '29.46%'} spotId={spotId} signed={signed} onSign={onSign} />
      {agent && agentSpotId != null && agentSigned != null ? (
        <SignHotspot left="19.5%" top="43.34%" blue spotId={agentSpotId} signed={agentSigned} onSign={onSign} />
      ) : null}
    </MotionDiv>
  );
}

function SignHotspot({
  left,
  top,
  blue,
  spotId,
  signed,
  onSign,
}: {
  left: string;
  top: string;
  blue?: boolean;
  spotId: SpotId;
  signed: boolean;
  onSign: (id: SpotId) => void;
}) {
  const color = signed ? '#1d6b38' : blue ? '#1E6FD9' : '#E5484D';
  const bg = signed ? 'rgba(52,199,89,.2)' : blue ? 'rgba(30,111,217,.14)' : 'rgba(229,72,77,.16)';
  return (
    <button
      type="button"
      onClick={() => onSign(spotId)}
      disabled={signed}
      style={{
        position: 'absolute',
        left,
        top,
        width: '24%',
        height: '4.4%',
        background: bg,
        border: `1.5px ${signed ? 'solid' : 'dashed'} ${color}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        fontSize: 10,
        fontWeight: 700,
        boxSizing: 'border-box',
        padding: 0,
        cursor: signed ? 'default' : 'pointer',
        fontFamily: 'inherit',
      }}
    >
      {signed ? '✓ Signed' : '✍ Sign'}
    </button>
  );
}