# Quant Desk
Installable web app: moving-average backtests with costs, market regime and score, stock scorecard, DCF range, watchlist. Runs fully in the browser.

## Publish (3 steps)
1. Create a GitHub repo and upload all files in this folder (keep `.github/workflows`).
2. Settings > Pages > Source: **GitHub Actions**.
3. Open `https://<you>.github.io/<repo>/`. Click **Install app** (or the install icon in Chrome/Edge address bar; on iPhone: Share > Add to Home Screen).

## Test locally
`node test.js` (core logic) then `python3 -m http.server` and open localhost:8000.

## Limits
No live prices (browser CORS), no ML forecasts, no portfolio optimiser. Not investment advice.
