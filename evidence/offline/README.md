# Static page evidence

Generated with real Chrome 158.0.8127.107 on 8 December 2026 against:

`file:///C:/Users/karth/OneDrive/Desktop/Vs%20Code/Work/deliverable_tW8NnqJG2clGoEahqtGR/index.html`

The browser was put in offline mode (`navigator.onLine === false`) before opening
the file. No server was used. The page loaded `assets/css/styles.css`,
`assets/js/app.js` and the five images from `assets/images/` using relative
`file:` URLs.

- `offline-qa-results.json` — layout at 320, 375, 768 and 1440px; navigation,
  form validation, keyboard order, privacy target, image loading, console output
  and request URLs.
- `offline-console.json` — captured console messages and page exceptions.
- `screenshots/` — captures for each viewport, validation errors, valid success
  state, keyboard focus and the privacy target.
- `static-build.txt` — `npm run build` output.

Result: all five SVG images loaded, all four layouts had no horizontal overflow,
all form states behaved exactly as on the live site, there were 0 console
errors/warnings/page exceptions, and the only requests were local `file:` URLs
for the page, stylesheet, script and images. No `http(s)` request was made.
