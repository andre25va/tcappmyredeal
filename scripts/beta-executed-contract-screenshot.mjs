import { chromium, devices } from 'playwright';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';

const base = process.env.BETA_URL || 'http://127.0.0.1:5173';
const outDir = '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await (await browser.newContext({ ...devices['iPhone 14'] })).newPage();
await page.goto(`${base}/beta`, { waitUntil: 'domcontentloaded' });
await page.evaluate(() =>
  sessionStorage.setItem('tc-beta-session', JSON.stringify({ kind: 'email', email: 'tc@myredeal.com' })),
);

const pdfUrl = `${base}/beta/pdfs/2400-N-38th-Executed-Contract.pdf`;
const pdfProbe = await page.request.get(pdfUrl);
const pdfContentType = pdfProbe.headers()['content-type'] ?? '';
const pdfStatus = pdfProbe.status();

await page.goto(`${base}/beta/contract/executed`, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
const iframeBox = await page.locator('.beta-pdf-frame').boundingBox();
const iframeVisible = iframeBox && iframeBox.height > 100;

await page.screenshot({ path: path.join(outDir, 'beta-executed-contract-pdf-phone.png'), fullPage: false });

await page.goto(`${base}/beta/transaction`, { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, 'beta-record-contract-versions-phone.png'), fullPage: false });

const visibility = {
  pdfUrl,
  pdfContentType,
  pdfStatus,
  iframeVisible,
  note: 'Chromium often leaves PDF iframes blank; iOS Safari usually renders inline PDF. Direct PDF URL should return application/pdf.',
};
await writeFile(path.join(outDir, 'beta-pdf-visibility.json'), JSON.stringify(visibility, null, 2));

await browser.close();
console.log('saved', outDir, visibility);