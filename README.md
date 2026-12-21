# Shrawan Patil — AI/ML Engineer Portfolio

**Live site:** https://shrawanpatil1.github.io/portfolio/

A single-page portfolio built to present end-to-end AI/ML work to recruiters.
Dark, premium aesthetic with a restrained neural-network hero, real project
metrics, accessible case-study dialogs, and a downloadable résumé.

## Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** (design tokens, glass surfaces, reveal animations)
- **Lucide React** for UI icons, plus inline brand SVGs for GitHub/LinkedIn
- **Fontsource** variable fonts (Space Grotesk, Inter, JetBrains Mono) — self-hosted, no external font requests
- Bespoke artwork for each project (`ProjectVisual.tsx`) driven by real results

## Getting started

```bash
cd portfolio
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # type-check + production bundle in dist/
npm run preview  # serve the production build at http://localhost:4173/portfolio/
```

> The app is configured with Vite `base: "/portfolio/"` for the GitHub Pages
> project URL, so it is served under `/portfolio/` locally too.

## Editing content

All résumé content, project metrics, skills, awards, and contact links live in
one typed file:

```text
src/data/portfolio.ts
```

Sections read from that file, so updating a metric or adding a skill does not
require touching layout code.

## Images & social share card

- `public/images/shrawan-patil.webp` / `.jpg` — portrait in the About section
  (4:5 crop, sourced from `image/image1.jpeg`)
- `public/images/shrawan-patil-avatar.jpg` — small navbar avatar (160×160)
- `public/og-image.jpg` — 1200×630 social preview rendered from
  `scripts/og-card.html` (headline, real metrics, portrait, links)

To update the portrait, replace the files in `public/images/` (keep the same
filenames) and re-render `public/og-image.jpg` from `scripts/og-card.html` at
1200×630. The originals in `image/` are left untouched (local only, ignored by
git).

## Project structure

```text
portfolio/
├── .github/workflows/deploy.yml # build + deploy to GitHub Pages on push
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg             # 1200×630 social share preview
│   ├── resume.pdf               # copy of resume/Shrawan_Patil_AI_ML_Resume.pdf
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       ├── shrawan-patil.webp   # About portrait (preferred)
│       ├── shrawan-patil.jpg    # About portrait fallback
│       └── shrawan-patil-avatar.jpg
├── scripts/
│   └── og-card.html             # source for the social share image
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # sticky glass nav, avatar, scroll progress, mobile menu
│   │   ├── Hero.tsx             # headline, stats, pipeline terminal card
│   │   ├── NeuralBackground.tsx # lightweight canvas network (reduced-motion aware)
│   │   ├── About.tsx            # portrait card, availability bar, profile & focus areas
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx         # featured build + supporting grid
│   │   ├── ProjectCard.tsx      # reusable compact + featured cards
│   │   ├── ProjectVisual.tsx    # bespoke, data-driven project artwork
│   │   ├── ProjectModal.tsx     # accessible case-study dialog
│   │   ├── ProjectBits.tsx      # shared badges, tech chips, metric grid
│   │   ├── Highlights.tsx       # education, awards, certifications, activities
│   │   ├── Contact.tsx          # email copy, channels, résumé download
│   │   ├── Footer.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── Reveal.tsx           # IntersectionObserver fade-up wrapper
│   │   └── Section.tsx          # shared section shell + heading rhythm
│   ├── data/portfolio.ts        # single source of truth for content
│   ├── hooks/useActiveSection.ts
│   ├── lib/
│   │   ├── accents.ts           # shared accent tokens
│   │   └── assets.ts            # base-path-aware URLs for public/ files
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
└── ...
```

## Updating the résumé PDF

Replace `public/resume.pdf` with an updated export. The navbar, hero, mobile
menu, and contact section all point to it via `assetUrl("resume.pdf")`.

## Verification

The production build and key interactions were verified with headless Chrome:

- production build passes `tsc --noEmit` and Vite bundling
- scrollspy highlights the correct nav item for every section
- case-study modal: focus moves into dialog, Tab stays trapped, Esc and the
  close button dismiss it, and body scroll is restored
- "Copy email" shows confirmation feedback
- mobile menu opens, navigates, and closes; no horizontal overflow at 390 px
- `prefers-reduced-motion` disables animations and reveals all content
- `/portfolio/resume.pdf` returns `200` with `application/pdf`
- portrait (880×1100), avatar (160×160), and `/portfolio/og-image.jpg` all load
  and return `200` with `image/*`
- the same checks pass against the deployed GitHub Pages URL

## Deployment

Hosted for free on **GitHub Pages** at
**https://shrawanpatil1.github.io/portfolio/**.

- Every push to `main` triggers `.github/workflows/deploy.yml`, which runs
  `npm ci`, builds the site, and deploys `dist/` through GitHub Pages.
- In the repository settings, **Pages → Build and deployment → Source** is set
  to **GitHub Actions**.
- To update the live site:

```bash
git add .
git commit -m "Describe your change"
git push
```

The site is a static SPA using same-page anchors, so no rewrite rules are
required. If you rename the repository, move to a root/user site, or add a
custom domain, update `base` in `vite.config.ts` and the absolute canonical /
Open Graph URLs in `index.html` (plus `public/robots.txt` and
`public/sitemap.xml`).
