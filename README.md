# Kova Studio — Design Agency Homepage

A single-page design agency website built for the Next.js Developer Internship task. The brand, copy, and artwork are fictional and were created for this submission.

**Concept:** an independent Helsinki studio with a warm editorial layout, an electric lime accent, and a confident, typographic voice.

![Kova Studio homepage preview](./public/og.png)

## Live demo

**https://kova-studio-design-agency.vercel.app**

**Repository:** [github.com/LathishDS/kova-studio-design-agency](https://github.com/LathishDS/kova-studio-design-agency)

The project is deployed on Vercel and configured for production builds.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Fonts | `next/font/google` — Geist, Bricolage Grotesque, Instrument Serif |
| Images | `next/image` with local WebP artwork |
| Linting | ESLint (`eslint-config-next`) |
| Deployment | Vercel |

## Features

- **Four required sections** — Hero, Services, Portfolio, and Contact, each implemented as its own component.
- **Responsive layout** — tested from 390 px mobile through wide desktop, with a dedicated mobile navigation panel.
- **Dark mode** — system-aware first load, manual toggle, and `localStorage` persistence with no flash of the wrong theme.
- **Motion** — staggered hero entrance, scroll reveals, hover interactions, marquee, rotating badge, and reduced-motion fallbacks.
- **Validated contact form** — inline errors, focus management, loading state, and a success confirmation. The form is intentionally client-side only.
- **SEO** — metadata, canonical URL, Open Graph and Twitter cards, JSON-LD `ProfessionalService` schema, `robots.txt`, `sitemap.xml`, and a custom favicon.
- **Accessibility** — semantic landmarks, skip link, labelled form fields, visible focus styles, `aria-invalid`/`aria-describedby`, keyboard-closable mobile menu, and motion preferences.
- **Branded 404** — a custom `not-found.tsx` that keeps the site shell and visual language.

## Getting started

**Requirements:** Node.js 20.9+ (built with Node 22) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx        # Fonts, metadata, theme bootstrap, header/footer shell
│  ├─ page.tsx          # Section composition + JSON-LD
│  ├─ globals.css       # Design tokens, dark theme, animations, form styles
│  ├─ not-found.tsx     # Branded 404
│  ├─ robots.ts         # Generated robots.txt
│  ├─ sitemap.ts        # Generated sitemap.xml
│  └─ icon.svg          # Favicon
├─ components/
│  ├─ forms/
│  │  └─ ContactForm.tsx
│  ├─ layout/
│  │  ├─ Header.tsx
│  │  └─ Footer.tsx
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ Services.tsx
│  │  ├─ Portfolio.tsx
│  │  └─ Contact.tsx
│  ├─ ui/
│  │  ├─ Container.tsx
│  │  ├─ Logo.tsx
│  │  ├─ Reveal.tsx
│  │  ├─ SectionHeading.tsx
│  │  └─ ThemeToggle.tsx
│  └─ icons.tsx
└─ data/
   └─ site.ts           # Brand, navigation, services, projects, stats, socials
public/
├─ og.png               # 1200×630 social preview
└─ work/                # Optimized WebP portfolio artwork
```

## Editing content

Almost all copy lives in [`src/data/site.ts`](./src/data/site.ts): brand details, email, location, social links, navigation, services, projects, stats, and marquee items.

- **Portfolio images:** replace files in `public/work/` and update the matching `image` paths.
- **SEO URL:** change `site.url` to the production domain before deploying. It feeds `metadataBase`, Open Graph URLs, `robots.txt`, the sitemap, and JSON-LD.
- **Social links:** the current entries point to the platforms' homepages because the studio is fictional. Replace them with real profile URLs.

## Contact form behaviour

The contact form validates in the browser and simulates a 900 ms request so the loading and success states are visible. **No data is sent or stored.** This is labelled in the UI. To make it production-ready, connect `handleSubmit` in `src/components/forms/ContactForm.tsx` to a route handler, server action, or form service.

## Deployment

The site is deployed on Vercel at **https://kova-studio-design-agency.vercel.app**.

For future changes:

1. Commit and push to `main` on GitHub.
2. If the Vercel Git integration is connected, a production deployment starts automatically.
3. Otherwise, run `npx vercel --prod` from this folder.
4. If you attach a custom domain, update `site.url` in `src/data/site.ts` and redeploy.

No environment variables are required for the current demo.

## Assumptions

- The agency, clients, projects, metrics, and case-study imagery are fictional; the artwork was created specifically for this task and does not use stock photography.
- Portfolio cards are intentionally non-clickable rather than linking to invented case studies.
- The contact form is a front-end demonstration only, as allowed by the brief.
- The production URL is `https://kova-studio-design-agency.vercel.app`; update `site.url` if you attach a custom domain.
- Dark mode defaults to the visitor's system preference, then follows the manual toggle.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

All three pass, and the homepage is statically prerendered at build time.
