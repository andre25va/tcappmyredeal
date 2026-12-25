import { DEAL_ADDRESS } from '../data/sample2400';

/** Local sample answers for beta — no API calls. */
export function betaDealChatReply(prompt: string): string {
  const p = prompt.toLowerCase();

  if (p.includes('missing') || p.includes('still need')) {
    return `**Still open on ${DEAL_ADDRESS} (sample):**
- Seller **inspection response list** — draft only, not emailed yet
- **FHA Amendatory** — signing email sent Dec 23; seller still needs to sign
- **Appraisal** — due Dec 29 (ordered, not back yet)

**Already on file:** executed contract, earnest money receipt, inspection packet to seller, termite report shared.`;
  }

  if (p.includes('deadline') || p.includes('upcoming')) {
    return `**Upcoming dates (sample):**
- **Dec 26** — Inspection deadline (buyer intro period)
- **Dec 29** — Appraisal due
- **Jan 5, 2027** — Closing (on or before)

Inspection packet went to the seller **Dec 24**. FHA signing email went **Dec 23**.`;
  }

  if (p.includes('compliance') || p.includes('risk')) {
    return `**Beta check (sample, not legal advice):**
- FHA Amendatory still unsigned — follow up with Joshua Thomas / Resolute Properties
- Inspection response should be in writing after seller reviews the list
- Earnest money is in at Prime Title ($2,550 · receipt Dec 18)

Nothing auto-sends in this beta preview.`;
  }

  if (p.includes('draft') && (p.includes('email') || p.includes('update') || p.includes('status'))) {
    return `**Draft status email (sample — not sent):**

Subject: ${DEAL_ADDRESS} — inspection update

Hi Andre,

Seller is reviewing the inspection response list. FHA Amendatory signing link was emailed Dec 23. Appraisal is due Dec 29. Closing remains Jan 5, 2027.

— TC (beta sample)`;
  }

  if (p.includes('summary') || p.includes('quick')) {
    return `**${DEAL_ADDRESS}** · Listing side · FHA · **$255,000**
- Under contract Dec 16 · earnest received Dec 18
- Inspection packet sent Dec 24 · seller response in progress
- FHA signing email Dec 23 · appraisal due Dec 29 · closing Jan 5, 2027`;
  }

  if (p.includes('change') || p.includes('recent')) {
    return `**Recent sample activity:**
- Dec 24 — Inspection package and notice; termite report shared via Dotloop
- Dec 23 — FHA Amendatory signing email to seller
- Dec 18 — Executed packet filed to SkySlope; earnest money receipt
- Dec 16 — Executed contract accepted`;
  }

  return `For **${DEAL_ADDRESS}** I only use the sample deal in this beta preview (no live database). Try **Missing items**, **Next deadlines**, or **File summary**.`;
}

export function betaCommandAiReply(prompt: string): string {
  const p = prompt.toLowerCase();

  if (p.includes('summary') && p.includes('deal')) {
    return `**Active deals (sample):**
1. **${DEAL_ADDRESS}** — Listing · under contract · inspection response · FHA
2. No other listing files in this beta snapshot.

Tap Listings to open the 2400 transaction.`;
  }

  if (p.includes('due today') || p.includes('tasks')) {
    return `**Due today (sample, Dec 25):**
- Review seller inspection response list (draft)
- Nudge FHA Amendatory signing (sent Dec 23)
- Prep appraisal follow-up (due Dec 29)`;
  }

  if (p.includes('overdue')) {
    return `**Overdue (sample):** None flagged on ${DEAL_ADDRESS}. Inspection deadline is **Dec 26** (tomorrow in the mock calendar).`;
  }

  if (p.includes('closing soon')) {
    return `**Closing soon (sample):** **${DEAL_ADDRESS}** — target **Jan 5, 2027**. Only this under-contract listing is in the beta data set.`;
  }

  return `This is **TC Command AI (beta)** — answers come from the **${DEAL_ADDRESS}** sample only. No live API. Try **Deal Summary** or **Due Today**.`;
}