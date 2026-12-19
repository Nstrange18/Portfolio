# Cloudflare Pages readiness: preparation only

The portfolio is a static React 19 / Vite 7 application. No Pages project, DNS record, deployment or paid resource was created. The existing Vercel deployment remains unchanged.

## Recommended free configuration (subject to release approval)

| Setting | Recommended value |
| --- | --- |
| Product | Cloudflare Pages, Free plan, static assets only |
| Framework preset | React (Vite) |
| Repository root | Portfolio repository root |
| Build command | `npm run build` using the committed lockfile |
| Build output | `dist` |
| Node version | A supported Node 22 version meeting Vite's engine requirements (at least 22.12); pin the agreed build version using `NODE_VERSION` in build settings |
| Application environment variables | None required by the current app |
| Secrets / bindings | None; no Functions, Workers, database or storage binding required |
| Production branch | Choose the approved release branch during the deployment review; do not auto-publish this working branch |

The Formspree form ID is already public in the browser and is not a secret environment variable. Recipient settings live in the provider account. Never add credentials to VITE-prefixed variables.

## Routes and refresh

Current navigation uses one HTML page with fragment anchors; there are no separate project routes. Refreshing `/#projects` or `/#contact` uses the root document and preserves the fragment. No router dependency or forced redirect is needed. Pages normally serves a root index fallback when no root 404.html exists; the current output has no root 404.html. Validate any future path-based routes separately. Missing assets and unknown paths can be affected by the host's SPA fallback; test them during the actual preview review.

## Contact form

The browser POSTs directly to Formspree with JSON acceptance. This requires no server runtime on Pages. Confirm the form's recipient verification, quota, allowed production/preview domains and spam/challenge settings before an authorized live test. A static build does not prove delivery. Do not change the recipient, disable spam filtering or add a paid plan to bypass an issue.

## Hosting limitations and migration checks

- This build contains no server API; backend functionality must remain with Formspree or another separately approved service.
- Current Pages Free limits and maximum asset sizes must be checked at release time. Official documentation currently states 500 builds per month and 25 MiB per asset; this project's assets are checked against that ceiling locally.
- Current Cloudflare docs promote Workers Static Assets for new projects; Pages remains compatible with this static Vite output. If the account offers Workers by default, confirm the product choice before substituting it. No Wrangler dependency is needed for the proposed dashboard-based Pages workflow.
- A build environment needs registry access to install the existing lockfile dependencies, but no remote font service is used at runtime.
- Keep Vercel available for rollback. Do not change DNS, CV links or production metadata during the preparation phase.
- The current metadata, Open Graph asset URLs, robots sitemap location, sitemap and structured-data URLs all refer to the existing Vercel production address. No new canonical tag was introduced. After the final Cloudflare URL is confirmed and preview checks pass, update those references together under separate approval. Update the CV URL only after the new deployment is verified and that document change is authorized.
- New social assets will not resolve at the current production domain until an approved release includes them; verify locally now and use a real sharing debugger after deployment. Local metadata tests cannot verify an external social crawler cache.

## Phase 6 release sequence (not executed)

Review Phase 5 and commercial decisions; authorize a commit/push separately. Create a free preview with agreed build settings, review both themes and font loading, validate URLs/refresh/form configuration, and authorize one labelled delivery test only after its recipient is confirmed. Confirm actual inbox receipt, choose the final production hostname, then approve the metadata/URL changes and production release. Keep the existing Vercel site and a rollback checkpoint until acceptance. A preview or build is not approval to change DNS or publish production.

Sources: [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), [SPA serving behaviour](https://developers.cloudflare.com/pages/configuration/serving-pages/), [Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [Current static-site guidance](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/).
