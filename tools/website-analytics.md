# Brainy Elephant website measurement

GA4 stream `G-FD0QDPBPBL` uses basic, opt-in consent. The shared assets are `assets/be-analytics.js` and `assets/be-analytics.css`. Public pages include the assets in their head. The dictionary exporter also includes them, excluding its search-results page.

- No Google tag request before explicit analytics acceptance. The same consent setting is stored for up to 180 days. Reject/withdraw by selecting Cookie settings; the script disables the tag and clears GA cookies only.
- The runtime allowlist limits tagging to selected public pages. No tagging in ESOL account/admin/private learning, youth-focused learning/job/safety pages, the interactive British Test, or dictionary search results. Query-bearing URLs are intentionally excluded; page locations and referrer origins are sanitised. Google advertising consent is always denied.
- `esol_account_click` and `esol_checkout_click` are interest events, not registration or payment confirmation. Do not grant entitlements from GA events. Continue to check actual Supabase records and Tide payments.
- In the GA4 web stream, turn off Enhanced measurement (especially form interactions, site search and history-based page changes) to keep collection to the configured page views, automatic GA session events and explicit ESOL link events. Do not add advertising linkage or user-provided data collection without reviewing consent and privacy.
- Run `node tools/test-website-analytics.mjs` from the repository to test consent, scope and event behavior with mocked browser objects. Verify a deployed visit with acceptance in Google Analytics Realtime; test in a fresh browser to confirm no tag loads before consent.
