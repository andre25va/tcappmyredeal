import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useBetaAuth } from '../auth/BetaAuthContext';
import { ADMIN_EMAIL, BETA_OTP_CODE } from '../data/sample2400';
import { BetaBanner, MockMark, MoreToggle } from '../components/BetaUi';

export function BetaSignInPage() {
  const { session, requestCode } = useBetaAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (session) return <Navigate to="/beta/today" replace />;

  const digits = phone.replace(/\D/g, '').slice(0, 10);

  const onContinue = () => {
    const res = requestCode(digits);
    if (!res.ok) {
      setError(res.error ?? 'Invalid phone');
      return;
    }
    navigate('/beta/code');
  };

  return (
    <div className="beta-app beta-notab">
      <div className="beta-signin-bg" aria-hidden />
      <BetaBanner>Sample login only. No SMS is sent. Use code {BETA_OTP_CODE} on the next screen.</BetaBanner>
      <MockMark />
      <div style={{ position: 'relative', textAlign: 'center', marginTop: 26, fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#6C6C70' }}>
        MYBIZ LINE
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
        <label htmlFor="beta-phone" style={{ display: 'block', marginTop: 22, fontSize: 13, color: '#6C6C70' }}>
          Username
        </label>
        <input
          id="beta-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Phone number"
          value={formatPhone(digits)}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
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
        <button type="button" className="beta-btn" disabled={digits.length !== 10} onClick={onContinue}>
          Continue
        </button>
      </div>
      <div className="beta-sub" style={{ textAlign: 'center', marginTop: 8 }}>
        <MoreToggle detail="The code fills in from the text message, so you don't type it. In beta, open the sample text on the code screen instead." />
      </div>
      <div
        style={{
          position: 'relative',
          margin: '18px 18px 0',
          background: 'rgba(255,255,255,.82)',
          borderRadius: 14,
          padding: '10px 14px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 12, color: '#6C6C70' }}>Admin account</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>{ADMIN_EMAIL}</div>
      </div>
    </div>
  );
}

function formatPhone(digits: string) {
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function BetaCodePage() {
  const { pendingPhone, verifyCode, session } = useBetaAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (session) return <Navigate to="/beta/today" replace />;
  if (!pendingPhone) return <Navigate to="/beta" replace />;

  const masked = '+1 (•••) •••-••••';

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
      <BetaBanner>Sample text only · code {BETA_OTP_CODE}</BetaBanner>
      <MockMark />
      <div style={{ margin: '150px 18px 0', background: 'rgba(255,255,255,.82)', borderRadius: 26, padding: '0 0 22px' }}>
        <div style={{ margin: '-34px 14px 0', background: '#fff', borderRadius: 16, boxShadow: '0 6px 20px rgba(0,0,0,.10)', padding: '10px 12px' }}>
          <div style={{ fontSize: 13, color: '#3A3A3C' }}>
            <b>Messages</b> · now
          </div>
          <div style={{ fontSize: 13, marginTop: 4 }}>Your MyBiz Line code is {BETA_OTP_CODE}.</div>
        </div>
        <div style={{ textAlign: 'center', fontSize: 28, fontWeight: 700, marginTop: 30 }}>Enter the code</div>
        <div style={{ textAlign: 'center', color: '#6C6C70', fontSize: 15, marginTop: 6 }}>Sent to {masked}</div>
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
            Change phone number
          </Link>
        </p>
      </div>
    </div>
  );
}