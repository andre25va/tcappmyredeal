import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:4173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const iphone = devices['iPhone 14'];

async function portalPage(mockStatus) {
  const context = await browser.newContext({ ...iphone });
  await context.addInitScript(() => {
    sessionStorage.setItem('tc-beta-portal-client', 'joshua');
  });
  const page = await context.newPage();
  await page.route('**/api/beta/docuseal-signing-status**', async (route) => {
  if (mockStatus === 'signed') {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 'signed',
        signed_at: '2026-12-26T12:00:00.000Z',
        sent_at: '2026-12-23T14:00:00.000Z',
      }),
    });
  } else {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 'pending',
        signed_at: null,
        sent_at: '2026-12-23T14:00:00.000Z',
      }),
    });
  }
  });
  await page.goto(`${base}/beta/portal/joshua`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('.beta-sec', { timeout: 15000 });
  await page.waitForTimeout(500);
  return { page, context };
}

const signed = await portalPage('signed');
await signed.page.screenshot({
  path: path.join(outDir, 'beta-joshua-portal-signed-no-awaiting-header.png'),
  fullPage: true,
});
await signed.context.close();

const unsigned = await portalPage('unsigned');
await unsigned.page.screenshot({
  path: path.join(outDir, 'beta-joshua-portal-unsigned-awaiting-sig-preview.png'),
  fullPage: true,
});
await unsigned.context.close();

await browser.close();
console.log('saved screenshots to', outDir);