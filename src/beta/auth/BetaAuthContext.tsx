import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { BETA_OTP_CODE } from '../data/sample2400';

const STORAGE_KEY = 'tc-beta-session';

interface BetaSession {
  phoneDigits: string;
}

interface BetaAuthContextValue {
  session: BetaSession | null;
  pendingPhone: string | null;
  setPendingPhone: (phone: string | null) => void;
  requestCode: (phoneDigits: string) => { ok: boolean; error?: string };
  verifyCode: (code: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const BetaAuthContext = createContext<BetaAuthContextValue | null>(null);

function loadSession(): BetaSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BetaSession;
    if (parsed?.phoneDigits?.length === 10) return parsed;
  } catch {
    /* ignore */
  }
  return null;
}

export function BetaAuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<BetaSession | null>(() => loadSession());
  const [pendingPhone, setPendingPhone] = useState<string | null>(null);

  const requestCode = useCallback((phoneDigits: string) => {
    if (phoneDigits.replace(/\D/g, '').length !== 10) {
      return { ok: false, error: 'Enter a valid 10-digit phone number.' };
    }
    const digits = phoneDigits.replace(/\D/g, '');
    setPendingPhone(digits);
    return { ok: true };
  }, []);

  const verifyCode = useCallback(
    (code: string) => {
      const digits = code.replace(/\D/g, '');
      if (!pendingPhone) return { ok: false, error: 'Start with your phone number.' };
      if (digits !== BETA_OTP_CODE) {
        return { ok: false, error: 'Code does not match the beta sample message.' };
      }
      const next = { phoneDigits: pendingPhone };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSession(next);
      setPendingPhone(null);
      return { ok: true };
    },
    [pendingPhone],
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setPendingPhone(null);
  }, []);

  const value = useMemo(
    () => ({ session, pendingPhone, setPendingPhone, requestCode, verifyCode, logout }),
    [session, pendingPhone, requestCode, verifyCode, logout],
  );

  return <BetaAuthContext.Provider value={value}>{children}</BetaAuthContext.Provider>;
}

export function useBetaAuth() {
  const ctx = useContext(BetaAuthContext);
  if (!ctx) throw new Error('useBetaAuth outside provider');
  return ctx;
}