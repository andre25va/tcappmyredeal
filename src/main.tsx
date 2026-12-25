import React from 'react'
import ReactDOM from 'react-dom/client'
import * as Sentry from "@sentry/react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import BetaApp from './beta/BetaApp'
import './index.css'

const isBetaShell =
  typeof window !== 'undefined' &&
  (window.location.pathname === '/beta' || window.location.pathname.startsWith('/beta/'))

Sentry.init({
  dsn: "https://035552f58ff7753a2682b943afa77b11@o4511124980170752.ingest.us.sentry.io/4511663505604608",
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes default
      retry: 2,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      {isBetaShell ? <BetaApp /> : <App />}
    </QueryClientProvider>
  </React.StrictMode>,
)
