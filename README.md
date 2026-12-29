# Strange Codes — freelance developer portfolio

**Your idea. My code. Real solutions.**

A professional portfolio and freelance services website by Allen Nwuba, built to help prospective clients explore services, evaluate real project work and submit structured enquiries.

[Visit the portfolio](https://strange-codes.pages.dev/) · [Explore projects](https://strange-codes.pages.dev/#projects) · [Contact](https://strange-codes.pages.dev/#contact)

[![Strange Codes — portfolio and services](public/brand/strange-codes-social-v2.png)](https://strange-codes.pages.dev/)

## What the site offers

- Project showcases and case studies with clear roles, technologies, status and public links.
- Service descriptions, pricing in NGN and USD, and a structured client enquiry process.
- Responsive layouts, keyboard-friendly controls, reduced-motion support and persistent theme switching.
- Forest & Copper and Sandstone & Rust visual themes, locally hosted fonts and social sharing metadata.
- A downloadable résumé and professional contact links.

## Technology

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite 7, Tailwind CSS 4 |
| UI | Framer Motion, Iconify, Sonner |
| Backend | Cloudflare Pages Functions |
| Enquiry protection | Cloudflare Turnstile, D1 |
| Email | Brevo transactional email |
| Hosting | Cloudflare Pages |

## Architecture

```mermaid
flowchart LR
  A[Visitor] --> B[React portfolio]
  B --> C["POST /api/contact"]
  C --> D[Server validation]
  D --> E[Turnstile verification and D1 safeguards]
  E --> F[Brevo email API]
  F --> G[Persist outcome and return feedback]
```

The contact endpoint validates input, limits abuse, verifies the security token and protects against duplicate submissions. It distinguishes provider acceptance from actual inbox delivery and returns appropriate feedback for unsuccessful or uncertain outcomes. See [contact operations](docs/contact-operations.md) for configuration and delivery semantics.

## Run locally

Use Node.js 22.13 or newer within the 22.x line and npm 10.

```sh
git clone https://github.com/Nstrange18/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The static frontend can be developed independently. For end-to-end contact functionality, follow the Pages Functions setup and bindings in [contact operations](docs/contact-operations.md). Keep provider secrets server-side; use isolated development data and mocked integrations for routine checks.

## Validation

```sh
npm run lint
npm run test:contact
npm run build
npm run preview
```

Contact tests use mocked provider responses. A passing build or accepted provider request is not proof of inbox delivery.

## Repository guide

| Path | Purpose |
| --- | --- |
| `src/Pages/` | Portfolio sections |
| `src/components/` | Shared interface components |
| `src/data/projects.js` | Public project records and case studies |
| `src/data/services.js` | Services and commercial configuration |
| `src/index.css` | Theme tokens and shared styles |
| `functions/api/contact.js` | Server-side enquiry endpoint |
| `public/` | Optimized media, fonts and branding |
| `tests/` | Contact regression tests |
| `docs/` | Development and operational records |

## Deployment and development history

The canonical public site is [strange-codes.pages.dev](https://strange-codes.pages.dev/). Deploy the Vite build output to Cloudflare Pages with the repository's Pages Functions and required bindings configured. Review [contact operations](docs/contact-operations.md) before changing provider or deployment settings.

Past implementation checkpoints are preserved in the [historical README](docs/readme-development-history.md) and the [Phase 6 release record](docs/phase-6-release.md). They are historical records rather than current configuration instructions.

## Connect

[Allen Nwuba on GitHub](https://github.com/Nstrange18) · [LinkedIn](https://www.linkedin.com/in/allen-nwuba-96941230b/) · [X](https://x.com/Strangers174303)

**Strange Codes — available for freelance projects and remote collaborations.**
