# NovaShop — GA4 Engagement Lab

A deliberately simple React/Vite storefront used to learn GA4 web engagement tracking and later Salesforce Data Cloud ingestion.

## Run

```bash
npm install
npm run dev
```

## Current analytics events

The app contains an isolated analytics layer at:

`src/analytics/ga4.js`

Currently instrumented:

- `search`
- `view_item`
- `add_to_cart`
- `begin_checkout`

GA4 is intentionally NOT configured yet. The next step is to create a GA4 Web Data Stream and add the Measurement ID to the Google tag.

## Learning path

1. GA4 Web Data Stream
2. Google tag / Measurement ID
3. Verify `page_view`
4. Verify ecommerce events in DebugView
5. Inspect event parameters
6. Design the ingestion schema
7. Connect the engagement data to Salesforce Data Cloud
8. Map data to DLO/DMO and identity resolution
