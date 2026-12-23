# Goutam Kumar Jha — React.js UI/UX Portfolio

A responsive, accessible, designer-grade portfolio built with **React.js** and **Vite**.

## Features

- **Editorial Warm Design System**: Built on CSS custom properties (`src/styles/tokens.css`) with Light / Dark theme toggle, system preference detection, and live accent palette switching (**Terracotta**, **Deep Teal**, **Studio Indigo**).
- **Interactive Wireframe ↔ UI Hero Preview**: Visitors can toggle the hero preview card between low-fidelity wireframe mode and high-fidelity UI mode.
- **Filterable Case Studies + Detail Modal**: Filter projects by category (`Client work`, `E-commerce UI`, `Community`, `Beyond UI`) and open any project in an accessible modal with highlights, metadata, and next/previous navigation.
- **Interactive Process Explorer**: Click through all 5 stages (`01 Understand` → `05 Review`) to see deliverables and UX principles.
- **Live Design System Playground**: Click any swatch to copy its hex value, scrub the Fraunces display type scale slider, and test interactive button, input, and disabled states.
- **Contact Panel**: One-click email copy, direct contact links, and a validated quick-note form that opens your default mail client.
- **Accessibility First**: Skip-to-content link, scroll-spy active nav, mobile drawer menu, `>= 44px` tap targets, visible keyboard focus rings, ARIA landmarks/roles, and `prefers-reduced-motion` support.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize Your Content

All personal details, projects, process steps, skills, credentials, and social links live in one place:

- `src/data/portfolio.js`

Colors, fonts, radii, and shadows live in:

- `src/styles/tokens.css`
