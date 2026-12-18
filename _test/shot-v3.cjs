const { chromium } = require('/Users/jamesharden/.codex/vendor/playwright/node_modules/playwright');
(async () => {
  const url = process.argv[2], out = process.argv[3];
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  await page.goto(url, { waitUntil: 'networkidle' }); await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/v3-onboard1.png` });
  await page.locator('#obNext').click(); await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/v3-onboard2.png` });
  await page.locator('#obNext').click(); await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/v3-onboard3.png` });
  await page.locator('#obNext').click(); await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/v3-lock.png` });
  for (const k of ['1','2','3','4']) await page.locator('#pad .key', { hasText: new RegExp(`^${k}$`) }).first().click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/v3-approve.png` });
  if (await page.locator('#sheet.on #app').count()) { await page.locator('#sheet.on #app').click(); await page.waitForTimeout(2300); await page.evaluate(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); const b = document.querySelector('#banner'); if (b) b.classList.remove('on'); }); await page.waitForTimeout(300); }
  await page.screenshot({ path: `${out}/v3-home.png` });
  for (const tab of ['budget','pay','cards','more']) {
    await page.locator(`.tab[data-tab="${tab}"]`).click(); await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/v3-${tab}.png` });
  }
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
