import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { contractVersionById, CONTRACT_2400_VERSIONS } from '../data/contracts2400';
import { DEAL_ADDRESS } from '../data/sample2400';
import { BackLink, MockMark } from '../components/BetaUi';

function ContractPdfView({ versionId }: { versionId: string }) {
  const doc = contractVersionById(versionId);
  if (!doc) return <Navigate to="/beta/timeline" replace />;

  return (
    <div className="beta-app beta-notab beta-pdf-viewer-page">
      <div className="beta-banner">
        <b>BETA</b> · contract PDF
      </div>
      <BackLink to="/beta/timeline">Timeline</BackLink>
      <MockMark />
      <div className="beta-pdf-viewer-head">
        <p className="beta-pdf-version-label">{doc.versionLabel}</p>
        <h1 className="beta-pdf-viewer-title">{doc.pageHeading}</h1>
        <p className="beta-sub" style={{ margin: '4px 0 0' }}>
          {DEAL_ADDRESS} · 16 pages
        </p>
        <p className="beta-d" style={{ marginTop: 6 }}>
          {doc.metaLine}
        </p>
        <p className="beta-d" style={{ marginTop: 4 }}>
          Resolute Properties LLC · Sheyla Pacheco Erazo &amp; Damian Santos
        </p>
      </div>
      <iframe title={`${doc.pageHeading} PDF`} className="beta-pdf-frame" src={doc.pdf} />
      <OpenPdfLink href={doc.pdf} />
      <div className="beta-pdf-viewer-foot">
        <Link className="beta-btn2" to="/beta/timeline" style={{ display: 'block', textAlign: 'center' }}>
          Back to timeline
        </Link>
      </div>
    </div>
  );
}

function OpenPdfLink({ href }: { href: string }) {
  return (
    <p className="beta-pdf-direct-link">
      <a href={href} className="beta-back" style={{ fontSize: 15 }}>
        Open PDF file
      </a>
      <span className="beta-d"> · inline viewer if your browser supports it</span>
    </p>
  );
}

export function BetaContractPdfPage() {
  const { versionId } = useParams<{ versionId: string }>();
  return <ContractPdfView versionId={versionId ?? ''} />;
}

/** Legacy route — same as executed version. */
export function BetaExecutedContractPage() {
  return <ContractPdfView versionId={CONTRACT_2400_VERSIONS.executed.id} />;
}