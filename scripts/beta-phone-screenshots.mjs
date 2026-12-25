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

// Client portal Messages — message + file attach
await page.goto(`${base}/beta/portal/joshua/messages`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForSelector('.beta-portal-compose-input', { timeout: 30000 });
await page.fill('.beta-portal-compose-input', 'Can I sign the FHA as LLC manager?');
const pdf = path.join(process.cwd(), 'public/beta/pdfs/2400-N-38th-Client-Checklist-MOCKUP.pdf');
await page.locator('input[type=file]').first().setInputFiles(pdf);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, 'beta-portal-client-chat-phone.png'), fullPage: true });

// Joshua portal home
await page.goto(`${base}/beta/portal/joshua`, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'beta-portal-home-phone.png'), fullPage: true });

// Staff deal — 2400 process block (beta session)
await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => {
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ phoneDigits: '9135550100' }));
});
await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, 'beta-deal-2400-process-phone.png'), fullPage: true });

await browser.close();
console.log('saved to', outDir);