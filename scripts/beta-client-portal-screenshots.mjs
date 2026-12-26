import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:4173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices['iPhone 14'] });
const page = await context.newPage();

await page.goto(`${base}/beta/portal/joshua`, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
await page.screenshot({
  path: path.join(outDir, 'beta-seller-portal-home-phone.png'),
  fullPage: true,
});

await page.goto(`${base}/beta/portal/buyer`, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
await page.screenshot({
  path: path.join(outDir, 'beta-buyer-portal-home-phone.png'),
  fullPage: true,
});

await page.goto(`${base}/beta/portal/joshua/messages`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.screenshot({
  path: path.join(outDir, 'beta-seller-portal-messages-phone.png'),
  clip: { x: 0, y: 0, width: 390, height: 844 },
});

await page.goto(`${base}/beta/portal/buyer/messages`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.screenshot({
  path: path.join(outDir, 'beta-buyer-portal-messages-phone.png'),
  clip: { x: 0, y: 0, width: 390, height: 844 },
});

await browser.close();
console.log('saved', outDir);