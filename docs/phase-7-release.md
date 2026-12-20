# Strange Codes production release

Allen approved production launch on 20 December 2026, including both themes,
commercial terms, portrait, credentials, motion, project hierarchy and CV.
Allen confirmed receipt of both Brevo emails. No real emails are sent by
automated release validation. This approval supersedes the historical Phase 6
preview gates in `phase-6-release.md` and `contact-operations.md`.

## Release targets

- Repository: `Nstrange18/Portfolio`, production source branch `main`.
- Existing Cloudflare Pages project: `strange-codes` (Direct Upload).
- Official assigned domain: `https://strange-codes.pages.dev/`.
- Existing Pages production branch: `phase-6-cloudflare-release`.
- Build: `npm run build`; output: `dist`. Deploy from the repository root so
  Wrangler includes `functions/` and the generated API routing file.
- `dist/release.json` identifies the deployed Git commit and dirty state.
- No new paid resources or subscriptions are required.

## Preserved fallback

The existing `https://strange-codes.vercel.app/` deployment remains available.
`vercel.json` disables new automatic Vercel Git deployments: this release uses
Pages Functions, so sending its frontend alone to Vercel would omit the contact
API. Re-enabling Vercel deployment requires a compatible API implementation or
a deliberate return to the older verified application. Do not delete the
existing Vercel deployment.

## Configuration and data

Production requires encrypted `BREVO_API_KEY` and `TURNSTILE_SECRET_KEY`, public
sender/recipient configuration and the existing `CONTACT_DB` D1 binding.
Secrets remain in server-side bindings. The public Turnstile site key is built
into the frontend. See `contact-operations.md` for limits, retention and delivery
semantics. Check remote migrations before deployment; do not reset or recreate
the database. Never replay enquiries or clear duplicate records during rollback.

## CV and public metadata

The approved one-page PDF replaces the public CV download. It includes verified
credentials, pending formal graduation/clearance, full-time FocusGrid employment,
the underlined Delobie project link, the corrected LinkedIn URL and the assigned
Cloudflare portfolio URL. Canonical, Open Graph, structured-data, sitemap and
robots references use the same production domain. Editable DOCX and release
validation artifacts are retained in the local release output directory.

## Verification and recovery

Run lint, the production build, mocked contact tests and a consolidated isolated
UI check. After deployment, verify HTTPS, `release.json`, final CV checksum and
hyperlinks, metadata, static assets, Pages Functions, widget rendering and
responsive controls. GET `/api/contact` must return 405; invalid same-origin JSON
must return 422 without contacting email providers. Provider acceptance is not
inbox verification; Allen's manual email confirmation is the delivery evidence.

For a later release, roll back through Pages Deployments to the last verified
production deployment, or rebuild that exact Git commit in an isolated checkout
and upload it to this project's production branch. For this first production
launch, use the preserved Vercel deployment if Cloudflare acceptance fails.
Keep D1 data and existing deployments intact. Prefer revert commits over force
pushes. Verify the release identifier, API availability and CV checksum after
any rollback. Do not treat an uploaded preview as a production release.
