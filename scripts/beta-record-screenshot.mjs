import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const out = path.join('/opt/cursor/artifacts', 'beta-deal-record-phone.png');
await mkdir('/opt/cursor/artifacts', { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();
await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() =>
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ kind: 'email', email: 'tc@myredeal.com' })),
);
await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
const rec = page.locator('.beta-deal-record');
await rec.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
const box = await rec.boundingBox();
const header = await page.locator('.beta-sec', { hasText: 'Record' }).boundingBox();
const y = header ? Math.max(0, header.y - 4) : box?.y ?? 0;
const h = box && header ? box.y + box.height - y + 8 : box?.height ?? 400;
await page.screenshot({
  path: out,
  clip: { x: 0, y, width: 390, height: Math.min(h, 700) },
});
await browser.close();
console.log(out);