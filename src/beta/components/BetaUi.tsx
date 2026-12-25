import React, { useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function MockMark() {
  return <div className="beta-mockmark">MOCKUP</div>;
}

export function BetaBanner({ children }: { children: React.ReactNode }) {
  return (
    <div className="beta-banner">
      <b>BETA</b> · {children}
    </div>
  );
}

export function MoreToggle({ detail }: { detail: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="beta-more"
        aria-controls={id}
        aria-expanded={open}
        aria-label="More info"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '−' : '+'}
      </button>
      <div className={`beta-morebox${open ? ' open' : ''}`} id={id}>
        {detail}
      </div>
    </>
  );
}

export function BackLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <div className="beta-nav">
      <Link className="beta-back" to={to}>
        ‹ {children}
      </Link>
      <div />
    </div>
  );
}

const TAB_PATHS = [
  { key: 'today', to: '/beta/today', label: 'Today' },
  { key: 'listings', to: '/beta/listings', label: 'Listings' },
  { key: 'buyers', to: '/beta/buyers', label: 'Buyers' },
  { key: 'drafts', to: '/beta/drafts', label: 'Drafts' },
  { key: 'signing', to: '/beta/signing', label: 'Signing' },
] as const;

export function BetaTabBar({ active }: { active: (typeof TAB_PATHS)[number]['key'] }) {
  const { pathname } = useLocation();
  return (
    <nav className="beta-tab" aria-label="Main">
      {TAB_PATHS.map((tab) => {
        const on = tab.key === active || pathname === tab.to;
        return (
          <Link key={tab.key} to={tab.to} className={on ? 'on' : ''}>
            <TabIcon kind={tab.key} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function TabIcon({ kind }: { kind: (typeof TAB_PATHS)[number]['key'] }) {
  const props = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, viewBox: '0 0 24 24' };
  switch (kind) {
    case 'today':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );
    case 'listings':
      return (
        <svg {...props}>
          <path d="M3 11 12 4l9 7v9H3z" />
        </svg>
      );
    case 'buyers':
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M16 14.6c2.6.2 4.6 1.9 5.3 5" />
        </svg>
      );
    case 'drafts':
      return (
        <svg {...props}>
          <path d="M5 3h10l4 4v14H5z" />
          <path d="M8 12h8M8 16h6" />
        </svg>
      );
    case 'signing':
      return (
        <svg {...props}>
          <path d="M4 20c4-1 5-12 8-12s0 9 3 9 3-4 5-4" />
        </svg>
      );
    default:
      return null;
  }
}

export function BetaToastAction({
  label,
  toast,
}: {
  label: string;
  toast: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <>
      <button
        type="button"
        style={{ color: '#007AFF', fontSize: 15, background: 'none', border: 0, cursor: 'pointer' }}
        onClick={() => setShow(true)}
      >
        {label}
      </button>
      <div className={`beta-toast${show ? ' show' : ''}`}>{toast}</div>
    </>
  );
}

export function TimelineList({ items }: { items: import('../data/sample2400').TimelineItem[] }) {
  return (
    <div className="beta-group">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        const dotStyle =
          item.dot === 'done'
            ? { background: '#34C759' }
            : item.dot === 'now'
              ? { background: '#fff', border: '3px solid #FF9F0A', boxSizing: 'border-box' as const }
              : { background: '#C7C7CC' };
        const body = (
          <>
            <div style={{ fontSize: 12, color: '#6C6C70' }}>{item.when}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{item.title}</div>
            {item.detail ? <div className="beta-d">{item.detail}</div> : null}
          </>
        );
        return (
          <div key={`${item.when}-${item.title}`} style={{ display: 'flex', gap: 12, padding: '0 14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 14 }}>
              <div
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: 7,
                  marginTop: 14,
                  ...dotStyle,
                }}
              />
              {!isLast && <div style={{ width: 2, flex: 1, background: '#E5E5EA' }} />}
            </div>
            {item.route ? (
              <Link
                to={item.route}
                className="beta-timeline-link"
                style={{
                  flex: 1,
                  padding: '9px 0',
                  borderBottom: isLast ? undefined : '0.5px solid #E5E5EA',
                }}
              >
                {body}
                <span className="beta-timeline-chev" aria-hidden>
                  ›
                </span>
              </Link>
            ) : (
              <div
                style={{
                  flex: 1,
                  padding: '9px 0',
                  borderBottom: isLast ? undefined : '0.5px solid #E5E5EA',
                }}
              >
                {body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ChecklistList({ items }: { items: import('../data/sample2400').ChecklistItem[] }) {
  return (
    <div className="beta-group">
      {items.map((item) => {
        const icon =
          item.status === 'done' ? (
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                background: '#34C759',
                color: '#fff',
                fontSize: 13,
                lineHeight: '22px',
                textAlign: 'center',
                flex: 'none',
              }}
            >
              ✓
            </div>
          ) : item.status === 'now' ? (
            <div style={{ width: 22, height: 22, borderRadius: 11, background: '#FF9F0A', flex: 'none' }} />
          ) : (
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                border: '2px solid #C7C7CC',
                flex: 'none',
                boxSizing: 'border-box',
              }}
            />
          );
        const rowInner = (
          <>
            {icon}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>{item.title}</div>
              <div className="beta-d">{item.sub}</div>
            </div>
            <div style={{ fontSize: 12, color: '#6C6C70', textAlign: 'right', maxWidth: 90 }}>{item.when}</div>
            {item.route ? <span className="beta-chev">›</span> : null}
          </>
        );
        return item.route ? (
          <Link key={item.title} to={item.route} className="beta-row beta-row-link" style={{ alignItems: 'center', padding: '10px 14px' }}>
            {rowInner}
          </Link>
        ) : (
          <div key={item.title} className="beta-row" style={{ alignItems: 'center', padding: '10px 14px' }}>
            {rowInner}
          </div>
        );
      })}
    </div>
  );
}