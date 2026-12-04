# AGENTS.md — Portfolio Engineering & Design Contract

This repository is the personal portfolio of **Abdelhamid Adel**, a data engineer.
It is a static, zero-build site deployed from the repository root to GitHub Pages at
`https://abdelhamidadel.github.io/`.

## Commands

```bash
npm install          # dev tooling only; no runtime dependencies
npm run check        # TypeScript (checkJs) + ESLint
npx serve .          # local preview, or: python -m http.server 8080
```

Do not add a bundler, framework, or runtime dependency unless the user explicitly asks.
The root `index.html` must remain directly deployable to GitHub Pages.

## Non-negotiables

1. **Static-first.** No React/Next/Vite build step. HTML, CSS, and vanilla ES2022.
2. **Semantic HTML5.** One `<h1>` per page. Sections use labelled landmarks. Buttons are
   `<button>`, navigation is `<a>`, and nothing clickable is a bare `<div>`.
3. **Accessibility is part of done.** Keyboard paths, visible focus, labels, alt text,
   reduced-motion support, and AA contrast are required.
4. **No invented content.** Metrics, employers, credentials, and links must come from the
   existing site or a source the user supplied. Do not fabricate case studies or clients.
5. **Performance budget.** No render-blocking third-party JS. Fonts are preconnected and
   use `display=swap`. Below-the-fold images are lazy-loaded with intrinsic dimensions.
6. **No console errors.** Test the page at mobile and desktop widths before shipping.

## Design System

### Palette

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0F1115` | Page background (deep slate) |
| `--bg-2` | `#12151B` | Raised surfaces |
| `--surface` | `rgba(255,255,255,0.035)` | Glass card fill |
| `--border` | `rgba(255,255,255,0.08)` | Default 1px border |
| `--border-strong` | `rgba(255,255,255,0.16)` | Hover / emphasis border |
| `--text` | `#F4F1EA` | Primary text (warm off-white) |
| `--text-muted` | `#A9ABB3` | Body copy |
| `--text-dim` | `#8A8D96` | Labels, metadata (AA on all surfaces) |
| `--gold` | `#E3B768` | Primary accent |
| `--sage` | `#A3B8A2` | Secondary accent, success |

Rules:
- Keep the page dark. A single warm, light portrait panel is allowed as an intentional
  contrast element; do not introduce large light sections.
- Accents are restrained: gold for primary emphasis and one accent word per heading.
- No rainbow gradients, neon glows, or decorative blobs. One soft radial ambient wash and
  a faint technical grid are enough.
- Borders are always `1px solid var(--border)`. Cards are glassmorphic but subtle:
  translucent fill, `backdrop-filter: blur(...)`, and a low-opacity inner highlight.

### Typography

- Display: **Sora** (400–700), tight tracking (`-0.03em` to `-0.05em`), line-height ≤ 1.05.
- Body: **Inter** (400–600), 16–18px, line-height 1.65–1.75.
- Labels/metrics: system monospace, uppercase, `0.1em`+ tracking.
- Never use more than two web font families. No Bebas Neue, no generic serif display.
- Use `text-wrap: balance` for headings and `text-wrap: pretty` for prose.

### Spacing & shape

- Container: `max-width: 1200px`, gutters `clamp(1.25rem, 4vw, 2.5rem)`.
- Section rhythm: `clamp(5rem, 10vw, 8rem)` vertical padding.
- Radius scale: 10px controls, 18px cards, 26px feature panels, 999px pills.
- Use a 4/8px spacing rhythm. Do not mix arbitrary gaps.

### Layout

- Use CSS Grid for page-level composition and Bento layouts; Flexbox for inline groups.
- Project showcase must be asymmetric Bento: a large feature card plus offset supporting
  cards, collapsing to 2 columns and then 1 column.
- Never position major content absolutely on small screens. Absolute positioning is for
  decorative chips and annotations only, and must not cause horizontal overflow.
- Test at 360px, 768px, 1024px, and 1440px.

### Motion

- Animate only `transform` and `opacity`. Do not animate width, height, top, left, or
  `max-height` for interaction feedback.
- Micro-interactions: 2–4px lift, 150–300ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Respect `prefers-reduced-motion: reduce`: remove entrance animations, counters, and
  parallax; keep the page fully usable.
- No autoplaying carousels, marquees, or scroll hijacking.

## Domain Positioning

Every featured project is a **production system**, not a tutorial. Each card must include:
- the business/engineering problem in one sentence;
- an architecture or pipeline sequence (CDC, lakehouse, warehouse, orchestration);
- at least one measured outcome (throughput, latency, runtime, integrity, cost);
- the stack, in scannable tags;
- a real next action (article, repo, live demo, or a mailto for architecture notes).

Technical writing cards link to real published articles only. If a link is unavailable,
label it as a note instead of inventing a URL.

## Engineering Rules

- Keep CSS split by responsibility: `css/base.css`, `css/components.css`,
  `css/sections.css`, `css/responsive.css`. Tokens live only in `base.css`.
- Reuse primitives: `.container`, `.section`, `.eyebrow`, `.glass`, `.btn`, `.pill`,
  `.tag`, `.metric`, `.card-link`.
- JavaScript lives in `js/main.js`, wrapped in an IIFE, with `// @ts-check` and JSDoc.
  No global functions, no inline `onclick`.
- External links use `target="_blank" rel="noopener noreferrer"`.
- Forms keep a working `action`/`method` fallback and enhance with `fetch` only when
  JavaScript is available.
- Update `README.md` when the structure or commands change.

## Definition of Done

- [ ] `npm run check` passes with zero errors.
- [ ] No console errors or failed network requests.
- [ ] Keyboard-only navigation works, including the mobile menu and pipeline stages.
- [ ] Lighthouse accessibility and SEO are 95+ on desktop.
- [ ] Mobile layout has no horizontal scroll at 360px.
- [ ] All images have dimensions and appropriate loading strategy.
- [ ] Every credential and metric shown is verifiable from the existing content.
- [ ] `prefers-reduced-motion` disables entrance and counter animations.
