import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();
await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() =>
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ kind: 'email', email: 'tc@myredeal.com' })),
);

await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.getByRole('link', { name: /Executed contract/i }).click();
await page.waitForURL('**/beta/executed-contract');
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, 'beta-executed-contract-pdf-phone.png'), fullPage: false });

await page.getByRole('link', { name: /Timeline/i }).first().click();
await page.waitForURL('**/beta/timeline');
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, 'beta-timeline-after-contract-back-phone.png'), fullPage: false });

await browser.close();
console.log('saved', outDir);