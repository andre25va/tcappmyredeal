import { chromium, devices } from 'playwright';
import { mkdir, writeFile } from 'fs/promises';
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
await page.evaluate(() => window.scrollTo(0, 523));
await page.waitForTimeout(200);
const beforeY = await page.evaluate(() => window.scrollY);
await page.getByRole('link', { name: /Executed contract/i }).click();
await page.waitForURL('**/beta/contract/executed');
await page.waitForSelector('.beta-pdf-version-label');
await page.waitForTimeout(300);
const afterY = await page.evaluate(() => window.scrollY);
await page.screenshot({ path: path.join(outDir, 'beta-contract-from-record-top-phone.png'), fullPage: false });
await writeFile(
  path.join(outDir, 'beta-contract-scroll-check.json'),
  JSON.stringify({ scrollBeforeNav: beforeY, scrollAfterContractOpen: afterY }, null, 2),
);

await browser.close();
console.log({ beforeY, afterY });