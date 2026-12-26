import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import type { BetaClientKey } from '../chat/betaPortalStore';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { getPortalClientAccess, isSellerPortalClient } from '../auth/betaPortalAccess';

/** Beta-only: one portal client per browser session; staff session bypasses for preview. */
export function PortalClientGate({ required, children }: { required: BetaClientKey; children: React.ReactNode }) {
  const { session } = useBetaAuth();
  const access = getPortalClientAccess();
  const location = useLocation();
  if (session) return <>{children}</>;
  if (access === required) return <>{children}</>;
  return <Navigate to="/beta/portal/login" replace state={{ from: location.pathname }} />;
}

/** Seller contacts — Joshua or Marco session only (not buyer). */
export function SellerPortalContactsGate({ children }: { children: React.ReactNode }) {
  const { session } = useBetaAuth();
  const access = getPortalClientAccess();
  const location = useLocation();
  if (session) return <>{children}</>;
  if (access && isSellerPortalClient(access)) return <>{children}</>;
  return <Navigate to="/beta/portal/login" replace state={{ from: location.pathname }} />;
}