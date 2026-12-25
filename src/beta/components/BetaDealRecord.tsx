import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listDealRecord2400 } from '../data/betaDealRecordStore';
import { MoreToggle } from './BetaUi';

export function BetaDealRecord() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    window.addEventListener('tc-beta-record-update', bump);
    return () => window.removeEventListener('tc-beta-record-update', bump);
  }, []);
  void tick;

  const items = listDealRecord2400();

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

function DealRecordRow({ item }: { item: import('../data/record2400').DealRecordItem }) {
  const inner = (
    <>
      <div className="beta-d" style={{ margin: 0 }}>
        {item.date}
      </div>
      <div className="beta-t" style={{ fontSize: 15 }}>
        {item.title}
      </div>
      {item.detail ? <div className="beta-d">{item.detail}</div> : null}
    </>
  );

  if (item.href) {
    return (
      <a className="beta-row beta-record-row" href={item.href} target="_blank" rel="noopener noreferrer">
        {inner}
        <span className="beta-chev">›</span>
      </a>
    );
  }
  if (item.route) {
    return (
      <Link className="beta-row beta-record-row" to={item.route}>
        {inner}
        <span className="beta-chev">›</span>
      </Link>
    );
  }
  return <div className="beta-row beta-record-row">{inner}</div>;
}