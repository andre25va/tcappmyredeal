import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import './beta-mockup.css';
import { BetaAuthProvider, useBetaAuth } from './auth/BetaAuthContext';
import { BetaBanner } from './components/BetaUi';
import { BetaCodePage, BetaSignInPage } from './pages/BetaAuthPages';
import {
  BetaBuyerPage,
  BetaBuyerTransactionPage,
  BetaBuyersPage,
  BetaChecklistPage,
  BetaConfirmDatesPage,
  BetaContactsPage,
  BetaDatesPage,
  BetaDraftsPage,
  BetaFormSendPage,
  BetaFormsPage,
  BetaFormViewerPage,
  BetaListingPage,
  BetaListingsPage,
  BetaPortalsListPage,
  BetaSigningPage,
  BetaRecordPage,
  BetaTimelinePage,
  BetaTodayPage,
  BetaTransactionPage,
} from './pages/BetaStaffPages';
import {
  BetaPortalBuyerHome,
  BetaPortalBuyerLayout,
  BetaPortalBuyerMessages,
  BetaPortalJoshuaClosing,
  BetaPortalJoshuaHome,
  BetaPortalJoshuaLayout,
  BetaPortalJoshuaMessages,
  BetaPortalMarcoClosing,
  BetaPortalMarcoHome,
  BetaPortalMarcoLayout,
  BetaPortalMarcoMessages,
  BetaPortalBuyerClosing,
} from './pages/BetaPortalPages';
import { BetaPortalJoshuaSigningReturnPage } from './pages/BetaPortalSigningReturnPage';
import { BetaPortalUnlockPage } from './pages/BetaPortalUnlockPage';
import { BetaPortalClientLoginPage } from './pages/BetaPortalClientLoginPage';
import { BetaStaffPortalReplyPage } from './pages/BetaStaffPortalReply';
import { PortalClientGate, SellerPortalContactsGate } from './components/PortalClientGate';
import { getPortalClientAccess } from './auth/betaPortalAccess';
import { BetaPortalRequestPage } from './chat/BetaPortalRequest';
import { BetaStaffProviders } from './providers/BetaStaffProviders';
import { BetaDealChatPage, BetaInboxPage, BetaTextsPage } from './pages/BetaStaffChatPages';
import { BetaContractPdfPage, BetaExecutedContractPage } from './pages/BetaExecutedContractPage';
import {
  BetaClientUpdatePage,
  BetaDocusealPage,
  BetaDotloopSharePage,
  BetaInspectionSentPage,
  BetaSellerListPage,
  BetaSignedFiledPage,
  BetaSignerEmailPage,
  BetaSigningEmailPage,
  BetaSigningPreviewPage,
} from './pages/BetaMiscPages';

function StaffLayout() {
  return (
    <BetaStaffProviders>
      <StaffLayoutInner />
    </BetaStaffProviders>
  );
}

function StaffLayoutInner() {
  return (
    <div className="beta-app">
      <BetaBanner>sample data · nothing auto-sends</BetaBanner>
      <Outlet />
    </div>
  );
}

function StaffGate() {
  const { session } = useBetaAuth();
  if (!session) return <Navigate to="/beta" replace />;
  return <Outlet />;
}

const BETA_SHELL_CLASS = 'tc-beta-shell';

function BetaSellerPortalContactsPage() {
  const access = getPortalClientAccess();
  const backTo = access === 'marco' ? '/beta/portal/marco' : '/beta/portal/joshua';
  return (
    <div className="beta-app">
      <BetaBanner>Proposed client contact split · sample data</BetaBanner>
      <BetaContactsPage view="seller" backTo={backTo} backLabel="Seller portal" showTabBar={false} />
    </div>
  );
}

export default function BetaApp() {
  useEffect(() => {
    const root = document.getElementById('root');
    document.documentElement.classList.add(BETA_SHELL_CLASS);
    document.body.classList.add(BETA_SHELL_CLASS);
    root?.classList.add(BETA_SHELL_CLASS);
    return () => {
      document.documentElement.classList.remove(BETA_SHELL_CLASS);
      document.body.classList.remove(BETA_SHELL_CLASS);
      root?.classList.remove(BETA_SHELL_CLASS);
    };
  }, []);

  return (
    <BetaAuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/beta" element={<BetaSignInPage />} />
          <Route path="/beta/code" element={<BetaCodePage />} />

          <Route path="/beta/portal/login" element={<BetaPortalClientLoginPage />} />
          <Route
            path="/beta/portal/joshua/signing-return"
            element={
              <PortalClientGate required="joshua">
                <BetaPortalJoshuaSigningReturnPage />
              </PortalClientGate>
            }
          />
          <Route path="/beta/portal/unlock/:side" element={<BetaPortalUnlockPage />} />
          <Route
            path="/beta/portal/joshua"
            element={
              <PortalClientGate required="joshua">
                <BetaPortalJoshuaLayout />
              </PortalClientGate>
            }
          >
            <Route index element={<BetaPortalJoshuaHome />} />
            <Route path="messages" element={<BetaPortalJoshuaMessages />} />
            <Route path="closing" element={<BetaPortalJoshuaClosing />} />
          </Route>
          <Route
            path="/beta/portal/marco"
            element={
              <PortalClientGate required="marco">
                <BetaPortalMarcoLayout />
              </PortalClientGate>
            }
          >
            <Route index element={<BetaPortalMarcoHome />} />
            <Route path="messages" element={<BetaPortalMarcoMessages />} />
            <Route path="closing" element={<BetaPortalMarcoClosing />} />
          </Route>
          <Route
            path="/beta/portal/joshua/request"
            element={
              <PortalClientGate required="joshua">
                <BetaPortalRequestPage clientKey="joshua" portalHome="/beta/portal/joshua" portalLabel="Seller portal" />
              </PortalClientGate>
            }
          />
          <Route
            path="/beta/portal/marco/request"
            element={
              <PortalClientGate required="marco">
                <BetaPortalRequestPage clientKey="marco" portalHome="/beta/portal/marco" portalLabel="Seller portal" />
              </PortalClientGate>
            }
          />
          <Route
            path="/beta/portal/buyer"
            element={
              <PortalClientGate required="buyer">
                <BetaPortalBuyerLayout />
              </PortalClientGate>
            }
          >
            <Route index element={<BetaPortalBuyerHome />} />
            <Route path="messages" element={<BetaPortalBuyerMessages />} />
            <Route path="closing" element={<BetaPortalBuyerClosing />} />
          </Route>
          <Route
            path="/beta/portal/buyer/request"
            element={
              <PortalClientGate required="buyer">
                <BetaPortalRequestPage clientKey="buyer" portalHome="/beta/portal/buyer" portalLabel="Buyer portal" />
              </PortalClientGate>
            }
          />
          <Route path="/beta/docuseal" element={<BetaDocusealPage />} />
          <Route path="/beta/contract/:versionId" element={<BetaContractPdfPage />} />
          <Route path="/beta/executed-contract" element={<BetaExecutedContractPage />} />
          <Route path="/beta/signer-email" element={<BetaSignerEmailPage />} />
          <Route
            path="/beta/contacts/seller"
            element={
              <SellerPortalContactsGate>
                <BetaSellerPortalContactsPage />
              </SellerPortalContactsGate>
            }
          />
          <Route
            path="/beta/contacts/buyer"
            element={
              <PortalClientGate required="buyer">
                <div className="beta-app">
                  <BetaBanner>Proposed client contact split · sample data</BetaBanner>
                  <BetaContactsPage view="buyer" backTo="/beta/portal/buyer" backLabel="Buyer portal" showTabBar={false} />
                </div>
              </PortalClientGate>
            }
          />

          <Route element={<StaffGate />}>
            <Route element={<StaffLayout />}>
              <Route path="/beta/today" element={<BetaTodayPage />} />
              <Route path="/beta/listings" element={<BetaListingsPage />} />
              <Route path="/beta/listing" element={<BetaListingPage />} />
              <Route path="/beta/deals/:dealId/transaction" element={<BetaTransactionPage />} />
              <Route path="/beta/deals/:dealId/transaction/chat" element={<BetaDealChatPage />} />
              <Route path="/beta/deals/:dealId/record" element={<BetaRecordPage />} />
              <Route path="/beta/deals/:dealId/timeline" element={<BetaTimelinePage />} />
              <Route path="/beta/deals/:dealId/dates" element={<BetaDatesPage />} />
              <Route path="/beta/deals/:dealId/checklist" element={<BetaChecklistPage />} />
              <Route path="/beta/deals/:dealId/contacts" element={<BetaContactsPage view="agent" />} />
              <Route path="/beta/transaction" element={<BetaTransactionPage />} />
              <Route path="/beta/transaction/chat" element={<BetaDealChatPage />} />
              <Route path="/beta/inbox" element={<BetaInboxPage />} />
              <Route path="/beta/texts" element={<BetaTextsPage />} />
              <Route path="/beta/buyers" element={<BetaBuyersPage />} />
              <Route path="/beta/buyer" element={<BetaBuyerPage />} />
              <Route path="/beta/buyer-transaction" element={<BetaBuyerTransactionPage />} />
              <Route path="/beta/drafts" element={<BetaDraftsPage />} />
              <Route path="/beta/signing" element={<BetaSigningPage />} />
              <Route path="/beta/portals" element={<BetaPortalsListPage />} />
              <Route path="/beta/portal-reply/:clientKey" element={<BetaStaffPortalReplyPage />} />
              <Route path="/beta/record" element={<BetaRecordPage />} />
              <Route path="/beta/timeline" element={<BetaTimelinePage />} />
              <Route path="/beta/checklist" element={<BetaChecklistPage />} />
              <Route path="/beta/dates" element={<BetaDatesPage />} />
              <Route path="/beta/confirm-dates" element={<BetaConfirmDatesPage />} />
              <Route path="/beta/forms" element={<BetaFormsPage />} />
              <Route path="/beta/form" element={<BetaFormViewerPage />} />
              <Route path="/beta/form-send" element={<BetaFormSendPage />} />
              <Route path="/beta/contacts" element={<BetaContactsPage view="agent" />} />
              <Route path="/beta/seller-list" element={<BetaSellerListPage />} />
              <Route path="/beta/client-update" element={<BetaClientUpdatePage />} />
              <Route path="/beta/dotloop-share" element={<BetaDotloopSharePage />} />
              <Route path="/beta/inspection-sent" element={<BetaInspectionSentPage />} />
              <Route path="/beta/signing-email" element={<BetaSigningEmailPage />} />
              <Route path="/beta/signing-preview" element={<BetaSigningPreviewPage />} />
              <Route path="/beta/signed-filed" element={<BetaSignedFiledPage />} />
            </Route>
          </Route>

          <Route path="/beta/*" element={<Navigate to="/beta" replace />} />
        </Routes>
      </BrowserRouter>
    </BetaAuthProvider>
  );
}