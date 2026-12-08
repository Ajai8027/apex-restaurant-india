# Apex Restaurant — Seasonal Indian Kitchen

A responsive single-page landing page for Apex Restaurant, built with React, Vite and CSS Modules. The page presents the restaurant hero, the seasonal menu from `src/menu.json`, a local-only registration form, and the required footer/privacy disclosure.

- **Repository:** https://github.com/Ajai8027/apex-restaurant-india
- **Live deployment (HTTPS):** https://apex-restaurant-india.vercel.app/
- **Stack:** React 18.3.1, Vite 5.4.21, CSS Modules, Node.js 22 LTS

## Setup

```bash
# Node.js 22 LTS and npm are required
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
```

`package-lock.json` is committed. `node_modules/` and `dist/` are ignored.

## Project structure

```
index.html
public/
  assets/            supplied logo, hero and menu SVGs
  robots.txt
src/
  App.jsx            page composition and skip link
  main.jsx           React entry point
  index.css          design tokens, reset, global focus/reduced-motion rules
  menu.json          canonical menu names, descriptions, prices and image paths
  components/
    Header.jsx / Header.module.css
    Hero.jsx / Hero.module.css
    Menu.jsx / Menu.module.css
    RegistrationForm.jsx / RegistrationForm.module.css
    Footer.jsx / Footer.module.css
design-references/   supplied desktop/tablet/mobile reference PNGs
evidence/            screenshots, browser/console logs and Lighthouse report
QA_TEST_CASES.csv    completed QA matrix
COMPLETION_NOTE.txt  submission note, URLs, test date and limitations
```

## Components

- **Header** — brand logo, desktop links to `#menu` and `#registration`, and an accessible mobile toggle (`aria-expanded`, `aria-controls`, Escape to close and return focus).
- **Hero** — label, H1, introduction and the `Join the table` CTA targeting `#registration`.
- **Menu** — renders all three items from `src/menu.json` with exact names, descriptions, INR prices and descriptive alt text. Three vertical cards on tablet/desktop; horizontal image-and-text cards on mobile.
- **RegistrationForm** — controlled fields for full name, email and explicit consent.
- **Footer** — brand line, `Menu updates` (`#registration`), `Privacy` (`#privacy`) and the required disclosure at the `#privacy` destination.

## Registration behaviour

- Name is trimmed and must contain at least 2 characters.
- Email must match a basic address pattern (`local@domain.tld`).
- An explicit consent checkbox is required.
- Invalid submissions are blocked. Each invalid field gets an accessible, field-level `role="alert"` message, `aria-invalid="true"` and an `aria-describedby` link; focus moves to the first invalid field.
- A valid sample submission displays exactly `Thanks for registering for menu updates.`, focuses the status message, clears the fields/consent and leaves the success message visible.
- Nothing is transmitted or persisted: there is no `fetch`, storage call or backend. The form is for local preview only.

## Responsive design

- Fluid container with a 1200px maximum and 20/48/120px gutters at the 375/768/1440 reference widths.
- Breakpoints at 480, 600, 768, 1024 and 1200px.
- Verified at 320, 375, 768 and 1440px with no horizontal overflow and no clipped text.
- Typography uses system Georgia for display text and Arial/system sans for UI text; no font downloads.

## Accessibility and performance

- Semantic `header`, `main`, `section`, `nav`, `form` and `footer` landmarks; one H1 and labelled sections.
- Skip link, visible `:focus-visible` outlines, programmatic labels for every input, reduced-motion support and WCAG AA contrast.
- Production Lighthouse, mobile emulation, Chrome 158.0.8127.107, Lighthouse 13.7.0 (2026-12-08): **Performance 99, Accessibility 100, Best Practices 100, SEO 100**.

## QA evidence

- `QA_TEST_CASES.csv` — all 17 scenarios with viewport, browser, actual result, status and evidence path.
- `evidence/screenshots/` — real Chrome captures for each viewport, the live HTTPS deployment and each validation state.
- `evidence/logs/` — browser console/network results, layout measurements, live-deployment re-test results and the production build log.
- `evidence/lighthouse/` — full mobile Lighthouse HTML and JSON reports.

No secrets, real contact details or remote image dependencies are used.
