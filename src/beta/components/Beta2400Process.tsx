import React from 'react';
import { Link } from 'react-router-dom';
import { useBetaDeal } from '../hooks/useBetaDeal';
import { MoreToggle } from './BetaUi';

export function Beta2400Now({ showFullTimelineLink = true }: { showFullTimelineLink?: boolean }) {
  const deal = useBetaDeal();
  const step = deal.listingProcessSteps.find((s) => s.n === deal.currentListingStep);
  if (!step) return null;
  return (
  <>
      <div className="beta-sec">
        2400 process{' '}
        <MoreToggle
          detail={deal.listingProcessSteps.map((s) => `${s.n}. ${s.short} — ${s.detail}`).join(' ')}
        />
      </div>
      <div style={{ margin: '0 16px 10px', background: '#FFF7E6', borderRadius: 14, padding: '12px 14px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#8A5A00' }}>
          Step {step.n} · {step.short}
        </div>
        <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.35 }}>{step.detail.split('.')[0]}.</div>
      </div>
      {showFullTimelineLink ? (
        <Link className="beta-row" to="/beta/timeline" style={{ margin: '0 16px 8px', padding: '10px 14px' }}>
          <span className="beta-t" style={{ fontSize: 15, flex: 1 }}>
            Full timeline
          </span>
          <span className="beta-chev">›</span>
        </Link>
      ) : null}
    </>
  );
}