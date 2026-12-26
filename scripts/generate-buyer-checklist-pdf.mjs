import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outPath = join(
  dirname(fileURLToPath(import.meta.url)),
  '../public/beta/pdfs/2400-N-38th-Buyer-Checklist-MOCKUP.pdf',
);

async function main() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const margin = 50;
  let y = 740;

  const line = (text, size = 11, f = font, color = rgb(0.1, 0.1, 0.1)) => {
    page.drawText(text, { x: margin, y, size, font: f, color });
    y -= size + 6;
  };

  line('Andre Vargas Team · REALTY OF AMERICA', 10, font, rgb(0.4, 0.4, 0.45));
  y -= 4;
  line('MOCKUP · Buyer checklist · 2400 N 38th St', 12, bold);
  line('Kansas City, KS 66104 · Prepared for Sheyla Pacheco Erazo & Damian Santos', 10);
  line('Status as of Dec 24, 2026 · Not sent', 10, font, rgb(0.45, 0.45, 0.5));
  y -= 8;
  line('WHERE WE ARE', 13, bold);
  line('Inspection negotiation — waiting on the seller to respond in writing by Dec 29.', 11);
  y -= 8;
  line('CHECKLIST', 13, bold);
  const items = [
    'Done · Contract executed (Dec 16)',
    'Done · Earnest money at title — Prime Title (Dec 18)',
    'Done · Inspection period ended (Dec 24)',
    'Now · Seller inspection response — waiting on seller (due Dec 29)',
    'Next · Appraisal — ordered, due Dec 29',
    'Next · Loan approval deadline — Dec 31',
    'Next · Closing on or before Jan 5, 2027',
  ];
  for (const item of items) line(item, 11);
  y -= 12;
  line('This PDF is a beta sample for the buyer portal only.', 9, font, rgb(0.5, 0.5, 0.55));

  writeFileSync(outPath, await doc.save());
  console.log('Wrote', outPath);
}

main();