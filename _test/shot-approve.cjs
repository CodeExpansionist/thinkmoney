const { chromium } = require('/Users/jamesharden/.codex/vendor/playwright/node_modules/playwright');
(async () => {
  const url = process.argv[2], out = process.argv[3];
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' }); await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}-lock.png` });
  for (const k of ['1','2','3','4']) await page.locator('#pad .key', { hasText: new RegExp(`^${k}$`) }).first().click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}-approve.png` });
  // approve it, then home
  await page.locator('#sheet.on #app').click(); await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}-home.png` });
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
