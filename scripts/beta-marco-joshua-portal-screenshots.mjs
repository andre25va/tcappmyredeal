import { chromium, devices } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:4173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const iphone = devices['iPhone 14'];

async function sellerPortal(clientKey, mockSigned) {
  const context = await browser.newContext({ ...iphone });
  await context.addInitScript((key) => {
    sessionStorage.setItem('tc-beta-portal-client', key);
  }, clientKey);
  const page = await context.newPage();
  await page.route('**/api/beta/docuseal-signing-status**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(
        mockSigned
          ? {
              status: 'signed',
              signed_at: '2026-12-26T12:00:00.000Z',
              sent_at: '2026-12-23T14:00:00.000Z',
            }
          : { status: 'pending', signed_at: null, sent_at: '2026-12-23T14:00:00.000Z' },
      ),
    });
  });
  const portalPath = clientKey === 'marco' ? '/beta/portal/marco' : '/beta/portal/joshua';
  await page.goto(`${base}${portalPath}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(600);
  return { page, context };
}

const marco = await sellerPortal('marco', true);
await marco.page.screenshot({
  path: path.join(outDir, 'beta-marco-seller-portal-signed-phone.png'),
  fullPage: true,
});
await marco.context.close();

const joshua = await sellerPortal('joshua', true);
await joshua.page.screenshot({
  path: path.join(outDir, 'beta-joshua-seller-portal-signed-fha-phone.png'),
  fullPage: true,
});
await joshua.context.close();

await browser.close();
console.log('saved', outDir);