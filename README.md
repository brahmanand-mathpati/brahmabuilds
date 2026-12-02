# BrahmaBuilds — Portfolio Site

Personal portfolio and case-study site for **Brahmanand Mathpati**, trading as **BrahmaBuilds** — an AI & data studio offering dashboards, prediction models, and AI agents built from messy data through to production.

A static, dependency-free site: plain HTML, CSS and vanilla JavaScript. No build step, no framework, no backend.

## Pages

| Page | Description |
|---|---|
| `index.html` | Home — hero, services/capabilities, selected work, approach, about, contact |
| `work-quickbite.html` | Case study: QuickBite Analytics Platform |

The remaining work items on the home page (ShopAssist, TeleConnect Churn, EduPro Learner Analytics, Care Load Analytics) are marked **Coming soon** until their own case-study write-ups are ready.

## Project structure

```
index.html              Home page
work-quickbite.html     QuickBite Analytics Platform case study

css/
  home.css              Styles for the home page
  work.css              Styles for case-study pages

js/
  home.js               Home page behaviour: theme toggle, boot loader, stat counters,
                         hero particle canvas, approach text reveal, marquee pause/play,
                         custom cursor, contact form
  work.js                Case-study page behaviour: theme toggle

assets/
  portrait.jpg           Profile photo

package.json             npm script for local dev serving
.gitignore
```

## Running locally

No build tooling is required — any static file server works.

```bash
npm run dev
```

This runs `npx serve . -l 3000`, serving the site at `http://localhost:3000`.

Alternatively, open `index.html` directly in a browser, or use any other static server (e.g. `python -m http.server`).

## Features

- **Light/dark theme** — toggled per page, persisted across pages via `localStorage` (`bb-theme`)
- **Animated hero** — canvas-based particle network that reacts to cursor movement, with reduced-motion fallback
- **Boot loader** — a short initial loading animation with a live percentage counter
- **Scroll reveals** — CSS `animation-timeline: view()` where supported, with no JS dependency
- **Accessible by default** — real `<button>`/`<a>`/`<input>` elements, `aria-label`s on icon-only controls and decorative SVG, contrast-checked text
- **No backend** — the contact form opens a pre-filled Gmail compose window instead of submitting to a server

## Browser support

Targets evergreen browsers (Chrome, Edge, Firefox, Safari). Progressive-enhancement features (scroll-driven animations, `color-mix()`) degrade gracefully where unsupported. `prefers-reduced-motion: reduce` disables the loader, hero canvas motion, and other animations.

## Deployment

Static files only — deploy as-is to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages). No environment variables or build step needed.

## License

Released under the [MIT License](LICENSE). © 2026 Brahmanand Mathpati.

See also [REQUIREMENTS.md](REQUIREMENTS.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
