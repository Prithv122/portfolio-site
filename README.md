# portfolio-site

> The hub linking every shipped project — semantic HTML, CSS Grid/Flexbox, dark mode, accessible by default.

[![CI](https://github.com/Prithv122/portfolio-site/actions/workflows/ci.yml/badge.svg)](https://github.com/Prithv122/portfolio-site/actions/workflows/ci.yml)

**Live demo:** https://prithv122.github.io/portfolio-site/
**Stack:** vanilla HTML5, CSS3 (Grid/Flexbox, custom properties), vanilla JS, Onest (self-hosted, OFL) — no framework, no build step

---

## 1. The problem

A resume links to dozens of separate GitHub repos with no single page tying them together. Anyone
screening the portfolio — a recruiter, a hiring manager, an interviewer — needs one URL that
explains what the projects are, in plain language, before they'll click into any of them.

## 2. The data

Not data-driven — the "content" is the project catalog itself (name, one-line pitch, tech stack,
links) for each shipped repo, hand-written and updated as new projects ship. As of 2026-12-25 that
is 45 projects in four groups, one per target role, with seven of them shown first as tiles. Every number
comes from the linked repo's own README, never from memory or a progress log, and keeps that README's
qualifiers (synthetic data, simulated, null result).

The preview pictures are the projects' own apps, committed figures and command output, or charts drawn from their README numbers. The
doc-scanner-ocr one uses a cropped photo from SmartDoc 2015 (CC BY 4.0).

The map tile is drawn from [geo-graph](https://github.com/Prithv122/geo-graph)'s committed street network:
walking minutes at 5 km/h from each street to the nearest mapped hospital, clinic or doctor. Map data ©
OpenStreetMap contributors, ODbL.

## 3. Architecture

```mermaid
flowchart LR
    A[index.html] --> B[CSS Grid tiles]
    A --> C["site.js — dark mode, filter,<br/>turning tiles, preview pictures"]
    B --> D[GitHub Actions: html-validate]
    B --> E[GitHub Actions: Lighthouse CI]
    D --> F[GitHub Pages]
    E --> F
```

## 4. Key decisions & tradeoffs

| Decision | Chose | Over | Why |
|---|---|---|---|
| Scaffold | Hand-built static-site structure (`public/` deploy root + npm dev-only tooling) | The portfolio's default `_template/` (uv + pyproject.toml + pytest) | This project has zero Python; forcing a Python scaffold onto an HTML/CSS/JS site would be dead weight for the sake of consistency. |
| "Tests" | HTML validation (`html-validate`) + Lighthouse CI gated at ≥95 on all four categories | A JS test framework (Jest/Vitest) with DOM assertions | There's little application logic to unit-test — a dark-mode toggle, a project filter, tiles that turn over and preview pictures. Validity and measured Lighthouse scores are the correctness properties that actually matter for a static site, and they're CI-enforced, not just eyeballed. |
| Page order | Seven project tiles first, then a filterable list of all 45, AI projects before data ones | 44 equal cards (the first design) | Equal cards gave a visitor no place to start. The tiles show the strongest results; the list still holds everything. |
| More results | Each tile turns over to show what I found; each project has a preview picture | Longer tiles, or a page per project | The first view stays short, and the detail is one click away. Both work by keyboard and touch, and the page is complete without script. |
| Colour | Grey page; four strong colours, one per project group | Colour as decoration | A colour then tells you which group a tile belongs to. |
| Theming | CSS custom properties, with a short inline script in `<head>` that applies a saved choice before the first paint | Applying the saved choice from the deferred script | No flash of the wrong theme. Without JavaScript the media query still follows the system setting. |
| Filter | Buttons stay hidden until the script runs | Always showing them | Without JavaScript every project is listed and no dead control is shown. |
| Deploy root | `public/` subdirectory, not repo root | Deploying the whole repo root via `actions/upload-pages-artifact` | Keeps `README.md`, `NOTES.md`, `package.json`, etc. out of the public site — only what's meant to be served is served. |
| Card copy | Hand-written one-line pitches + real measured numbers pulled from each repo's own README/PROGRESS notes (test counts, coverage, measured speedups) | Auto-generating cards from the GitHub API (repo description, stars) | The GitHub API has no place to put "25–28× faster than naive hashing, measured" — the numbers that actually make a project's README convincing are exactly what a generic API-driven card would drop. |
| Lighthouse browser | `puppeteer`'s pinned, auto-downloaded Chromium, pointed to via `CHROME_PATH` (`scripts/run-lhci.js`) | Relying on `chrome-launcher`'s default host-search for an installed Chrome/Edge/Chromium | The default only works if the machine happens to have a browser installed — true in CI (GitHub's runners ship one) but not guaranteed on a clean local clone. Costs ~300MB in `node_modules`/cache for the guarantee that `npm install && npm run lhci` works identically everywhere, no implicit host dependency. |

## 5. Results

| Metric | Value | Baseline | Notes |
|---|---|---|---|
| Lighthouse Performance | 100 | 95 target | measured in CI via `npm run lhci` against the built `public/` directory |
| Lighthouse Accessibility | 100 | 95 target | measured in CI via `npm run lhci` |
| Lighthouse Best Practices | 100 | 95 target | measured in CI via `npm run lhci`; caught and fixed a missing-favicon 404 that had been costing points |
| Lighthouse SEO | 100 | 95 target | measured in CI via `npm run lhci` |

_All four scores are asserted in CI (`lighthouserc.json`, ≥0.95 on each), not just measured
once locally — a regression fails the build. See the `CI` workflow run on the latest commit
for the actual numbers._ Re-measured on 2026-10-24 after the page grew from 6 to 35 cards,
and again on 2026-10-25 at 36 cards: still 100 on all four categories in all three runs.
After the December 2026 redesign (44 projects, map and screenshot images), a replay of the CI steps in a Linux
container gave 100 on all four again, in all three runs.

## 6. How to run

```bash
git clone https://github.com/Prithv122/portfolio-site.git
cd portfolio-site
npm install
npm run validate   # HTML validation
npm run lhci        # Lighthouse CI (performance/a11y/best-practices/seo gate)
```

`npm install` downloads a pinned Chromium build via `puppeteer` (a few hundred MB) — no
system-installed Chrome/Edge required. `npm run lhci` runs through `scripts/run-lhci.js`,
which points Lighthouse's browser launcher at that bundled Chromium (`CHROME_PATH`) instead of
searching the host for one, so the exact same browser build runs locally, in CI, and on any
clean clone.

No build step — open `public/index.html` directly in a browser, or serve it with any static
file server (e.g. `npx serve public`).

## 7. What I'd change at 100× scale

A single hand-written `index.html` doesn't scale past a personal portfolio — at real scale
(e.g. a directory of hundreds of projects) this would move to a static-site generator with
templated project cards driven by a data file (JSON/YAML), so adding a project is a data edit,
not an HTML edit.

---

## References

None — standard semantic HTML/CSS/JS patterns, no reference implementation consulted.
