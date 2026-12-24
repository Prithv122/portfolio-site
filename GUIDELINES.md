# portfolio-site — B1

**Tier:** 1 ⭐ · **Category:** B — Web dev HTML/CSS · **Wave:** 1

Root rules in `../GUIDELINES.md` apply, **except** the `uv`/Python conventions — this project has
zero Python. It's a static site: `public/` is the deployable HTML/CSS/JS, repo root holds docs
and npm-based CI tooling only (no runtime dependency, no build step).

## What this is

The portfolio hub — semantic HTML, CSS Grid/Flexbox, dark mode, a11y, Lighthouse 95+, deployed
to GitHub Pages. Seven tiles show selected results; a filterable list links every shipped repo, grouped into the four
target roles, AI first (AI engineering, data science & ML, data engineering, analytics & Python development).

## Stack

Vanilla HTML5 / CSS3 / JS — no framework, no bundler. npm used only for two dev-only CI gates:
`html-validate` and `@lhci/cli` (Lighthouse CI), both version-pinned in `package.json`.

## Acceptance criteria

- [x] Semantic HTML (proper landmarks, heading hierarchy)
- [x] CSS Grid/Flexbox layout, no framework
- [x] Dark mode (respects `prefers-color-scheme`, toggle overrides it)
- [x] Lighthouse Performance/Accessibility/Best Practices/SEO all ≥ 95, CI-gated — currently 100/100/100/100
- [x] Links every shipped repo with real descriptions — 44 projects in four role groups as of 2026-12-23
- [x] Deployed and live on GitHub Pages — https://prithv122.github.io/portfolio-site/
- [x] Ship gate passes — INTERVIEW.md and RESUME_BULLET.md answered (2026-08-29, `55e53de`)

## Project-specific notes

- `public/` is the GitHub Pages deploy root (`.github/workflows/deploy.yml`) — anything meant
  to be publicly served goes there, not at repo root.
- `npm install` before `npm run validate` / `npm run lhci` locally.
- No `.env` — nothing here reads environment variables.
- **Card numbers come from the linked repo's README §5 (Results), on its public `main`.** No
  number goes on a card that the README does not state. When a project ships, add its card to
  the matching role group in the same pass, and re-check any card whose README changed.
- **Keep the README's qualifiers** (synthetic, simulated, one dataset, null result, hypothesis not supported).
- **Preview pictures** are `public/img/previews/<repo>.webp` (720 x 450, under 45 KB); captions and alt text are in `js/previews.js`.
  A new project needs both. A project without a picture simply has no Preview button.
- **The count 44 appears in** the title tags, the intro, the main button, the list heading and the filter
  buttons, which also carry each group's own count.
- **Colours, text sizes, gaps and radius are named once** at the top of `css/style.css`. Use the names. Each strong
  colour means one group: blue data science, plum AI, green data engineering, yellow analytics.
