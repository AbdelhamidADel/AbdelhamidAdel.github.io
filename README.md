# Abdelhamid Adel — Data Engineer Portfolio

A static, zero-build portfolio for Abdelhamid Adel, a data engineer working on
production lakehouses, CDC pipelines, dimensional modeling, and governed analytics.

Live site: <https://abdelhamidadel.github.io/>

## Quick start

No build step is required. Serve the repository root:

```bash
npx serve .
# or
python -m http.server 8080
```

Open <http://localhost:3000> (or `:8080`).

## Development checks

Tooling is optional and only used for validation. It is not shipped to the browser.

```bash
npm install
npm run check   # TypeScript checkJs + ESLint
```

## Structure

```
index.html            Page markup, metadata, and JSON-LD
css/base.css          Tokens, reset, typography, layout primitives
css/components.css    Navigation, cards, pipeline, credentials, form, footer
css/sections.css      Hero, about, stack, work, writing, contact
css/responsive.css    Tablet and phone breakpoints
js/main.js            Navigation, reveals, pipeline stages, form enhancement
assets/               Portrait, icons, and credential logos
AGENTS.md             Engineering and design contract
.agents/skills/       Reusable portfolio design skill
robots.txt            Crawler policy
sitemap.xml           Single-page sitemap
```

## Deployment

GitHub Pages serves the `main` branch root directly. Pushing to `main` publishes the
site. There is no framework, bundler, or runtime dependency.

## Content policy

Metrics, employers, and credentials come from the existing resume content. Technical
writing links point to published Medium articles. Do not add invented projects,
clients, or outcomes.
