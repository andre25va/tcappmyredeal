import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { BetaClientKey } from '../chat/betaPortalStore';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { getPortalClientAccess } from '../auth/betaPortalAccess';

/** Beta-only: one portal client per browser session; staff session bypasses for preview. */
export function PortalClientGate({ required, children }: { required: BetaClientKey; children: React.ReactNode }) {
  const { session } = useBetaAuth();
  const access = getPortalClientAccess();
  const location = useLocation();
  if (session) return <>{children}</>;
  if (access === required) return <>{children}</>;
  return <Navigate to="/beta/portal/login" replace state={{ from: location.pathname }} />;
}