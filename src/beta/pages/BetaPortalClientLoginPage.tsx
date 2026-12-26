import React, { useState } from 'react';
import { AlertCircle, Loader2, Lock, Phone } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { MockMark } from '../components/BetaUi';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { clearPortalClientAccess, getPortalClientAccess } from '../auth/betaPortalAccess';
import {
  completeBetaPortalLogin,
  pathAllowedForClient,
  portalHomeForClient,
  verifyBetaPortalClientLogin,
} from '../auth/betaPortalClientAuth';

/**
 * Mirrors the production client portal login in portal/src/App.tsx
 * (phone + PIN, no country code required).
 */
export function BetaPortalClientLoginPage() {
  const { session } = useBetaAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const existing = getPortalClientAccess();
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (existing && !session) {
    return <Navigate to={portalHomeForClient(existing)} replace />;
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = verifyBetaPortalClientLogin(phone, pin);
    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }
    completeBetaPortalLogin(result.clientKey);
    const from = (location.state as { from?: string } | null)?.from;
    const dest =
      from && pathAllowedForClient(from, result.clientKey) ? from : portalHomeForClient(result.clientKey);
    navigate(dest, { replace: true });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B2C5E] to-[#2a3a7a] p-4 flex flex-col tc-beta-shell">
      <div className="max-w-lg mx-auto w-full flex-1">
        <div className="bg-white rounded-t-2xl shadow-xl px-8 pt-8 pb-6 relative">
          <MockMark />
          <div className="flex items-center justify-center mb-5">
            <span className="text-3xl font-bold tracking-tight">
              <span className="text-[#1B2C5E]">my</span>
              <span className="text-[#F4B942]">RE</span>
              <span className="text-[#1B2C5E]">deal</span>
            </span>
          </div>
          <h1 className="text-xl font-bold text-center text-[#1B2C5E] mb-1">Client Portal</h1>
          <p className="text-center text-gray-400 text-sm mb-2">Enter your phone number and PIN to access your deals</p>
          <p className="text-center text-[#8E8E93] text-xs mb-5">Beta sample · sign-in stays in this browser only</p>
          <div className="flex items-center gap-2 justify-center">
            <div className="h-1.5 w-16 rounded-full bg-[#F4B942]" />
            <div className="h-1.5 w-16 rounded-full bg-gray-200" />
          </div>
        </div>
        <div className="bg-white shadow-xl rounded-b-2xl px-8 py-7 border-t border-gray-100">
          {error ? (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          ) : null}
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#1B2C5E] mb-1.5" htmlFor="beta-portal-phone">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="beta-portal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#F4B942] focus:outline-none text-gray-700 transition"
                  required
                  autoComplete="tel"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1B2C5E] mb-1.5" htmlFor="beta-portal-pin">
                PIN
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="beta-portal-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="••••"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#F4B942] focus:outline-none text-gray-700 tracking-widest text-center text-lg transition"
                  required
                  autoComplete="current-password"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">Your PIN was provided by your Transaction Coordinator</p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B2C5E] text-white font-semibold py-3 rounded-xl hover:bg-[#0f1a38] transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Access My Deals'
              )}
            </button>
          </form>
          <button
            type="button"
            className="w-full text-sm text-gray-500 mt-4 hover:text-[#1B2C5E]"
            onClick={() => clearPortalClientAccess()}
          >
            Sign out of portal on this device
          </button>
        </div>
        <div className="mt-6 text-center text-white/70 text-xs pb-4">
          <p>
            TC staff preview:{' '}
            <Link to="/beta" className="font-semibold text-white hover:underline">
              sign in to the TC app
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}