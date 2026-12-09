# Tamara Palmer, portfolio

My personal site: three case studies with their own pages, a live React demo, smaller projects, experience and contact.
Live at https://portfolio-v1-blond-rho.vercel.app

![Portfolio home page](docs/screenshot.png)

## How I built it

- Started from what recruiters and hiring engineers say they check first: who I am, what I build, proof, and how to reach me.
- Designed mobile-first in SCSS with BEM, then added tablet and desktop layouts.
- Built the access audit demo as its own component with made-up data, so engineers can try real behavior instead of reading about it.
- Kept every claim on the page tied to real work, with numbers where I have them.

## Stack

- React 18 with Vite
- SCSS with BEM class names, one stylesheet per component
- No UI framework and no CSS framework

## Decisions

- **Mobile-first.** Base styles are for phones. `@include tablet` (768px) and `@include desktop` (1200px) add layout as the screen grows.
- **Content separate from components.** All copy lives in `src/data/content.js`, so components only handle layout.
- **Light and dark themes** through CSS custom properties. Light is the default; the choice is saved in `localStorage`, with a fallback when storage is blocked.
- **Case study pages** use a small hash router (`src/hooks/useRoute.js`), so each project has its own link without adding a routing library.
- **The access audit demo** in the Agent Access Audit case study is a working React rebuild of a screen I built at work, using a seeded generator of made-up profiles (`src/data/auditData.js`). It has search, filters, sortable columns, a detail panel and CSV export.
- **The photo slideshow** uses CSS scroll-snap, so swiping works natively. Autoplay pauses on hover or focus and is off for people who prefer reduced motion.
- **Accessibility:** semantic sections and headings, a skip link, visible focus rings, `aria-sort` on table headers, alt text on every image, and labels on every form field.

## Run locally

```
npm install
npm run dev
```

## Structure

```
src/
  components/   one folder per component: Component.jsx + Component.scss
  data/         page copy and demo data
  hooks/        useTheme
  styles/       variables, mixins, global styles
public/assets/  images and resume PDFs
```
