// Usage: node shoot.cjs <url> <outPrefix> [query]
const { chromium } = require(process.env.PW || '/Users/jamesharden/.codex/vendor/playwright/node_modules/playwright');
(async () => {
  const url = process.argv[2], out = process.argv[3];
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}-lock.png` });
  // unlock: try pad keys 1 2 3 4
  for (const k of ['1','2','3','4']) {
    const key = page.locator('#pad .key', { hasText: new RegExp(`^${k}$`) }).first();
    if (await key.count()) await key.click();
  }
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}-home.png` });
  // approve any pending card payment sheet that popped up
  if (await page.locator('#sheet.on #app').count()) { await page.waitForTimeout(600); await page.screenshot({ path: `${out}-approve.png` }); await page.locator('#sheet.on #app').click(); await page.waitForTimeout(1100); }
  for (const tab of ['budget','pay','cards','more']) {
    const t = page.locator(`.tab[data-tab="${tab}"]`);
    if (await t.count()) { await t.click(); await page.waitForTimeout(450); await page.screenshot({ path: `${out}-${tab}.png` }); }
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
