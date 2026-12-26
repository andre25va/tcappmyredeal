# Maintainer guide — TC app beta (Real Estate TC)

This file is for **Real Estate TC** and other AIs that update the beta mockup. Read it before changing anything under `/beta`.

## Where the beta lives

- **Routes:** everything is under `/beta` (see `src/beta/BetaApp.tsx` for the route map).
- **Preview:** [https://tc-app-beta.vercel.app/beta](https://tc-app-beta.vercel.app/beta) (branch `cursor/tc-app-beta-mockup-fce6`, PR 587).
- **Production:** [https://app.myredeal.com](https://app.myredeal.com) is separate. The beta does **not** replace production.

More background: `docs/BETA-TC-APP.md` (process notes for 2400 N 38th St).

## Who updates what (until go-live)

- **Real Estate TC** is the bot that will make updates and changes to this app.
- Until **Andre** says to go live:
  - Work stays on branch **`cursor/tc-app-beta-mockup-fce6`** and the **tc-app-beta** preview only.
  - **Do not merge PR 587.**
  - **Do not deploy** to or change **app.myredeal.com**, the live database, live APIs, Gmail/SMS, DocuSeal, or anything that auto-sends to real people.

## Where deal data lives

**One file per deal** under **`src/beta/data/deals/`**. The 2400 sample is **`deal2400.ts`**. Register new deals in `deals/index.ts`. Legacy paths like `sample2400.ts` re-export for older imports; prefer `getBetaDeal(dealId)` and `dealViews.ts` helpers.

| Location | Purpose |
|----------|---------|
| `deals/deal2400.ts` | **Source of truth:** address, contacts, filing emails, `statusAsOfIso`, `keyDates` (ISO), `record`, `contractVersions[]` (with `pageCount`), checklist, listing process |
| `deals/dealViews.ts` | Build timelines, record rows, checklist display; `contactsForView(dealId, view)` |
| `betaDates.ts` | ISO → display strings (timeline, record, status-as-of) |

**Routes:** canonical staff paths are `/beta/deals/:dealId/transaction`, `…/record`, etc. Legacy `/beta/transaction`, `/beta/record`, … alias **2400-n-38th** so existing links keep working.

**Timelines** use contract **`keyDates`** (ISO) via `buildContractDatesTimeline(dealId, view)`. UI: `TimelineList` (option 2: dates in one column).

**Record** on the deal page is a shortcut only; full list at `/beta/record` or `/beta/deals/2400-n-38th/record`.

**Integrity:** `tests/beta-deal-integrity.test.ts` fails if committed record rows, contract version ids, or key-date lines are removed or changed without updating `deal2400-integrity.snapshot.json`.

**Preview /api/auth:** Vercel preview does not serve production API functions. Staff beta skips live session checks on `/beta/*` (see `AuthContext.tsx`); beta must not depend on the live API.

## Standing rules (Andre)

- **Keep it simple** and mobile-friendly (iPhone Safari).
- **Append-only record:** when new contracts or documents are added, **nothing is deleted**. Every contract version and every record row stays openable.
- **Admin account:** `tc@myredeal.com`.
- **Sign-in (beta):** username is **phone or email**; mock OTP `482913` (no real SMS).
- **Filing emails on the 2400 deal** must stay visible: edit `skyslopeEmail` and `dotloopFolderEmail` in `deal2400.ts`.
- **Contacts:** client and agent views **hide the other side's contacts** (`contactsForView(dealId, view)`).
- **Nothing auto-sends** in beta (mock chat, inbox, signing flows only).

## Inspection timing (contract rule + 2400 sample)

From the executed contract pattern:

1. **Inspection period:** 10 calendar days after the **Effective Date** (contract date), **unless** the buyer's inspection notice comes back earlier — that earlier date **ends** the inspection period.
2. After the seller receives the buyer's Inspection Notice, buyer and seller have **5 calendar days** to resolve.

**2400 N 38th St sample (in `KEY_DATES` today — not auto-calculated for future deals):**

- Effective / contract date: **Dec 16, 2026**
- Inspection notice back / period ended early: **Dec 24, 2026** (detail may note contract 10-day date **Dec 26**)
- Seller inspection response due: **Dec 29, 2026** (5 days from Dec 24)
- **Appraisal due Dec 29** stays its **own row** on the timeline (do not merge with seller response)

When adding new deals later, set dates explicitly in `KEY_DATES` (or successor data files); do not assume this math runs in code yet.

## How to check a change

1. **`npm run build`** (and tests if you touched logic).
2. Open the beta at **phone width** (~390px): deal page `/beta/transaction`, Record `/beta/record`, portals, contract pages `/beta/contract/executed` etc.
3. **Scroll** works on `/beta` (`tc-beta-shell` in `BetaApp.tsx`).
4. **PDFs / contracts on iPhone:** stacked full-width page images (`BetaContractPageStack`), not cropped iframes; **Open PDF** and **Print** on contract pages. PDFs must stay **Apple-friendly** (inline PDF, no encryption/JS for the file link path).

## Client portals (seller / buyer)

- Routes: `/beta/portal/joshua`, `/beta/portal/buyer` (+ `/messages`, `/request`). Each client sees **only their thread** in Messages (`listPortalMessages` filters by `clientKey`).
- **Client view vs staff view:** sellers do not see buyer-only checklist/timeline wording; buyers do not see seller actions (FHA Sign, “your inspection response”) or staff notes on the seller response date. Staff checklist/timeline on the deal page is unchanged.
- **Beta client login (not production auth):** `/beta/portal/login` — same phone + PIN pattern as `portal/src/App.tsx`. No `+1` required (10-digit US, optional formatting). Beta-only seller portals on 2400 N 38th St: Joshua Thomas · `8166793665` · PIN `1234` → `/beta/portal/joshua` (`canSignFha`); Marco Bermudez · `8163327042` · PIN `1234` → `/beta/portal/marco` (seller-side, **no DocuSeal sign**). `sessionStorage` key `tc-beta-portal-client` = `joshua` | `marco` | `buyer`. Do not print PINs on the login UI. Wrong-side URLs redirect to login unless the user has a **staff** beta session (preview from `/beta/portals`). Still open without a gate: staff routes, contract PDFs, and other `/beta/*` misc pages — do not put other-side private data there.
- Home: per-side **timeline** (`buildContractDatesTimeline`), **checklist** (`deal.checklist` vs `deal.buyerChecklist`), **checklist PDF** (`checklistPdf` seller · `buyerChecklistPdf` buyer). Seller **Sign** → `deal2400.sellerPortalSignUrl` (no buyer signing link on file).
- Messages: `BetaPortalMessages.tsx` + `betaPortalStore.ts` (**localStorage only** — not synced across devices). Seeds are marked **Sample** in the UI and excluded from **From clients**. Staff reply: `/beta/portal-reply/joshua` | `buyer` on the staff deal (append outbound to the same store).
- **FHA signing status (beta):** Seller portal calls **`GET /api/beta/docuseal-signing-status`** (Vercel serverless). The handler reads the public DocuSeal submitter URL for the allowlisted slug (`Cq1yTMQWQ2x5qa` on 2400 FHA) — redirect to `/completed` and “Signed on …” text — **no DocuSeal API key in the browser**. Same signed state on any device after deploy (not localStorage). Local `vite` dev has no API unless `vercel dev`. Production app should keep using webhook → `contract_submissions`.
- Contacts: `/beta/contacts/seller` and `/beta/contacts/buyer` — gated like portals (`contactsForView`).

## Key UI files (quick map)

- Routes & shell: `src/beta/BetaApp.tsx`, `src/beta/beta-mockup.css`
- Deal page: `src/beta/pages/BetaStaffPages.tsx` (`BetaTransactionPage`)
- Portals: `src/beta/pages/BetaPortalPages.tsx`
- Contracts: `src/beta/pages/BetaExecutedContractPage.tsx`, `public/beta/pdfs/`, `public/beta/contract-pages/`

When in doubt: beta-only, append-only, no merge to production without Andre.