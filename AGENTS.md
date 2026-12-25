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

Sample deal data is in **`src/beta/data/`**. Edit these files (or add parallel ones for new sample deals); do not wire the beta to the live DB.

| File | Purpose |
|------|---------|
| `sample2400.ts` | Address, emails, contacts, **`KEY_DATES`** (contract milestones), portal copy, signing URL |
| `record2400.ts` | Seed rows for the **Record** list (append-only history) |
| `contracts2400.ts` | Contract PDF paths, version labels, routes to `/beta/contract/…` |
| `process2400.ts` | 2400 listing process steps, staff email facts (not the on-deal timeline source) |
| `betaDealRecordStore.ts` | localStorage append for extra record rows in beta |

**Timelines** on the deal page, `/beta/timeline`, and seller/buyer portals are built from **`KEY_DATES`** via `buildContractDatesTimeline()` in `sample2400.ts`. Change contract dates there; timelines follow. UI layout is `TimelineList` in `src/beta/components/BetaUi.tsx` (option 2: dates in one column).

**Record** on `/beta/transaction` is a shortcut only; the full list is **`/beta/record`** (`BetaDealRecord` + `listDealRecord2400()`).

## Standing rules (Andre)

- **Keep it simple** and mobile-friendly (iPhone Safari).
- **Append-only record:** when new contracts or documents are added, **nothing is deleted**. Every contract version and every record row stays openable.
- **Admin account:** `tc@myredeal.com`.
- **Sign-in (beta):** username is **phone or email**; mock OTP `482913` (no real SMS).
- **Filing emails on the 2400 deal** must stay visible: **SkySlope** `N38thSt2400@skyslope.com` and **Dotloop folder** email in `sample2400.ts`.
- **Contacts:** client and agent views **hide the other side's contacts** (`contactsForView` in `sample2400.ts`).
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

## Key UI files (quick map)

- Routes & shell: `src/beta/BetaApp.tsx`, `src/beta/beta-mockup.css`
- Deal page: `src/beta/pages/BetaStaffPages.tsx` (`BetaTransactionPage`)
- Portals: `src/beta/pages/BetaPortalPages.tsx` (seller **Sign** → `JOSHUA_FHA_SIGNING_URL` in `sample2400.ts`)
- Contracts: `src/beta/pages/BetaContractPages.tsx`, `public/beta/pdfs/`, `public/beta/contract-pages/`

When in doubt: beta-only, append-only, no merge to production without Andre.