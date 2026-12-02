# Requirements

This is a static site. There is no build step, no database, and no environment variables.

## To view the site

- Any evergreen browser: Chrome, Edge, Firefox, or Safari (current versions).
- JavaScript enabled (theme toggle, hero animation, and contact form depend on it).

## To run it locally

One of the following:

| Option | Requirement | Command |
| --- | --- | --- |
| npm script | Node.js 18+ and npm (`serve` is fetched on demand by `npx`) | `npm run dev` |
| Python | Python 3.x | `python -m http.server 3000` |
| No server | A browser | Open `index.html` directly |

The site is then available at http://localhost:3000.

## Dependencies

- Runtime: none.
- Dev: none installed. `npm run dev` uses `npx serve` on demand.

## To contribute

- Git
- A text editor
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md)

## To deploy

Any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages). Publish the repository root as-is.
