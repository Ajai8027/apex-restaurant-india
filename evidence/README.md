# Evidence

Generated with real Chrome 158.0.8127.107 against the production Vite preview (`http://127.0.0.1:4173/`) on 2026-12-08.

- `screenshots/` — full-page captures at 320, 375, 768 and 1440px, plus mobile menu, keyboard focus, privacy target, the four registration states (empty, malformed email, missing consent, valid success), and live-deployment captures (layout and valid/invalid form states at https://apex-restaurant-india.vercel.app/).
- `logs/qa-results.json` — machine-readable results for layout, navigation, form validation, keyboard order, privacy target, links/labels, image loading, console output and network requests.
- `logs/live-qa-results.json` — the QA17 re-test of layout and all four registration states on the live HTTPS deployment, including 0 submission requests and no console errors.
- `offline/` — `file://` tests of the static `index.html` with Chrome networking disabled, including layout at all four widths, all form states, navigation, screenshots, console output and request evidence.
- `logs/console-log.json` and `logs/console-live.json` — captured console messages and page exceptions (none).
- `logs/build-output.txt` — final `npm run build` output (no warnings; static page and assets generated).
- `design-references/` — supplied desktop, tablet and mobile reference screenshots.
- `lighthouse/` — Lighthouse 13.7.0 mobile report in HTML and JSON (Performance 99, Accessibility 100, Best Practices 100, SEO 100).
