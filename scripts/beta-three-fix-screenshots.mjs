import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:4173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices['iPhone 14'] });
const page = await context.newPage();

await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() =>
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ phoneDigits: '9135550100' })),
);

await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.screenshot({
  path: path.join(outDir, 'beta-deal-eight-shortcuts-phone.png'),
  clip: { x: 0, y: 0, width: 390, height: 380 },
});

await page.goto(`${base}/beta/dates`, { waitUntil: 'networkidle' });
await page.waitForTimeout(200);
await page.screenshot({
  path: path.join(outDir, 'beta-all-key-dates-closing-year-phone.png'),
  fullPage: true,
});

await page.goto(`${base}/beta/checklist`, { waitUntil: 'networkidle' });
await page.waitForTimeout(200);
await page.screenshot({
  path: path.join(outDir, 'beta-checklist-now-labels-phone.png'),
  fullPage: true,
});

await browser.close();
console.log('saved', outDir);