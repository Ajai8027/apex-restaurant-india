# Apex Restaurant — Seasonal Indian Kitchen

A responsive single-page landing page for Apex Restaurant, built with React, Vite and CSS Modules. The page presents the restaurant hero, the seasonal menu from `src/menu.json`, a local-only registration form, and the required footer/privacy disclosure.

- **Repository:** https://github.com/Ajai8027/apex-restaurant-india
- **Live deployment (HTTPS):** https://apex-restaurant-india.vercel.app/
- **Static page:** `index.html` (opens directly, no server required)
- **Stack:** React 18.3.1, Vite 5.4.21, CSS Modules, Node.js 22 LTS

## Open the page

Double-click `index.html`. It loads the compiled stylesheet, script and images from the local `assets/` folder using relative paths, so it works without a server or an internet connection.

The page keeps the full behavior: responsive layouts, mobile navigation, hash links, menu rendering and local-only registration validation. It makes no external network requests and sends or stores no registration data.

## Google Drive preview

This project is ready to be shared on Google Drive:

• **Live URL preview**: Google Drive can preview the live HTTPS deployment at
  `https://apex-restaurant-india.vercel.app/`. This renders fully and matches
  the live site (see QA17 in QA_TEST_CASES.csv).

• **Offline file**: The `index.html` file at the project root can be
  double-clicked to open locally with no server or network required. It keeps
  the full layout, navigation, menu and form validation.

To share on Google Drive:
1. Upload the project folder to Google Drive.
2. Share the folder with the reviewer as **Viewer (read-only)** by 11 December 2026.
3. The reviewer can either:
   - Click the live URL for a rendered preview in Drive, or
   - Double-click `index.html` to open it locally (no server or internet needed).

## Setup

```bash
# Node.js 22 LTS and npm are required
npm install
npm run dev           # React development server at /src/app.html
npm run build         # regenerate index.html, assets/css and assets/js
npm run build:vercel  # production output in dist/ for deployment
npm run preview       # build the deployment output and serve it
```

`package-lock.json` is committed. `node_modules/`, `dist/` and `.vercel/` are ignored.

## Project structure

```text
index.html                   only index.html; the static page
assets/
  css/styles.css             compiled stylesheet and theme rules
  js/app.js                  compiled application, loaded with defer
  images/                    supplied logo, hero and menu SVGs
evidence/
  design-references/         supplied desktop/tablet/mobile reference PNGs
  screenshots/               browser captures for the QA matrix
  logs/                      console, network, layout and build results
  offline/                   file:// test results for the static page
  lighthouse/                full mobile Lighthouse HTML and JSON reports
src/
  app.html                   Vite development/build entry (not index.html)
  App.jsx                    page composition and skip link
  main.jsx                   React entry point
  index.css                  design tokens, reset, focus and reduced-motion rules
  menu.json                  canonical menu names, descriptions, prices and image paths
  components/
    Header.jsx / Header.module.css
    Hero.jsx / Hero.module.css
    Menu.jsx / Menu.module.css
    RegistrationForm.jsx / RegistrationForm.module.css
    Footer.jsx / Footer.module.css
scripts/
  build-static.mjs           generates index.html and the assets/css, assets/js folders
  prepare-vercel.mjs         prepares dist/index.html for deployment
vite.config.js               Vite entry, dev server and build configuration
vercel.json                  deployment build command and output directory
QA_TEST_CASES.csv            completed QA matrix
COMPLETION_NOTE.txt          submission note, URLs, test date and limitations
robots.txt
```

The Vite entry is `src/app.html` so the main folder can keep a single working `index.html`. The build writes that page plus `assets/css/styles.css` and `assets/js/app.js`; it does not keep a second HTML copy.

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
- `evidence/offline/` — `file://` QA results, console log and screenshots proving the static page works with networking disabled.
- `evidence/lighthouse/` — full mobile Lighthouse HTML and JSON reports.
- `evidence/design-references/` — the supplied reference screenshots used for layout comparison.

No secrets, real contact details or remote image dependencies are used.
