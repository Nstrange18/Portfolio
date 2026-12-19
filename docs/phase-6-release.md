# Phase 6 release record

## Preserved development

- Phase 4 checkpoint: `196a8303957af2c5084aa6cddbed00895283f85d`.
- Phase 5 checkpoint: `ef6b0bedf728f9255d4c29ff68a5d5456b3bec7b`.
- Release branch: `phase-6-cloudflare-release`.
- Keep the existing Vercel production deployment active. Do not merge to its production branch as part of preview deployment.

## Approved commercial configuration

`src/data/services.js` is authoritative. NGN/USD prices are independent, not converted. The three primary cards start at 120,000/250, 450,000/900 and 750,000/1,500. The ten-service disclosure includes separate business website, custom application and SaaS rates, plus recurring monthly maintenance.

Small projects: 50% upfront, 50% before handover. Large projects: 40% upfront, 30% at the agreed milestone, 30% before handover. Classification and milestones belong in the written quotation. Quotes last 14 days; two revision rounds are within agreed scope; additions are quoted separately. The 30-day bug-fix warranty covers agreed functionality. Maintenance is separate. Clients pay hosting, domains and subscriptions. Agreed custom code transfers after full payment, subject to existing and third-party licences. Work starts after initial payment and required materials. No checkout, refund policy or guaranteed launch date has been added.

## Hosting configuration

Cloudflare confirmed creation of Pages project `strange-codes`, assigning `https://strange-codes.pages.dev/`. Assignment does not establish that production is live. Production branch is `phase-6-cloudflare-release`; preview branch is `phase6-preview`. Use cached Wrangler for direct upload; no new package was installed. This project does not use paid services or Pages Functions.

Build: `npm run build`; output: `dist`; Node 22.13+ within 22.x. This anchor-based SPA needs no rewrite file: Pages' default SPA fallback applies when there is no root `404.html`. Verify navigation and refresh on the deployed preview.

The postbuild script generates CSP, anti-framing, MIME-sniffing, referrer and permissions headers. Only hashed `/assets/*` files receive immutable one-year caching. Root HTML, the CV and release identifier revalidate. Other static assets keep Pages defaults. No application environment variables or frontend secrets are needed; deployment authentication stays outside the build output.

Free-plan suitability checked against Cloudflare documentation on 19 December 2026: static requests are free and unlimited; this build is below 20,000 files and 25 MiB per asset. No plan upgrade requested.

- https://developers.cloudflare.com/pages/functions/pricing/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/configuration/serving-pages/

## Release gates

1. Verify preview rendering, CSP, static assets, links and all commercial/form regression checks.
2. Confirm Formspree form `xpqqaaek` ownership, verified recipient, sender address, domain restrictions, quota and spam/challenge settings. Exactly one live test is authorized, with subject `STRANGE CODES — Production Readiness Test`. No live POST has been sent. Provider acceptance and inbox receipt must be recorded separately. Unverified delivery remains a launch blocker.
3. The latest source is now confirmed: `C:\Users\USER\Downloads\Nwuba_Allen_Full_Stack_Developer_CV_Latest2docx` (DOCX content without an extension), with matching one-page PDF `Nwuba_Allen_Full_Stack_Developer_CV_Latest2`. Its LinkedIn hyperlink is correct. Preserve this source rather than the old embedded PDF. Allen confirmed formal graduation/clearance are not completed; academic work and defence are complete. The source's “graduate” profile and “Graduated November 2026” wording need correction. Delobie ownership wording, employment dates and DearScene production-feature claims still require reconciliation; no uncertain claims have been modified.
4. After production URL loads publicly over HTTPS, update metadata, canonical, sitemap, social references and the verified source CV. Render DOCX/PDF, verify one-page formatting and hyperlinks, replace download, rebuild and deploy the final artifact.

Account UI attachment was unavailable in this session. Existing Cloudflare OAuth worked through Wrangler. The connected Gmail account is a different address from the portfolio's public contact address, so it does not establish that the contact recipient is correct.

## Completed preview validation

- Preview alias: https://phase6-preview.strange-codes.pages.dev/.
- First successful preview: https://a660a188.strange-codes.pages.dev/; no production deployment was made.
- Lint and production build passed. Dependency audit: zero known vulnerabilities. No dependencies installed.
- 157 local assertions passed. 165 preview assertions passed, including the Phase 5 coverage adapted to approved commercial content and additional deployment checks. One network-idle navigation timeout interrupted the last three original preview checks; a focused follow-up completed those checks and eight hosting checks without changing the app.
- Both themes, persistence and storage-blocked fallback; six widths (320, 375, 390, 768, 1024, 1440); keyboard navigation, disclosure controls, focus, validation, five mocked POST scenarios, all service/card/detailed-rate preselection, approved rates and policies passed.
- All nine project records and featured order retained. All 13 public project/repository links returned successful responses. These checks do not verify authenticated project features.
- Automated contrast scan: 356 visible text elements per theme, no text/control failures. This is not a complete manual accessibility certification.
- Eleven content images decoded successfully with alt text and intrinsic dimensions. Local fonts and icons made no external font/icon API requests.
- Verified deployed CSP, anti-framing, MIME and permissions headers; preview `noindex`; immutable hashed scripts; revalidating CV; correct release identifier; direct fragment refresh and SPA fallback. No CSP console errors on initial load.
- Build output: JavaScript 424.04 kB / 135.36 kB gzip; CSS 37.03 kB / 8.23 kB gzip. 66 output files, largest asset 549,036 bytes.
- Single unthrottled mobile observation: TTFB about 97 ms, DOM ready about 1.9 s, CLS 0.067, LCP 6.17 s. Follow-up LCP was 1.81 s, identifying the portrait as the largest content. These resource-constrained observations vary; no Lighthouse score, field Core Web Vitals or performance guarantee is claimed.
- At 390px the collapsed page is 20,758px tall versus Phase 5's 20,612px: reduced section padding largely offsets the new commercial content, but does not shorten the total page. No approved section was removed.
- Screenshots, raw results and latest-source CV review: `C:\Projects\output\portfolio-phase6\`. Both-theme desktop/mobile images are in `preview\`.

Formspree status remains: submission not attempted; provider acceptance unverified; inbox receipt unverified; account restrictions/quota/spam settings unverified. The user authorized proceeding, but has not supplied the requested destination configuration. Preserve the one-test allowance until that prerequisite is established. Production SEO still references the active Vercel URL deliberately; final Pages canonical/social/sitemap and CV replacement are pending the release gates above.

## Rollback

For the first Cloudflare release, there is no earlier Cloudflare production deployment to roll back to. Keep using the active Vercel URL if release verification fails. For later releases, use Pages dashboard → project → Deployments → last verified production deployment → Rollback; do not delete deployments needed for recovery. Alternatively rebuild a verified release commit in an isolated checkout and direct-upload its `dist` to this project's production branch. Never force-push or overwrite unrelated branches. Check `release.json`, page content and the CV checksum after rollback.

## External profile checklist after verified launch

Manually replace the old URL in LinkedIn contact/featured sections, GitHub profile and profile README, relevant repository descriptions, job-board/recruiter profiles, freelance profiles, email signature, business contact cards and future CV copies. No profiles or social announcements have been changed by this task.
