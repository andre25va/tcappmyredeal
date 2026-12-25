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

for (const version of ['executed', 'original', 'revised']) {
  await page.goto(`${base}/beta/contract/${version}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.beta-contract-page-img', { timeout: 15000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(outDir, `beta-contract-${version}-phone.png`),
    fullPage: false,
  });
}

await browser.close();
console.log('saved', outDir);