import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const iphone = devices['iPhone 14'];
const browser = await chromium.launch();
const context = await browser.newContext({ ...iphone });
const page = await context.newPage();

await page.goto(`${base}/beta`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForSelector('#beta-phone', { timeout: 15000 }).catch(() => {});
await page.screenshot({ path: path.join(outDir, 'beta-sign-in-phone.png'), fullPage: true });

await page.goto(`${base}/beta/portal/joshua/messages`, { waitUntil: 'networkidle' });
await page.waitForSelector('.beta-portal-compose-input', { timeout: 30000 });
await page.fill('.beta-portal-compose-input', 'Can I sign the FHA as LLC manager?');
const pdf = path.join(process.cwd(), 'public/beta/pdfs/2400-N-38th-Client-Checklist-MOCKUP.pdf');
await page.locator('input[type=file]').first().setInputFiles(pdf);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, 'beta-portal-client-chat-phone.png'), fullPage: true });

await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => sessionStorage.setItem('tc-beta-session', JSON.stringify({ phoneDigits: '9135550100' })));
await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.locator('.beta-deal-shortcuts a').first().scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'beta-deal-2400-process-phone.png'), fullPage: true });
await page.screenshot({ path: path.join(outDir, 'beta-deal-shortcuts-visible-phone.png'), fullPage: false });

await browser.close();
console.log('saved to', outDir);