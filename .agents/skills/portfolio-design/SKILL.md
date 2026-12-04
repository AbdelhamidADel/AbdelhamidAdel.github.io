---
name: Portfolio Design System
description: Apply the dark editorial design system, Bento layout, component recipes, content voice, and QA checklist for Abdelhamid Adel's data engineering portfolio.
---

# Portfolio Design System

Use this skill whenever you edit `index.html`, `css/*`, `js/main.js`, or portfolio copy.
The goal is a high-contrast, minimalist dark portfolio that reads like an engineering
case-study site, not a generic template.

## Visual Direction

- Deep slate canvas (`#0F1115`) with warm off-white type and muted gold accents.
- Subtle glass surfaces: translucent fill, 1px hairline border, faint inner highlight.
- Editorial scale: oversized display headings, short paragraphs, generous negative space.
- Technical details: monospace labels, pipeline stage chips, metric blocks, coordinate
  captions, and a faint grid. These should feel like instrumentation, not decoration.
- One warm, light portrait panel is the only intentional light surface. It should look
  like a printed photo card pinned to the dark UI.

## Tokens

```css
--bg: #0F1115;
--bg-2: #12151B;
--surface: rgba(255,255,255,0.035);
--surface-2: rgba(255,255,255,0.06);
--border: rgba(255,255,255,0.08);
--border-strong: rgba(255,255,255,0.16);
--text: #F4F1EA;
--text-muted: #A9ABB3;
--text-dim: #8A8D96;
--gold: #E3B768;
--gold-strong: #F0C87E;
--gold-soft: rgba(227,183,104,0.12);
--sage: #A3B8A2;
--sage-soft: rgba(163,184,162,0.12);
--radius-sm: 10px;
--radius: 18px;
--radius-lg: 26px;
--container: 1200px;
--section-y: clamp(5rem, 10vw, 8rem);
--ease: cubic-bezier(0.22, 1, 0.36, 1);
```

## Component Recipes

### Glass card

```css
background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
border: 1px solid var(--border);
border-radius: var(--radius);
backdrop-filter: blur(14px);
box-shadow: 0 20px 50px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.04);
```

Hover lift: `transform: translateY(-3px)` only. Do not animate box-shadow or border-color.
Use a pseudo-element opacity change for the border glow if needed.

### Eyebrow

Monospace, uppercase, 0.68–0.75rem, letter-spacing 0.14em, gold. Prefix with a section
number such as `01 — PROFILE` on major sections.

### Buttons

- Primary: gold fill, `#0F1115` text, pill radius, 48px min height.
- Ghost: transparent fill, strong border, off-white text.
- Hover: translateY(-2px); focus-visible: 2px gold outline with 3px offset.

### Project Bento card

Required blocks:
1. `CASE STUDY 0N` label and a status pill.
2. Outcome-led headline (one line if possible).
3. One-sentence problem statement.
4. Metric strip with 3 measured values.
5. Interactive pipeline: stage buttons + a detail line with `aria-live="polite"`.
6. Stack tags and a real next action.

The large card spans 7/12 columns and 2 rows on desktop; supporting cards span 5/12.
The lab/article card spans 12/12 and uses a quieter treatment.

### Pipeline interaction

- Stage buttons are `<button type="button">` with `aria-pressed`.
- Clicking updates one detail paragraph; do not navigate or expand the whole card.
- Default active stage is the first. Detail text must explain what happens at that stage.
- Keyboard: Enter/Space works natively; arrow-key roving is optional.

### Article card

Whole card is an `<a>`. Meta row (date + Medium), headline, one-line summary, tags, and an
arrow that fades/slides in on hover. No nested links.

### Credential tile

Year in the top-right, logo in a small framed square, credential name, issuer. Feature the
AWS certification in a wider panel. Keep the 2026 renewed label for OCI Foundations.

## Copy Voice

- Direct, technical, outcome-first. Short sentences.
- Prefer concrete nouns and numbers: "1.7 PB/day", "148 tables", "57% faster".
- Avoid "passionate", "journey", "cutting-edge", "unleash", "revolutionize".
- Headlines can be opinionated; body copy should be calm and factual.
- Each project card answers: what was broken, what was built, what changed.

## Content Inventory

- Role: Data Engineer at IT-RANKS Technology, Cairo, Jan 2022–present.
- Metrics: 3+ years, 1.7 PB/day, 57% performance gain, 130+ queries optimized,
  78 MongoDB collections, 148 tables, zero integrity violations.
- Certifications: AWS Certified Data Engineer (2026), Microsoft Fabric Data Engineer
  (2026), Oracle AI Data Platform Professional (2026), OCI Foundations Associate
  (2026, renewed), OCI Management Foundations (2023), plus AWS/Astronomer/Incorta courses.
- Writing: four published Medium articles on Neo4j, GraphRAG, graph data science, and
  graph databases. Use the real URLs from the site or the Medium RSS feed.

## QA Checklist

- [ ] No horizontal scroll at 360px.
- [ ] Mobile menu opens/closes, traps no focus, and closes on Escape and link click.
- [ ] Pipeline stages update the detail line and expose `aria-pressed`.
- [ ] Reduced motion removes reveals and counters.
- [ ] Gold text on dark and muted text on dark pass AA contrast.
- [ ] All external links use `rel="noopener noreferrer"`.
- [ ] Images have width/height, alt text, and lazy loading below the fold.
- [ ] `npm run check` passes.
- [ ] Lighthouse accessibility/SEO ≥ 95.
