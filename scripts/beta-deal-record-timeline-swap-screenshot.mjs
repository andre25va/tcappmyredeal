import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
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
  path: path.join(outDir, 'beta-deal-shortcuts-record-first-phone.png'),
  clip: { x: 0, y: 0, width: 390, height: 320 },
});

await page.locator('.beta-timeline-list').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.locator('.beta-timeline-list').screenshot({
  path: path.join(outDir, 'beta-deal-timeline-after-filing-phone.png'),
});
await page.locator('.beta-timeline-list').screenshot({
  path: path.join(outDir, 'beta-deal-contract-timeline-inspection-phone.png'),
});

await page.goto(`${base}/beta/record`, { waitUntil: 'networkidle' });
await page.locator('.beta-deal-record').scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
await page.screenshot({
  path: path.join(outDir, 'beta-record-page-phone.png'),
  clip: { x: 0, y: 0, width: 390, height: 844 },
});

await browser.close();
console.log('saved', outDir);