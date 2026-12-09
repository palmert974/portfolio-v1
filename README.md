# Tamara Palmer, portfolio

My personal site: three case studies, smaller projects, experience and contact.
Live at https://portfolio-v1-blond-rho.vercel.app

## Stack

- React 18 with Vite
- SCSS with BEM class names, one stylesheet per component
- No UI framework and no CSS framework

## Decisions

- **Mobile-first.** Base styles are for phones. `@include tablet` (768px) and `@include desktop` (1200px) add layout as the screen grows.
- **Content separate from components.** All copy lives in `src/data/content.js`, so components only handle layout.
- **Light and dark themes** through CSS custom properties. Light is the default; the choice is saved in `localStorage`, with a fallback when storage is blocked.
- **The access audit demo** in case study two is a working React rebuild of a screen I built at work, using a seeded generator of made-up profiles (`src/data/auditData.js`). It has search, filters, sortable columns, a detail panel and CSV export.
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
