# thinkmoney app clone (demo)

A phone-sized, offline-capable clone of the thinkmoney banking app UI, built as a static web app so it can be
added to an iPhone home screen with a real icon (Safari → Share → Add to Home Screen).

- Demo passcode: **1234** (or tap Unlock with Face ID)
- Demo account holder: Charles Adam Muuo, 134a Bethnal Green Road, London, E2 6DG
- All data is invented and stored in `localStorage` on the device. No network calls, no accounts, no real money.
- Not affiliated with thinkmoney.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Whole app: lock screen, home, SmartBudget, Pay, Card, More, sheets and flows |
| `manifest.webmanifest` | Home-screen install metadata (standalone display, icons, theme) |
| `sw.js` | Service worker: offline cache for the shell and fonts |
| `assets/thinkmoney-logo.png` | Wordmark taken from thinkmoney.co.uk |
| `icons/` | Home-screen / maskable icons derived from the App Store artwork |
| `_test/selftest.html` | Headless self-test: unlocks, switches tabs, pays a payee, freezes the card |

## Local check

```bash
python3 -m http.server 8791 --bind 127.0.0.1
# app:   http://127.0.0.1:8791/
# tests: http://127.0.0.1:8791/_test/selftest.html
```
