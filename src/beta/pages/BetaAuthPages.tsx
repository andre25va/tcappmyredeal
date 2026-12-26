import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { ADMIN_EMAIL, BETA_OTP_CODE } from '../data/sample2400';
import { BetaBanner, MockMark, MoreToggle } from '../components/BetaUi';

export function BetaSignInPage() {
  const { session, requestCode } = useBetaAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  if (session) return <Navigate to="/beta/today" replace />;

  const canContinue = (() => {
    const t = username.trim();
    if (!t) return false;
    if (t.includes('@') || /[a-zA-Z]/.test(t)) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(t.trim());
    }
    return t.replace(/\D/g, '').length === 10;
  })();

  const onUsernameChange = (value: string) => {
    if (value.includes('@') || /[a-zA-Z]/.test(value)) {
      setUsername(value);
      return;
    }
    const digits = value.replace(/\D/g, '').slice(0, 10);
    setUsername(formatPhone(digits));
  };

  const onContinue = () => {
    const res = requestCode(username);
    if (!res.ok) {
      setError(res.error ?? 'Invalid username');
      return;
    }
    navigate('/beta/code');
  };

  const fillAdmin = () => {
    setUsername(ADMIN_EMAIL);
    setError('');
  };

  return (
    <div className="beta-app beta-notab">
      <div className="beta-signin-bg" aria-hidden />
      <BetaBanner>
        Sample login · no SMS or email sent · code {BETA_OTP_CODE} on next screen
      </BetaBanner>
      <MockMark />
      <div style={{ position: 'relative', textAlign: 'center', marginTop: 26, fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6C6C70' }}>
        MyReDeal TC
      </div>
      <div
        style={{
          position: 'relative',
          margin: '72px 18px 0',
          background: 'rgba(255,255,255,.82)',
          borderRadius: 26,
          boxShadow: '0 10px 40px rgba(60,60,90,.10)',
          padding: '28px 18px 24px',
        }}
      >
        <div style={{ textAlign: 'center', fontSize: 28, fontWeight: 700 }}>Sign in</div>
        <label htmlFor="beta-username" style={{ display: 'block', marginTop: 22, fontSize: 13, color: '#6C6C70' }}>
          Username
        </label>
        <input
          id="beta-username"
          type="text"
          inputMode="email"
          autoComplete="username"
          placeholder="Phone or email"
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
          style={{
            display: 'block',
            width: '100%',
            marginTop: 6,
            height: 52,
            border: 0,
            borderRadius: 12,
            background: '#F4F4F6',
            padding: '0 14px',
            fontSize: 18,
          }}
        />
        {error ? <p style={{ color: '#c00', fontSize: 13, marginTop: 8 }}>{error}</p> : null}
      </div>
      <div style={{ position: 'relative', marginTop: 22 }}>
        <button type="button" className="beta-btn" disabled={!canContinue} onClick={onContinue}>
          Continue
        </button>
      </div>
      <div className="beta-sub" style={{ textAlign: 'center', marginTop: 8 }}>
        <MoreToggle detail="Phone or email both work in beta. The next screen shows a sample text or email with the code — nothing is really sent." />
      </div>
      <button
        type="button"
        onClick={fillAdmin}
        style={{
          position: 'relative',
          display: 'block',
          width: 'calc(100% - 36px)',
          margin: '18px 18px 0',
          background: 'rgba(255,255,255,.82)',
          borderRadius: 14,
          padding: '10px 14px',
          textAlign: 'center',
          border: 0,
          cursor: 'pointer',
          font: 'inherit',
        }}
      >
        <div style={{ fontSize: 12, color: '#6C6C70' }}>Admin account</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>{ADMIN_EMAIL}</div>
      </button>
    </div>
  );
}

function formatPhone(digits: string) {
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function maskPhone() {
  return '+1 (•••) •••-••••';
}

function maskEmail(email: string) {
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const show = local.length <= 2 ? '•' : `${local[0]}•••`;
  return `${show}@${domain}`;
}

export function BetaCodePage() {
  const { pendingChallenge, verifyCode, session } = useBetaAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (session) return <Navigate to="/beta/today" replace />;
  if (!pendingChallenge) return <Navigate to="/beta" replace />;

  const isEmail = pendingChallenge.kind === 'email';
  const destination =
    isEmail && pendingChallenge.email ? maskEmail(pendingChallenge.email) : maskPhone();

  const onVerify = () => {
    const res = verifyCode(code);
    if (!res.ok) {
      setError(res.error ?? 'Invalid code');
      return;
    }
    navigate('/beta/today');
  };

  return (
    <div className="beta-app beta-notab">
      <div className="beta-signin-bg" aria-hidden />
      <BetaBanner>Sample only · code {BETA_OTP_CODE}</BetaBanner>
      <MockMark />
      <div style={{ margin: '150px 18px 0', background: 'rgba(255,255,255,.82)', borderRadius: 26, padding: '0 0 22px' }}>
        <div style={{ margin: '-34px 14px 0', background: '#fff', borderRadius: 16, boxShadow: '0 6px 20px rgba(0,0,0,.10)', padding: '10px 12px' }}>
          <div style={{ fontSize: 13, color: '#3A3A3C' }}>
            <b>{isEmail ? 'Mail' : 'Messages'}</b> · now
          </div>
          <div style={{ fontSize: 13, marginTop: 4 }}>
            {isEmail
              ? `Your MyReDeal sign-in code is ${BETA_OTP_CODE}.`
              : `Your MyReDeal code is ${BETA_OTP_CODE}.`}
          </div>
        </div>
        <div style={{ textAlign: 'center', fontSize: 28, fontWeight: 700, marginTop: 30 }}>Enter the code</div>
        <div style={{ textAlign: 'center', color: '#6C6C70', fontSize: 15, marginTop: 6 }}>
          {isEmail ? `Code sent to ${destination}` : `Code sent to ${destination} by text`}
        </div>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          style={{
            display: 'block',
            width: 'calc(100% - 40px)',
            margin: '24px auto 0',
            height: 52,
            textAlign: 'center',
            fontSize: 24,
            letterSpacing: 8,
            borderRadius: 12,
            border: '0',
            background: '#F4F4F6',
          }}
        />
        {error ? <p style={{ color: '#c00', fontSize: 13, textAlign: 'center', marginTop: 8 }}>{error}</p> : null}
        <div style={{ marginTop: 22 }}>
          <button type="button" className="beta-btn" style={{ margin: '0 18px', width: 'calc(100% - 36px)' }} onClick={onVerify}>
            Continue
          </button>
        </div>
        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 14 }}>
          <Link to="/beta" style={{ color: '#007AFF' }}>
            Change username
          </Link>
        </p>
      </div>
    </div>
  );
}