# Strange Codes portfolio

Allen Nwuba's React portfolio, undergoing a phased transition into a freelance development website. Production: [strange-codes.vercel.app](https://strange-codes.vercel.app).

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
