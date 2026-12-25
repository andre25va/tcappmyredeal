import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AIChat } from '../../components/AIChat';
import { AuthProvider, useAuth } from '../../contexts/AuthContext';
import type { TCProfile } from '../../contexts/AuthContext';
import { sessionPhoneForStaff, useBetaAuth } from '../auth/BetaAuthContext';
import { ADMIN_EMAIL } from '../data/sample2400';

const BETA_TC_TOKEN = 'tc-beta-staff-preview';

function betaStaffProfile(phoneDigits: string): TCProfile {
  return {
    id: 'beta-tc-staff',
    phone: phoneDigits,
    name: 'Beta TC Staff',
    email: ADMIN_EMAIL,
    role: 'tc',
    timezone: 'America/Chicago',
    initials: 'BT',
    avatar_color: '#007AFF',
    is_active: true,
    last_login: null,
    created_at: new Date().toISOString(),
    orgMemberships: [
      {
        membershipId: 'beta-mem',
        orgId: 'beta-org',
        orgName: 'Andre Vargas Team',
        orgCode: 'AVT',
        roleInOrg: 'tc',
        status: 'active',
      },
    ],
  };
}

function BetaStaffAuthBridge() {
  const { session } = useBetaAuth();
  const { token, login } = useAuth();

  useEffect(() => {
    if (!session || token === BETA_TC_TOKEN) return;
    if (token && token !== BETA_TC_TOKEN) return;
    login(BETA_TC_TOKEN, betaStaffProfile(sessionPhoneForStaff(session)));
  }, [session, token, login]);

  return null;
}

function BetaCommandAi() {
  const navigate = useNavigate();
  return (
    <AIChat
      onNavigateToDeal={() => navigate('/beta/transaction')}
      onSetView={(view) => {
        if (view === 'inbox') navigate('/beta/inbox');
        else if (view === 'texts') navigate('/beta/texts');
        else if (view === 'dashboard') navigate('/beta/today');
        else if (view === 'transactions') navigate('/beta/listings');
      }}
    />
  );
}

/** Staff beta shell: real AuthProvider + TC Command AI floating chat. */
export function BetaStaffProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <BetaStaffAuthBridge />
      <div className="beta-staff-root">
        {children}
        <BetaCommandAi />
      </div>
    </AuthProvider>
  );
}
