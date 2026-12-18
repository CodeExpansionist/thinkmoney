# thinkmoney app clone (demo)

A phone-sized, offline-capable clone of the thinkmoney banking app UI, built as a static web app so it can be
added to an iPhone home screen with a real icon (Safari → Share → Add to Home Screen).

- Passcode: **1234** (or tap Unlock with Face ID)
- Account holder: Charles Adam Muuo, 134a Bethnal Green Road, London, E2 6DG
- All data is invented and stored in `localStorage` on the device. No network calls, no accounts, no real money.
- Not affiliated with thinkmoney.

## Current version: v3 (root)

`index.html` at the root is the thinkmoney-parity build:

- Passcode lock (Face ID unlock); the onboarding intro is built but skipped so the app opens straight on the passcode
- Home: green **Available to spend** + navy **Set aside for bills** pots, budget card, transactions with See all
- SmartBudget: add / edit / remove income and bills; the pots move with the plan; 3-month outlook
- Pay: payee search, recents, saved payees, standing orders, Direct Debits
- Cards: physical + virtual card, reveal details, refresh virtual details, freeze each independently,
  contactless limit, PIN reminder, order a replacement card, Apple Wallet
- Transfer money to card, approve pending card payments with Face ID, instant notification banners
- More: personal details, statements, notifications, security, help, log out

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Whole app (v3): onboarding, lock, home, SmartBudget, Pay, Cards, More, sheets and flows |
| `manifest.webmanifest` | Home-screen install metadata (standalone display, icons, theme) |
| `sw.js` | Service worker: network-first shell, offline cache for assets and fonts |
| `assets/thinkmoney-logo.png` | Wordmark taken from thinkmoney.co.uk |
| `assets/profile-400.jpg` | Profile photo (header and More) |
| `icons/` | Home-screen / maskable icons derived from the App Store artwork |
| `_test/selftest.html` | Headless self-test for v1 (kept for reference) |
| `_test/selftest2.html` | Headless self-test for v2 |
| `_test/selftest3.html` | Headless self-test for v3 (37 checks) |
| `_test/shot-*.cjs` | Playwright screenshot helpers used for the side-by-side comparisons |
| `_archive/` | v1 and v2 sources, kept for comparison |
| `_v2/`, `_v3/` | Earlier deployed copies (still served on GitHub Pages) |
| `_shots/` | Side-by-side screenshots (`pair-*.jpg`, `v3-sheet*.jpg`) |
| `_ref/` | Reference screenshots and OCR from the App Store listing |

## Local check

```bash
python3 -m http.server 8791 --bind 127.0.0.1
# app:   http://127.0.0.1:8791/
# tests: http://127.0.0.1:8791/_test/selftest3.html
```
