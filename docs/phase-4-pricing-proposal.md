# Phase 4 pricing proposal: review only

No approved Strange Codes rates were found in the portfolio source, README, Phase 2/3 instructions or their completion reports. The website therefore displays quote requests in NGN or USD. These proposed amounts are not imported into the application and are not published rates.

These are editorial suggestions for Allen to assess against effort, costs and target clients, not market benchmarks or currency conversions. NGN and USD prices need independent approval.

| Service | Proposed NGN starting price | Proposed USD starting price | Scope to agree before quoting |
| --- | ---: | ---: | --- |
| Business website / landing page | ₦200,000 | $350 | Page count, supplied content, revision rounds, contact integration |
| E-commerce launch | ₦450,000 | $800 | Catalogue size, payment provider, order tools and content entry |
| Custom application / SaaS | ₦900,000 | $1,600 | Discovery-led quotation; no fixed feature promise |
| Startup MVP | ₦900,000 | $1,600 | Core user journey, feature boundaries and milestone acceptance |
| Backend / API work | ₦200,000 | $350 | Endpoint count, data model, access rules and integrations |
| Redesign / optimization / maintenance | ₦75,000 | $150 | A defined task or improvement scope, not an unlimited monthly retainer |

All figures are proposed starting floors. They do not guarantee a complete product at that price. A written quotation must define deliverables, responsibilities, assumptions and exclusions.

## Approval required before activating numeric prices

- Approve or replace each NGN and USD amount, and confirm which services should show public starting prices.
- Confirm package limits, revision allowance, content responsibilities and acceptance criteria.
- Confirm deposits/payment stages, taxes, currency/invoicing policy, quote validity and change requests.
- Confirm third-party costs, hosting/domain ownership and support terms. No free or unlimited support promise is assumed.

Approved package prices belong in `src/data/services.js` under `pricingPackages[].startingPrices`. Null means quote-only; positive values render as From followed by the selected currency amount. Keep a missing currency quote-only. Do not derive USD automatically from NGN.
