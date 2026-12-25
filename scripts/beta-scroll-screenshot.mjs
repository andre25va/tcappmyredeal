import { chromium, devices } from 'playwright';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 14'] });
const page = await ctx.newPage();

await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() =>
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ kind: 'email', email: 'tc@myredeal.com' })),
);

const scrollChecks = [];
const urls = ['/beta/transaction', '/beta/forms', '/beta/portal/joshua'];

for (const url of urls) {
  await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  const before = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => window.scrollY);
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = await page.evaluate(() => window.innerHeight);
  scrollChecks.push({ url, before, after, scrolled: after > before, docH, vh });
}

await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(400);
await page.locator('.beta-deal-record').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'beta-deal-record-scrolled-phone.png'), fullPage: false });

await page.evaluate(() => window.scrollTo(0, 0));
await page.locator('.beta-filing-group').scrollIntoViewIfNeeded();
await page.locator('.beta-filing-group').screenshot({ path: path.join(outDir, 'beta-deal-filing-phone.png') });

await page.goto(`${base}/beta/transaction/chat`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: '❓ Missing items' }).click();
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(outDir, 'beta-deal-chat-missing-phone.png'), fullPage: false });

await page.goto(`${base}/beta/inbox`, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(outDir, 'beta-inbox-sample-phone.png'), fullPage: false });

await page.goto(`${base}/beta/listings`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Active', exact: true }).click();
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(outDir, 'beta-listings-active-filter-phone.png'), fullPage: false });

await page.goto(`${base}/beta/docuseal`, { waitUntil: 'networkidle' });
await page.getByRole('button', { name: 'Start signing' }).click();
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'beta-docuseal-signed-phone.png'), fullPage: false });

await writeFile(path.join(outDir, 'beta-scroll-checks.json'), JSON.stringify(scrollChecks, null, 2));
await browser.close();
console.log('saved', outDir, scrollChecks);