import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const out = path.join('/opt/cursor/artifacts', 'beta-deal-filing-phone.png');
await mkdir('/opt/cursor/artifacts', { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();
await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => sessionStorage.setItem('tc-beta-session', JSON.stringify({ kind: 'email', email: 'tc@myredeal.com' })));
await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
const filing = page.locator('.beta-filing-group');
await filing.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
const box = await filing.boundingBox();
if (box) {
  await page.screenshot({
    path: out,
    clip: { x: Math.max(0, box.x - 8), y: Math.max(0, box.y - 40), width: Math.min(390, box.width + 16), height: box.height + 56 },
  });
} else {
  await page.screenshot({ path: out, fullPage: false });
}
await browser.close();
console.log(out);