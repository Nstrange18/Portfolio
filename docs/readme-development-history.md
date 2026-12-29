# Historical README — development checkpoints

> Archived development history. Earlier preview URLs, provider choices, launch gates and phase-specific statements below describe past checkpoints, not the current production setup. Use the root README and contact operations guide for current instructions.

# Strange Codes portfolio

Allen Nwuba's React portfolio, undergoing a phased transition into a freelance development website. Production: [strange-codes.vercel.app](https://strange-codes.vercel.app).

## Current release status: Phase 6

The current preview contact flow uses a Cloudflare Pages Function at `/api/contact`, Brevo transactional email, server-verified Turnstile and separate D1 security stores for preview and production. See [contact operations](contact-operations.md). Formspree is retained only as a documented manual rollback. Never send through both providers. `npm run test:contact` runs isolated backend tests with mocked network responses; manual inbox confirmation is required before production release.

The approved professional portrait, five supplied credential previews, completed Delobie entry and full-time FocusGrid role are included in this preview update. DearScene's completed media/sharing status is confirmed by Allen. The Latest2 CV review draft is maintained under `C:\Projects\output\portfolio-phase6\cv`; final production URL replacement and the downloadable CV update are still gated on the final release.

Phase 6 supersedes the historical pricing and policy notes below. The ten approved independent NGN/USD starting rates, three primary packages and payment policies are centralized in `src/data/services.js`. The detailed rates and commercial terms use compact, keyboard-accessible disclosure controls. Monthly maintenance is explicitly recurring. See [Phase 6 release record](phase-6-release.md) for deployment checks and outstanding release gates. Vercel remains the production fallback until the Cloudflare release is verified.

`npm run build` creates the Vite `dist` output and then generates Cloudflare Pages security/cache headers and `release.json`. No server functions, runtime secrets or new dependencies are required. Inline structured-data scripts receive exact CSP hashes; inline styles are allowed for existing Motion animations. Preview deployments must be verified before publishing production.

## Stack and commands

React 19, Vite 7, Tailwind CSS 4, Framer Motion and Iconify. This is a single-page application with section anchors; there is no routing library or application backend in this repository.

Use Node 22.13 or newer within the 22.x line and npm 10. From the repository root:

```sh
npm ci
npm run dev
npm run lint
npm run build
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5187
```

The default development address is `http://localhost:5173`. Preview serves the most recent production build at `http://127.0.0.1:5187`. There is currently no dedicated unit-test or TypeScript-check script.

## Structure

- `src/Pages/`: Hero, Projects, About, Experience and Contact sections.
- `src/components/`: Navigation, featured projects, project cards, resilient images and footer.
- `src/data/projects.js`: Public project records and featured display order. Each record has a stable ID, title, description, category, status, role, stack, accessible screenshot metadata, public demo, optional public source URL, display order and optional case study/release notes.
- `src/index.css`: Tailwind semantic color, typography, spacing, radius and focus tokens; keyboard and reduced-motion foundations.
- `public/optimized/`: Responsive WebP variants and an interim portrait favicon. Original assets remain preserved in `public/`.

## Content and release boundaries

Featured order: VowLink, DearScene, CampusAid. Keep live-product status separate from active development, and distinguish implemented features from production activation gates. Only include public, intended source-code links. Never include private client implementation details or credentials in project data.

The existing contact form posts directly to Formspree. Receipt and inbox delivery require a separately authorized end-to-end check; a successful site build does not verify delivery. Do not submit real messages as part of routine browser checks.

The CV PDF is a separately maintained artifact. Phase 2 preserves it byte-for-byte; its education wording requires review against the website's pending formal graduation wording.

No approved Strange Codes logo was available for Phase 2. The small portrait favicon is temporary until an approved brand asset is supplied. No production deployment is part of the local foundations work.

## Phase 3 brand and composition

Strange Codes is Allen Nwuba's personal freelance brand. The current wordmark is temporary typography, pending an approved logo. The palette uses charcoal `#111827`, slate `#1F2937`, off-white `#F9FAFB`, cyan `#06B6D4` and supporting gray `#D1D5DB`. Typography prefers Inter and JetBrains Mono with local system fallbacks; no remote font request or font dependency is introduced.

`Brand`, `ActionLink`, `SectionHeading` and `ProjectCaseStudy` provide small shared presentation primitives. Sections remain composed explicitly in `src/App.jsx`; future sections can be inserted there and added to the navigation only once they exist. Project content remains separate from presentation in `src/data/projects.js`.

`Icon` wraps the existing Iconify renderer with the nine official Tabler drawings bundled in `src/data/tabler-icons.json`; production icons require no external API request. Add any future icon to that local registry. The upstream MIT license is preserved in `public/licenses/tabler-icons-LICENSE.txt`.

Start a project actions link to the contact section. Phase 4 adds services, quotations, workflow and structured enquiries as documented below. FAQ content remains outside the current implementation. No new backend, authentication, analytics or hosting integration is included. The static Vite output remains portable; future Cloudflare Pages hosting is a candidate, with no platform resources or subdomain configured.

## Phase 4 services and enquiry flow

`Services`, `Pricing` and `Process` extend the approved brand without changing the existing hero, professional history or CV artifact. Six service records and three quotation packages live in `src/data/services.js`. NGN and USD amounts are intentionally null until approved. Numeric starting prices are supported by the shared formatter. See `docs/phase-4-pricing-proposal.md` for a review-only proposal; it is not imported into the website.

Service/pricing links use `EnquiryLink` and shared App state to preselect the contact service while keeping the normal `#contact` anchor. The form retains the existing public Formspree endpoint, adds accessible validation, persistent feedback, duplicate-request prevention, a 20-second timeout, rate-limit messaging and the supported `_gotcha` honeypot. It never claims inbox delivery from HTTP acceptance. Routine QA intercepts all submissions; live delivery and account-level spam settings remain unverified.

Phase 4 used a fixed dark presentation; Phase 5 adds the persistent theme control described below. Static Vite output remains suitable for a later Cloudflare Pages evaluation. The current public portfolio remains https://strange-codes.vercel.app. Phase 5, hosting migration and release actions require separate approval.

## Phase 5 identity and launch readiness

The default Forest & Copper theme and optional Sandstone & Rust theme share semantic tokens in `src/index.css`. `public/theme-init.js` applies a valid saved choice before CSS paints; first-time visitors start dark. `ThemeToggle` stores only the theme preference and remains usable when browser storage is unavailable. Manrope headings, DM Sans body text and IBM Plex Mono technical details are self-hosted under `public/fonts/`, with OFL licences in `public/licenses/`. Screenshot and portrait colours are preserved.

The FAQ uses native details/summary controls and neutral wording for policies awaiting agreement. Public pricing remains quote-only. `docs/phase-5-commercial-proposal.md` is review-only, and `docs/phase-5-contact-verification.md` contains the fictional test that must not be sent until its destination is confirmed and Allen authorizes it.

SEO now includes Person/WebSite structured data, Open Graph/Twitter metadata, a locally generated social image, portrait-based icons, robots.txt and a one-URL sitemap. All production URL references retain the current Vercel address; no new canonical URL is introduced. Social assets are local release changes and are not available at the production URL until separately deployed. See `docs/phase-5-cloudflare-readiness.md` for build settings, routing, contact limitations and the later release sequence. No Cloudflare resource or deployment is part of Phase 5.
