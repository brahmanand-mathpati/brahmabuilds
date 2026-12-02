<div align="center">

# 🛠️ BrahmaBuilds

**Portfolio & case-study site of an AI and data studio: dashboards, prediction models and AI agents, built from messy data all the way to production.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![No build step](https://img.shields.io/badge/build-none-blue)

[Portfolio](https://brahmanand.mathpati.dev) · [LinkedIn](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334) · [GitHub](https://github.com/brahmanand-mathpati)

</div>

---

## 📖 Overview

**BrahmaBuilds** is the personal brand of **Brahmanand Mathpati**, a final-year B.Tech CSE (AI) student who builds AI and data products. This repo holds the studio's website: a home page that shows the services, selected work, approach and contact details, plus detailed case studies for individual projects.

The whole site is **plain HTML, CSS and vanilla JavaScript**. It has no framework, no build step, no backend and no runtime dependencies, so it loads fast and is easy to read and host.

## ✨ Features

- 🌗 **Light / dark theme**: the choice is saved in `localStorage` (`bb-theme`) and carries across pages.
- 🕸️ **Animated hero**: a canvas particle network that reacts to the cursor.
- ⏳ **Boot loader**: a short intro animation with a live percentage counter.
- 📜 **Scroll reveals**: pure CSS (`animation-timeline: view()`), no JavaScript needed.
- 🖱️ **Small touches**: animated stat counters, a pausable marquee and a custom cursor.
- ✉️ **No-backend contact form**: opens a pre-filled Gmail compose window instead of posting to a server.
- ♿ **Accessible by default**: semantic elements, `aria-label`s on icon-only controls, contrast-checked text, and full `prefers-reduced-motion` support.

## 🧰 Tech Stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, `color-mix()`, scroll-driven animations) |
| Behaviour | Vanilla JavaScript (ES6+) |
| Dev server | [`serve`](https://www.npmjs.com/package/serve), run through `npx` |
| Hosting | Any static host |

## 📄 Pages

| Page | What it is |
| --- | --- |
| `index.html` | Home: hero, services, selected work, approach, about, contact |
| `work-quickbite.html` | Case study: **QuickBite Analytics Platform** |

> The other projects on the home page (ShopAssist, TeleConnect Churn, EduPro Learner Analytics, Care Load Analytics) are marked **Coming soon** until their case studies are written.

## 🗂️ Project Structure

```text
brahmabuilds/
├── index.html              # Home page
├── work-quickbite.html     # QuickBite case study
├── css/
│   ├── home.css            # Home page styles
│   └── work.css            # Case-study styles
├── js/
│   ├── home.js             # Theme, loader, counters, particles, cursor, contact form
│   └── work.js             # Theme toggle for case-study pages
├── assets/
│   └── portrait.jpg        # Profile photo
├── package.json            # `npm run dev` script
├── REQUIREMENTS.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## 🚀 Getting Started

You only need a static file server. There is nothing to install or build.

```bash
# 1. Clone the repo
git clone https://github.com/brahmanand-mathpati/brahmabuilds.git
cd brahmabuilds

# 2. Start a local server (Node.js required)
npm run dev
```

Then open **http://localhost:3000**.

Prefer something else? Any of these also work:

```bash
python -m http.server 3000   # Python
# or just double-click index.html
```

## 🌍 Deployment

Deploy the files as they are to GitHub Pages, Netlify, Vercel or Cloudflare Pages. No environment variables and no build command are needed. Set the publish directory to the repo root.

## 🌐 Browser Support

The site works in current Chrome, Edge, Firefox and Safari. Newer features such as scroll-driven animations and `color-mix()` fall back gracefully where they are not supported. With `prefers-reduced-motion: reduce`, the loader and hero animation are turned off.

## 🤝 Contributing

This is a personal portfolio, but suggestions and bug reports are welcome. Please open an issue first and follow the [Code of Conduct](CODE_OF_CONDUCT.md). See [REQUIREMENTS.md](REQUIREMENTS.md) for the project requirements.

## 📜 License

Released under the [MIT License](LICENSE). © 2026 Brahmanand Mathpati.

## 👤 Author

**Brahmanand Mathpati**, Hyderabad, India

- 🌐 Portfolio: [brahmanand.mathpati.dev](https://brahmanand.mathpati.dev)
- 💼 LinkedIn: [brahmanand-mathpati](https://www.linkedin.com/in/brahmanand-mathpati-b7a0a6334)
- 🐙 GitHub: [brahmanand-mathpati](https://github.com/brahmanand-mathpati)
