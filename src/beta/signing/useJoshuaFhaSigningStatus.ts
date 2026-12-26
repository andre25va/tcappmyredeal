import React from 'react';
import { BETA_DOCUSEAL_SLUG_FHA_JOSHUA } from './docusealSigningParse';
import type { BetaContractSubmission, BetaSubmissionStatus } from './betaSigningStore';
import { BETA_FHA_JOSHUA_SUBMISSION_ID, FHA_JOSHUA_DEFAULT } from './betaSigningStore';

export type FhaSigningSource = 'docuseal' | 'default' | 'error';

let inFlight: Promise<{
  submission: BetaContractSubmission;
  source: FhaSigningSource;
}> | null = null;

async function loadFromServer(): Promise<{
  submission: BetaContractSubmission;
  source: FhaSigningSource;
}> {
  const res = await fetch(`/api/beta/docuseal-signing-status?slug=${BETA_DOCUSEAL_SLUG_FHA_JOSHUA}`);
  if (!res.ok) {
    return { submission: FHA_JOSHUA_DEFAULT, source: 'error' };
  }
  const data = (await res.json()) as {
    status: 'signed' | 'pending';
    signed_at: string | null;
    sent_at?: string;
  };
  return {
    submission: {
      ...FHA_JOSHUA_DEFAULT,
      status: data.status === 'signed' ? 'signed' : 'submitted',
      signed_at: data.signed_at,
      sent_at: data.sent_at ?? FHA_JOSHUA_DEFAULT.sent_at,
    },
    source: 'docuseal',
  };
}

export function useJoshuaFhaSigningStatus() {
  const [submission, setSubmission] = React.useState<BetaContractSubmission>(FHA_JOSHUA_DEFAULT);
  const [loading, setLoading] = React.useState(true);
  const [source, setSource] = React.useState<FhaSigningSource>('default');

  const refresh = React.useCallback(async () => {
    setLoading(true);
    inFlight = null;
    const next = await fetchJoshuaFhaStatus();
    setSubmission(next.submission);
    setSource(next.source);
    setLoading(false);
    return next;
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void fetchJoshuaFhaStatus().then((next) => {
      if (cancelled) return;
      setSubmission(next.submission);
      setSource(next.source);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { submission, loading, source, refresh };
}

function fetchJoshuaFhaStatus() {
  if (!inFlight) inFlight = loadFromServer();
  return inFlight;
}

export { BETA_FHA_JOSHUA_SUBMISSION_ID };