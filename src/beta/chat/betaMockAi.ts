import { formatRecordDate } from '../data/betaDates';
import { deal2400 } from '../data/deals/deal2400';

const ADDR = deal2400.address;
const closingIso = deal2400.keyDates.find((k) => k.id === 'kd-closing')!.dateIso;
const closingLabel = formatRecordDate(closingIso);

/** Local sample answers for beta — no API calls. Dates follow deals/deal2400.ts. */
export function betaDealChatReply(prompt: string): string {
  const p = prompt.toLowerCase();

  if (p.includes('missing') || p.includes('still need')) {
    return `**Still open on ${ADDR} (sample):**
- Seller **inspection response list** — draft only, not emailed yet (contract deadline **Dec 29**)
- **FHA Amendatory** — signing email sent Dec 23; seller still needs to sign
- **Appraisal** — due Dec 29 (ordered, not back yet)

**Already on file:** executed contract, earnest money receipt, inspection packet to seller, termite report shared. Inspection period **ended Dec 24** when notice came back.`;
  }

  if (p.includes('deadline') || p.includes('upcoming')) {
    return `**Upcoming contract dates (sample, from key dates):**
- **Dec 29** — Seller inspection response (5 days from Dec 24 notice)
- **Dec 29** — Appraisal due
- **Dec 31** — Loan approval deadline
- **${closingLabel}** — Closing (on or before)

Inspection period ended **Dec 24** (notice back early; contract 10-day date was Dec 26). FHA signing email went **Dec 23**.`;
  }

  if (p.includes('compliance') || p.includes('risk')) {
    return `**Beta check (sample, not legal advice):**
- FHA Amendatory still unsigned — follow up with Joshua Thomas / Resolute Properties
- Inspection response should be in writing after seller reviews the list (due **Dec 29**)
- Earnest money is in at Prime Title ($2,550 · receipt Dec 18)

Nothing auto-sends in this beta preview.`;
  }

  if (p.includes('draft') && (p.includes('email') || p.includes('update') || p.includes('status'))) {
    return `**Draft status email (sample — not sent):**

Subject: ${ADDR} — inspection update

Hi Andre,

Seller is reviewing the inspection response list (due Dec 29). FHA Amendatory signing link was emailed Dec 23. Appraisal is due Dec 29. Closing remains ${closingLabel}.

— TC (beta sample)`;
  }

  if (p.includes('summary') || p.includes('quick')) {
    return `**${ADDR}** · Listing side · FHA · **$255,000**
- Under contract Dec 16 · earnest received Dec 18
- Inspection period ended Dec 24 · seller response due Dec 29
- FHA signing email Dec 23 · appraisal due Dec 29 · closing ${closingLabel}`;
  }

  if (p.includes('change') || p.includes('recent')) {
    return `**Recent sample activity:**
- Dec 24 — Inspection package and notice; termite report shared via Dotloop
- Dec 23 — FHA Amendatory signing email to seller
- Dec 18 — Executed packet filed to SkySlope; earnest money receipt
- Dec 16 — Executed contract accepted`;
  }

  return `For **${ADDR}** I only use the sample deal in this beta preview (no live database). Try **Missing items**, **Next deadlines**, or **File summary**.`;
}

export function betaCommandAiReply(prompt: string): string {
  const p = prompt.toLowerCase();
  const statusDay = formatRecordDate(deal2400.statusAsOfIso);

  if (p.includes('summary') && p.includes('deal')) {
    return `**Active deals (sample):**
1. **${ADDR}** — Listing · under contract · inspection response · FHA
2. No other listing files in this beta snapshot.

Tap Listings to open the 2400 transaction.`;
  }

  if (p.includes('due today') || p.includes('tasks')) {
    return `**Due today (sample, ${statusDay}):**
- Review seller inspection response list (draft; contract date **Dec 29**)
- Nudge FHA Amendatory signing (sent Dec 23)
- Prep appraisal follow-up (due Dec 29)`;
  }

  if (p.includes('overdue')) {
    return `**Overdue (sample):** None flagged on ${ADDR}. Inspection period ended **Dec 24**; seller inspection response is due **Dec 29**.`;
  }

  if (p.includes('closing soon')) {
    return `**Closing soon (sample):** **${ADDR}** — target **${closingLabel}**. Only this under-contract listing is in the beta data set.`;
  }

  return `This is **TC Command AI (beta)** — answers come from the **${ADDR}** sample only. No live API. Try **Deal Summary** or **Due Today**.`;
}