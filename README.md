# IDR Pain Tracker

A joke web app tracking 8 major currencies against Indonesian Rupiah with achievements and dark humor. Built because IDR keeps declining and Indonesians track exchange rates like sports scores.

**Live:** [idr-pain-tracker.vercel.app](https://idr-pain-tracker.vercel.app)

## Features

- **8 currencies:** USD, SGD, EUR, GBP, JPY, MYR, AUD, CNY vs IDR
- **Per-currency achievements** with unlock thresholds (e.g. "Game Over" at USD 17,800)
- **7-day average daily change** per currency
- **Day-over-day % change** comparison
- **90-day USD/IDR sparkline chart** with threshold lines
- **Share card** — copies all 8 rates + a roast quote
- **Dynamic OG images** for WhatsApp/Twitter link previews
- Data sourced from European Central Bank via Frankfurter API

## Tech

- Single HTML file + vanilla JS + CSS
- Vercel serverless functions (`/api/rates`, `/api/og`)
- Frankfurter API (free, no auth, daily ECB rates)
- No frameworks, no build step

## Deploy

```bash
vercel --prod
```
