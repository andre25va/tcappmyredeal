import React from 'react';
import { Link } from 'react-router-dom';
import {
  DEAL_ADDRESS,
  EXECUTED_CONTRACT_2400_PDF,
} from '../data/sample2400';
import { BackLink, MockMark } from '../components/BetaUi';

/** In-app shell around the executed PDF; file is served inline as application/pdf. */
export function BetaExecutedContractPage() {
  return (
    <div className="beta-app beta-notab beta-pdf-viewer-page">
      <div className="beta-banner">
        <b>BETA</b> · executed contract
      </div>
      <BackLink to="/beta/timeline">Timeline</BackLink>
      <MockMark />
      <div className="beta-pdf-viewer-head">
        <h1 className="beta-pdf-viewer-title">Executed contract</h1>
        <p className="beta-sub" style={{ margin: '4px 0 0' }}>
          {DEAL_ADDRESS} · Dec 16, 2026 · 16 pages
        </p>
        <p className="beta-d" style={{ marginTop: 6 }}>
          Resolute Properties LLC · Sheyla Pacheco Erazo &amp; Damian Santos
        </p>
      </div>
      <iframe
        title="Executed contract PDF"
        className="beta-pdf-frame"
        src={EXECUTED_CONTRACT_2400_PDF}
      />
      <div className="beta-pdf-viewer-foot">
        <Link className="beta-btn2" to="/beta/timeline" style={{ display: 'block', textAlign: 'center' }}>
          Back to timeline
        </Link>
      </div>
    </div>
  );
}