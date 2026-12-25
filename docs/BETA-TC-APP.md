# TC app beta (`/beta`)

Preview-only mockup path. Does **not** replace [app.myredeal.com](https://app.myredeal.com).

**AI maintainers:** read **[AGENTS.md](../AGENTS.md)** at the repo root for update rules, data locations, and go-live boundaries (Real Estate TC).

## Template deal: 2400 N 38th St

The beta follows the **listing-side process rebuilt from the 2400 emails** (see `src/beta/data/process2400.ts`):

1. Listing setup (Dotloop docs, seller signs)
2. SkySlope listing checklist
3. On market (showings, Change Form for price)
4.–5. Offer / counter via Dotloop share to seller
6. Accepted → under contract
7. Buyer TC intro & key dates; title opened
8. Earnest money receipt ($2,550 Prime Title, received Dec 18)
9. Executed packet to `N38thSt2400@skyslope.com`
10. Inspection package forwarded to seller
11. **Now:** seller response list (drafted; no sent email in file)
12. FHA Amendatory signing email **sent Dec 23** from info@ (still waiting on signatures)
13. Backups while listing shows backups
14. Ahead: appraisal (due Dec 29), title commitment, loan approval (Dec 31), closing Jan 5, 2027

**Filing:** SkySlope and Dotloop offer-folder emails are on the deal page and must stay visible (`deal2400.dotloopFolderEmail` in `src/beta/data/deals/deal2400.ts`).

## Chat (unchanged production pieces, beta wiring)

| Surface | Beta route / location |
|--------|------------------------|
| TC Command AI | Staff routes via `BetaStaffProviders` |
| Deal AI Chat | `/beta/transaction/chat` |
| Inbox / Texts | `/beta/inbox`, `/beta/texts` |
| Client Messages | `/beta/portal/joshua/messages` — message + attach + send; staff sees **From clients** on the deal |
| Make a request | `/beta/portal/joshua/request` |

Client portal messages use **localStorage** only in beta.

## Record keeping (beta)

On the 2400 deal, **Record** lists every contract/document from the sample thread. New items **append** only (`betaDealRecordStore`) — no delete API. PDFs and sent-mail screens stay openable. Adding a deal would use the same append-only pattern; the listings sample does not remove 2400 when you open transaction.

## Open

- `npm run dev` → `/beta`
- Sign-in: **phone or email** + mock OTP `482913` (no SMS)
- Admin reference: `tc@myredeal.com`

Beta banner on staff routes. Nothing auto-sends. No live DB writes on preview.