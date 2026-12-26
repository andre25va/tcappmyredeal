import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listDealRecord2400 } from '../data/betaDealRecordStore';
import type { DealRecordItem } from '../data/deals/dealViews';
import { useDealId } from '../hooks/useDealId';
import { MoreToggle } from './BetaUi';

export function BetaDealRecord() {
  const dealId = useDealId();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    window.addEventListener('tc-beta-record-update', bump);
    return () => window.removeEventListener('tc-beta-record-update', bump);
  }, []);
  void tick;

  const items = listDealRecord2400(dealId);

  return (
    <>
      <div className="beta-sec">
        Record{' '}
        <MoreToggle detail="New contracts and documents are added to this list. Earlier versions stay here and stay openable. Beta does not delete from the record." />
      </div>
      <div className="beta-group beta-deal-record">
        {items.map((item) => (
          <DealRecordRow key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

function RecordDate({ date }: { date: string }) {
  const m = date.match(/^([A-Za-z]+\s+\d{1,2}),\s*(\d{4})$/);
  if (!m) {
    return <div className="beta-record-date">{date}</div>;
  }
  return (
    <div className="beta-record-date">
      <span className="beta-record-date-md">{m[1]}</span>
      <span className="beta-record-date-y">{m[2]}</span>
    </div>
  );
}

function RecordBody({ item }: { item: DealRecordItem }) {
  return (
    <div className="beta-record-body">
      <div className="beta-t beta-record-title">{item.title}</div>
      {item.detail ? <div className="beta-d beta-record-detail">{item.detail}</div> : null}
    </div>
  );
}

function RecordChevron({ show }: { show: boolean }) {
  return <span className={`beta-record-chev${show ? '' : ' beta-record-chev-empty'}`}>{show ? '›' : ''}</span>;
}

function DealRecordRow({ item }: { item: DealRecordItem }) {
  const hasLink = Boolean(item.href || item.route);
  const content = (
    <>
      <RecordDate date={item.date} />
      <RecordBody item={item} />
      <RecordChevron show={hasLink} />
    </>
  );

  if (item.href) {
    return (
      <a className="beta-row beta-record-row" href={item.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  if (item.route) {
    return (
      <Link className="beta-row beta-record-row" to={item.route}>
        {content}
      </Link>
    );
  }
  return <div className="beta-row beta-record-row">{content}</div>;
}