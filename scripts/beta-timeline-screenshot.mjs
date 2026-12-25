import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();

await page.goto(`${base}/beta/portal/joshua`, { waitUntil: 'networkidle' });
await page.locator('.beta-timeline-list').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.locator('.beta-timeline-list').screenshot({ path: path.join(outDir, 'beta-portal-timeline-option2-phone.png') });

await browser.close();
console.log('saved', outDir);