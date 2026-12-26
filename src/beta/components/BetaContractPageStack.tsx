import React from 'react';
import type { ContractVersion2400 } from '../data/contracts2400';
import { CONTRACT_2400_PAGE_COUNT, contractPageImageUrls } from '../data/contracts2400';

export function BetaContractPageStack({ doc }: { doc: ContractVersion2400 }) {
  const urls = contractPageImageUrls(doc);
  return (
    <div className="beta-contract-pages" aria-label={`${doc.pageHeading} pages`}>
      {urls.map((src, i) => (
        <figure key={src} className="beta-contract-page">
          <img
            src={src}
            alt={`${doc.pageHeading} page ${i + 1} of ${CONTRACT_2400_PAGE_COUNT}`}
            className="beta-contract-page-img"
            width={1200}
            height={1553}
            loading={i < 2 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </figure>
      ))}
    </div>
  );
}