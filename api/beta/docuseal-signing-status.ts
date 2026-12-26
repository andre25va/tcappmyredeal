import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  BETA_DOCUSEAL_SLUG_FHA_JOSHUA,
  fetchDocusealSubmitterStatus,
  isAllowedBetaDocusealSlug,
} from '../../src/beta/signing/docusealSigningParse';

/** Beta-only: read public DocuSeal submitter page (redirect to /completed when signed). No API key. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const slug = typeof req.query.slug === 'string' ? req.query.slug : BETA_DOCUSEAL_SLUG_FHA_JOSHUA;
  if (!isAllowedBetaDocusealSlug(slug)) {
    return res.status(403).json({ error: 'Not available for this slug' });
  }

  try {
    const status = await fetchDocusealSubmitterStatus(slug);
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
    return res.status(200).json({
      slug,
      title: 'FHA Amendatory',
      sent_at: '2026-12-23T14:00:00.000Z',
      ...status,
      source: 'docuseal_public_page',
    });
  } catch (e) {
    console.error('docuseal-signing-status', e);
    return res.status(502).json({ error: 'Could not read DocuSeal status' });
  }
}