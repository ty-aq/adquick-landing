# AdQuick × Analytics — Landing Page

Personalized one-pager modeled on the [Userled.io](https://userled.io/) "AdQuick x AdQuick"
template, with live interactive widgets from the Hwy 101 billboard analytics dashboard.

## Sections

1. **Hero** — blue background, serif headline ("Easiest Way To Plan, Buy, And Measure OOH"), CTA + billboard mockup
2. **Partners** — Nextdoor, Klarna, Shopify, Amazon, Apple, Meta
3. **Live Preview** — interactive Leaflet/Carto map with 25 Hwy 101 boards, KPI strip, filterable sidebar
4. **How It Works** — 4 alternating features:
   1. Access to every market and media format (live inventory table)
   2. Hyper-targeting (live audience-indexing chart)
   3. Real-time performance tracking (KPIs + daily impressions trend)
   4. Automated campaign fulfillment (checklist mockup)
5. **Cross-Media CPM Benchmark** — bar chart positioning 101 OOH vs radio, social, TV, CTV
6. **Resources** — two link cards
7. **CTA** — blue section with calendar booking widget + brand badge
8. **Footer** — copyright + links

## Stack

- Vanilla HTML / CSS / JS — no build step, no framework
- [Leaflet 1.9](https://leafletjs.com/) + Carto **Light All** tiles
- [Chart.js 4.4](https://www.chartjs.org/) (lazy-built via `IntersectionObserver`)
- Fonts: Source Serif 4 (headings) + DM Sans (body) from Google Fonts

## Local dev

```bash
cd projects/adquick-landing
python3 -m http.server 8765
# open http://localhost:8765
```

## Deploy (GitHub Pages)

From this directory:

```bash
# Init standalone repo
git init -b main && git add . && git commit -m "Initial commit"

# Create public GitHub repo + push (uses ty-aq via gh CLI)
gh repo create adquick-landing --public --source=. --remote=origin --push

# Enable GitHub Pages on main branch root
gh api -X POST /repos/$(gh api user --jq .login)/adquick-landing/pages \
  -f source[branch]=main -f source[path]=/

# URL appears within ~30s at:
#   https://<your-gh-handle>.github.io/adquick-landing/
```

## Customizing the page

- **Targeted account** — edit hero copy + add a brand logo card next to the AdQuick badge
- **Inventory** — replace `data.js` `BOARDS` with a query result from `adquick_signal`
  (or any AdQuick BigQuery view that returns lat/lng + ADT + impressions + CPM)
- **Charts** — `INDEXES`, `DAILY_IMP`, `MEDIA_CPM` in `data.js` are the three chart data
  sources; everything else is computed live in `app.js`
- **Booking** — swap the static calendar UI in `index.html` for a Calendly embed by
  pasting Calendly's `<div class="calendly-inline-widget" …>` block + their script

## Data sources

- **Traffic** — Caltrans PeMS daily counts on US-101
- **Impressions** — Geopath-certified OTS methodology with TAB visibility adjustments
- **Audience** — aggregated/anonymized mobile device panel, DMA-level Empirical Bayes shrinkage
- **Inventory + rates** — AdQuick platform
- **DMA** — San Francisco-Oakland-San Jose (#807), 2.67M HH / 6.1M adults 18+

All numbers in `data.js` are realistic illustrations calibrated to actual 101 traffic
volumes and SF DMA media prices. Wire to live AdQuick / BigQuery sources for production.
