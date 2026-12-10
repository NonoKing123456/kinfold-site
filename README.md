# Kinfold — multi-page website from a design system

A fully responsive, multi-page marketing site for a fictional shared-money app, built the way a Figma design is handed off: design tokens first, then reusable components, then pages.

**Live site:** https://nonoking123456.github.io/kinfold-site/

> Kinfold is a fictional brand built as a portfolio piece. Names, numbers and quotes are illustrative.

## Pages

Home · Features · Pricing (monthly/yearly toggle + comparison table) · About (timeline, team) · Journal (list + statically generated articles) · Contact (validated form) · Design system · 404

## Design-to-code details

- **Design tokens** — colours (OKLCH CSS variables), type scale, spacing, radii and breakpoints, all documented on `/styleguide`.
- **Layout grid overlay** — press <kbd>G</kbd> on any page (desktop) to toggle the 12-column grid; the corner pill shows the live breakpoint.
- **App mockups in code** — phone screens are real HTML/CSS, so they stay crisp at any size and are easy to edit.
- **Accessible by default** — semantic landmarks, `aria-current` navigation, keyboard-friendly FAQ (`<details>`), labelled form fields with inline errors, reduced-motion support.

## Stack

Next.js 16 (static export) · React 19 · TypeScript · Tailwind CSS v4 · lucide icons · sonner

```bash
npm install
npm run dev
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
