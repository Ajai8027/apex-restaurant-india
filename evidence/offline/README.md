# Offline version evidence

Generated with real Chrome 158.0.8127.107 on 8 December 2026 against:

`file:///C:/Users/karth/OneDrive/Desktop/Vs%20Code/Work/deliverable_tW8NnqJG2clGoEahqtGR/offline/index.html`

The browser was put in offline mode (`navigator.onLine === false`) before opening
the file. No server was used.

- `offline-qa-results.json` — layout at 320, 375, 768 and 1440px; navigation,
  form validation, keyboard order, privacy target, image loading, console output
  and request URLs.
- `offline-console.json` — captured console messages and page exceptions.
- `screenshots/` — offline captures for each viewport, validation errors, valid
  success state and keyboard focus.
- `offline-build.txt` — `npm run build:offline` output.

Result: all six embedded SVG images loaded from data URIs, all four layouts had
no horizontal overflow, all form states behaved exactly as on the live site,
there were 0 console errors/warnings, and the only requests were the local HTML
document and `data:` image URIs.
