const SIGN_HOST = 'sign.myredeal.com';

/** Beta allowlist — only 2400 Joshua FHA slug. */
export const BETA_DOCUSEAL_SLUG_FHA_JOSHUA = 'Cq1yTMQWQ2x5qa';

export function isAllowedBetaDocusealSlug(slug: string): boolean {
  return slug === BETA_DOCUSEAL_SLUG_FHA_JOSHUA;
}

import { signingDateIsoNoonUtc } from './betaSigningStore';

export function parseSignedDateFromDocusealHtml(html: string): string | null {
  const m = html.match(/Signed on\s+([^<\n]+)/i);
  if (!m) return null;
  const raw = m[1].trim();
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return signingDateIsoNoonUtc(d.toISOString());
}

export function docusealStatusFromResponse(finalUrl: string, html: string): {
  status: 'signed' | 'pending';
  signed_at: string | null;
} {
  const completed = finalUrl.includes('/completed') || /Signed on/i.test(html);
  if (!completed) {
    return { status: 'pending', signed_at: null };
  }
  return { status: 'signed', signed_at: parseSignedDateFromDocusealHtml(html) };
}

export async function fetchDocusealSubmitterStatus(slug: string): Promise<{
  status: 'signed' | 'pending';
  signed_at: string | null;
}> {
  if (!isAllowedBetaDocusealSlug(slug)) {
    throw new Error('slug not allowed');
  }
  const url = `https://${SIGN_HOST}/s/${slug}`;
  const res = await fetch(url, { redirect: 'follow' });
  const html = await res.text();
  return docusealStatusFromResponse(res.url, html);
}