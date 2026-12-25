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

await page.goto(`${base}/beta/portal/joshua/messages`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForSelector('.beta-portal-compose-input', { timeout: 30000 });

await page.fill('.beta-portal-compose-input', 'Warranty receipt attached.');

const fileInput = page.locator('input[type=file"]').first();
const localPdf = path.join(process.cwd(), 'public/beta/pdfs/2400-N-38th-Client-Checklist-MOCKUP.pdf');
await fileInput.setInputFiles(localPdf);

await page.waitForTimeout(500);
const shot = path.join(outDir, 'beta-portal-client-chat-phone.png');
await page.screenshot({ path: shot, fullPage: true });
console.log(shot);

await browser.close();