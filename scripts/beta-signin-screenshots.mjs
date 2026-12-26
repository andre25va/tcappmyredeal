import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();

async function shot(file) {
  await page.screenshot({ path: path.join(outDir, file), fullPage: true });
}

await page.goto(`${base}/beta`, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForSelector('#beta-username');
await shot('beta-sign-in-phone.png');

// Email code screen
await page.fill('#beta-username', 'tc@myredeal.com');
await page.getByRole('button', { name: 'Continue' }).click();
await page.waitForURL('**/beta/code');
await page.waitForSelector('input[inputmode="numeric"]');
await shot('beta-code-after-email-phone.png');

// Phone code screen
await page.goto(`${base}/beta`, { waitUntil: 'networkidle' });
await page.fill('#beta-username', '5555551234');
await page.getByRole('button', { name: 'Continue' }).click();
await page.waitForURL('**/beta/code');
await shot('beta-code-after-phone-phone.png');

await browser.close();
console.log('saved sign-in shots to', outDir);