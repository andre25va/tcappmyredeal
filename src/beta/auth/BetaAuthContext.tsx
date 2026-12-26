import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ADMIN_EMAIL, BETA_OTP_CODE } from '../data/sample2400';

const STORAGE_KEY = 'tc-beta-session';

export type BetaLoginKind = 'phone' | 'email';

export interface BetaSession {
  kind: BetaLoginKind;
  phoneDigits?: string;
  email?: string;
}

export interface BetaPendingChallenge {
  kind: BetaLoginKind;
  phoneDigits?: string;
  email?: string;
}

interface BetaAuthContextValue {
  session: BetaSession | null;
  pendingChallenge: BetaPendingChallenge | null;
  requestCode: (username: string) => { ok: boolean; error?: string };
  verifyCode: (code: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const BetaAuthContext = createContext<BetaAuthContextValue | null>(null);

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(value);
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function parseUsername(username: string): { ok: true; challenge: BetaPendingChallenge } | { ok: false; error: string } {
  const trimmed = username.trim();
  if (!trimmed) {
    return { ok: false, error: 'Enter phone or email.' };
  }
  if (trimmed.includes('@') || /[a-zA-Z]/.test(trimmed)) {
    const email = normalizeEmail(trimmed);
    if (!isValidEmail(email)) {
      return { ok: false, error: 'Enter a valid email.' };
    }
    return { ok: true, challenge: { kind: 'email', email } };
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length !== 10) {
    return { ok: false, error: 'Enter a 10-digit phone or email.' };
  }
  return { ok: true, challenge: { kind: 'phone', phoneDigits: digits } };
}

function loadSession(): BetaSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BetaSession;
    if (parsed?.kind === 'phone' && parsed.phoneDigits?.length === 10) return parsed;
    if (parsed?.kind === 'email' && parsed.email && isValidEmail(parsed.email)) return parsed;
    // legacy
    const legacy = parsed as unknown as { phoneDigits?: string };
    if (legacy?.phoneDigits?.length === 10) {
      return { kind: 'phone', phoneDigits: legacy.phoneDigits };
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function BetaAuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<BetaSession | null>(() => loadSession());
  const [pendingChallenge, setPendingChallenge] = useState<BetaPendingChallenge | null>(null);

  const requestCode = useCallback((username: string) => {
    const parsed = parseUsername(username);
    if (!parsed.ok) return parsed;
    setPendingChallenge(parsed.challenge);
    return { ok: true };
  }, []);

  const verifyCode = useCallback(
    (code: string) => {
      const digits = code.replace(/\D/g, '');
      if (!pendingChallenge) return { ok: false, error: 'Sign in first.' };
      if (digits !== BETA_OTP_CODE) {
        return { ok: false, error: 'Code does not match the beta sample.' };
      }
      const next: BetaSession =
        pendingChallenge.kind === 'email'
          ? { kind: 'email', email: pendingChallenge.email }
          : { kind: 'phone', phoneDigits: pendingChallenge.phoneDigits };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSession(next);
      setPendingChallenge(null);
      return { ok: true };
    },
    [pendingChallenge],
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setPendingChallenge(null);
  }, []);

  const value = useMemo(
    () => ({ session, pendingChallenge, requestCode, verifyCode, logout }),
    [session, pendingChallenge, requestCode, verifyCode, logout],
  );

  return <BetaAuthContext.Provider value={value}>{children}</BetaAuthContext.Provider>;
}

export function useBetaAuth() {
  const ctx = useContext(BetaAuthContext);
  if (!ctx) throw new Error('useBetaAuth outside provider');
  return ctx;
}

/** Staff preview profile phone when user signed in with email. */
export function sessionPhoneForStaff(session: BetaSession): string {
  if (session.kind === 'phone' && session.phoneDigits) return session.phoneDigits;
  return '9135550100';
}