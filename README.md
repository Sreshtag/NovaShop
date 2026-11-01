# NovaShop – Salesforce Data Cloud Integration

NovaShop is a demo e-commerce website built to explore website tracking through Google Analytics 4 and Salesforce Data Cloud.

### 1. Tracking Architecture

**Path 1: Google Analytics 4**

NovaShop → Google Tag Manager → Google Analytics 4

- GTM manages and fires the GA4 tags.
- GA4 collects website and ecommerce events for analytics.
- Events include `page_view`, `search`, `view_item`, `add_to_cart`, and `begin_checkout`.

**Path 2: Salesforce Data Cloud**

NovaShop → Salesforce GA4 Web SDK → Salesforce Data Cloud

- Salesforce's GA4-specific Web SDK captures website interactions.
- Events are sent to Salesforce Data Cloud for ingestion and web engagement tracking.
- This is a separate integration from the GA4 tag configured in GTM.

The two paths may capture overlapping events, but sending an event to GA4 does not automatically mean it has been sent to Data Cloud.

### 2. NovaShop Implementation

- Built using React and Vite.
- Integrated GTM and GA4.
- Implemented ecommerce event tracking with product details such as item ID, name, category, price, and quantity.
- Added an event monitor to observe events dispatched by the Salesforce Web SDK.

### 3. Consent Management

- Added a consent banner to capture analytics preferences.
- Stored consent choices in local storage.
- Updated Google Consent Mode through a GTM custom template.
- Grant analytics consent and ensure the GA4 tag is published in GTM when testing the GA4 tracking path.

### 4. Resources

- [Salesforce – GA4 Web Connector Documentation](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-web-connector-ga4.html)
- [Salesforce Data Cloud GA4 Integration – Video Tutorial](https://www.youtube.com/watch?v=FVyOcxtP348&list=PLgIMQe2PKPSK3dvC28JnrHwPNg1xqsdvu&index=3)