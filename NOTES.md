# Build Notes — portfolio-site

Working notes: what broke, what you tried, why you chose X over Y.
Not for recruiters — for you, six months from now, in an interview.

Keep it rough. Rough is the point.

---

## Log

### 2026-08-29 — scaffold
- **Tried:** starting from the standard `_template/` (uv + pyproject.toml + pytest), per the
  usual scaffolding flow.
- **Broke:** nothing broke, but it was the wrong template — this project has zero Python. It's
  a static HTML/CSS/JS site deployed to GitHub Pages.
- **Fixed by:** discarded the copied template, hand-built a static-site scaffold instead:
  `public/` holds the deployable site (`index.html`, `css/`, `js/`), repo root holds docs +
  tooling config. npm used only for two dev-only CI gates (`html-validate`, `@lhci/cli`) —
  no runtime dependency, no build step, no framework.
- **Learned:** the portfolio's root `GUIDELINES.md` conventions ("uv everywhere") were written with
  the Python-heavy waves in mind; category B (web dev) projects need a different scaffold.
  Worth remembering for B2/B3/B4 too.

### 2026-08-29 — build
- **Tried:** opening `public/index.html` directly via `file://` in the Browser pane to check
  the layout after writing it.
- **Broke:** rendered with zero CSS/JS — plain unstyled serif text. The Browser pane treats a
  local file outside the project folder as a "static snapshot" and doesn't load its linked
  resources.
- **Fixed by:** `npx serve public` and testing against `http://localhost` instead. That's when
  the dark-mode toggle, grid layout, and all styling actually rendered and could be verified
  (not just assumed from reading the CSS).
- **Learned:** first full-content CI run scored Best Practices 0.96, not 1.0. Pulled the actual
  Lighthouse report JSON instead of guessing why — the `errors-in-console` audit (weight 1) was
  failing on a real browser console error: `favicon.ico` 404. Added `public/favicon.svg` (inline
  SVG, no external asset) and re-ran; confirmed via the same report download that all four
  categories hit 1.0. The general lesson: when a Lighthouse score isn't 1.0, find the specific
  failing audit in the report before writing an explanation anywhere — the first guess (some
  best-practices audit not fully applying to a page with no forms) would have been wrong.

### 2026-08-29 — post-ship: fix Chrome dependency, not just document it
- **Tried:** documenting in the README that `npm run lhci` needs a system Chrome/Edge/Chromium
  installed, since `chrome-launcher` only searches the host for one — treated it as an accepted
  limitation and shipped.
- **Broke:** nothing broke exactly, but it's a real gap — a clean clone on a browser-less
  machine (a fresh CI container image, a minimal VM) would fail that step with no clear error.
  Documenting a gap isn't the same as closing it, and the ship gate's own "clean-clone check"
  item is supposed to mean the documented steps actually work, not just that their limits are
  written down.
- **Fixed by:** added `puppeteer` as a pinned devDependency — it downloads its own Chromium
  build during `npm install` — and wrote `scripts/run-lhci.js` to resolve
  `puppeteer.executablePath()` (async in puppeteer v23+, so this couldn't be a plain
  `lighthouserc.json` value) and set `CHROME_PATH` before invoking `lhci autorun`.
  `chrome-launcher` honors `CHROME_PATH` as an override ahead of its own host search.
- **Verified, not assumed:** confirmed the fix actually changed behavior, not just added code —
  the Lighthouse report's own `userAgent` string read `HeadlessChrome/152.0.0.0`, the exact
  version puppeteer downloaded, proving it used the bundled binary rather than falling through
  to whatever system Chrome happens to be on this machine.
- **Learned:** "document the limitation" and "fix the limitation" read similar in a PR but
  aren't the same thing, and the ship gate's clean-clone check is specifically there to catch
  the difference. Worth carrying forward: when a gate item surfaces an implicit dependency,
  the default response should be "can this be removed" before "how do I explain it."

### 2026-10-24 — refresh: six cards → every shipped project (35), grouped by role
- **Why:** the page still listed only the six Wave-1 repos while ~30 more had shipped. Adding
  only the newest few would have left a visible hole, so this was one pass over all of them.
- **Source list:** `CATALOG.md` rows marked shipped, cross-checked against
  `gh repo list` for visibility. #29 websocket-live was published earlier the same day, so it
  is in. #37 and #39 were folded into #22 and #38; #38, #40 and #42 onward are not shipped.
- **Numbers:** every stats line was copied from that repo's README §5 as it stands on its
  public `main` (`git show origin/main:README.md`), not from the local working tree or from
  `PROGRESS.md`. Two catches:
  - `pytemplate`'s old card said "98% coverage"; its README says 100% of branches exercised
    and gives no line-coverage figure. Card now quotes the README.
  - `elt-dbt-dagster`'s README says 32/32 dbt tests on `main`, but its unmerged
    `semantic-layer` branch found the real count was 26 (28 after its fix). The card uses
    numbers both versions state identically (7,310 rows; Chennai 66 → 80 heat days) so it
    stays true whether or not that branch is merged.
- **Grouping:** four sections in the order the resume's role list reads. The fourth
  (analytics & Python development, 16 cards) is the biggest; inside it the analytics cards come
  first, then APIs and web, then the small Python tools.
- **Still hand-written HTML.** INTERVIEW Q3 predicted this gets error-prone near 47 cards. At
  35 the no-build rule still won; the price was checking each card against its README by hand.
- **Local Lighthouse on Windows broke:** `chrome-launcher` 1.2.1 throws `EPERM` deleting its
  temp profile right after the audit finishes (the folder is gone a moment later — a file-lock
  race on this host, not the page). Same with the sandbox off and with Chrome's crash reporter
  disabled. CI was replayed in a Linux `node:22-bookworm` container instead, which is closer
  to the hosted Ubuntu runner anyway.
- **CI replay (hosted Actions unavailable until about 2026-11-02):** fresh `git clone` of the
  commit inside the container, `npm ci` per job, then `ci.yml`'s steps in order. On
  `7481786`: `npm run validate` clean; `npm run lhci` passed every assertion, **100 / 100 /
  100 / 100 on all three runs** (Lighthouse 12.6.1, HeadlessChrome 152, 35 cards). Differences
  from the hosted runner: Debian 12 instead of Ubuntu; the container needed `apt-get update`
  plus `npx puppeteer browsers install chrome --install-deps` for Chrome's system libraries,
  and `--shm-size=2g` (Docker's default 64 MB `/dev/shm` crashes the Chrome tab); reports were
  written to disk (`LHCI_UPLOAD__TARGET=filesystem`) instead of uploaded to temporary public
  storage, so nothing about the unpublished page left the machine.

### 2026-10-25 — llm-eval-harness card (36 cards)

- Added `llm-eval-harness` to AI engineering, after `structured-extract` (the other LLM-evaluation card);
  the section intro now says "routing and judging". Header text and meta description say 36.
- **Stats line checked against the repo's README on public `main` (`07354f1`)**: the 7B judge's kappas, the 278
  Haiku verdicts, "no kappa lower bound reached 0.40" and "every number replays offline" all appear there. The
  test count (412) is in that repo's NOTES, not its README, so it stays off the card. The line leads with the
  pre-registered verdict so it cannot read as "Haiku is a reliable judge".
- **Checks:** `npm run validate` clean; local server render at 1350 px (dark) and 375 px (light): 36 cards, no
  horizontal overflow, card inside the 24 px gutters, no console errors; the AI engineering jump link targets its
  heading (the smooth-scroll animation stalls in the automation pane, so it was checked with instant scroll). All 46
  unique outbound links answer: 44 with 200, LinkedIn 999 (its bot wall), and the #13 Streamlit app redirects
  through its cookie handshake to a "gone to sleep, wake it" page, which a browser shows and curl cannot follow.
- **CI replay in `node:22-bookworm` on a fresh clone of `68b4fd1`**, `ci.yml` steps in order, `npm ci` per job:
  validate clean; Lighthouse CI passed every assertion, 100 / 100 / 100 / 100 on all three runs. Same differences
  from the hosted runner as the 2026-10-24 entry (Debian, `--install-deps`, `--shm-size=2g`, filesystem upload).

### 2026-11-01 — six new cards (42 cards), resume colour system

- **Cards, all public with hosted CI green at the shipped commit, all stats lines checked against that README:**

  | Card | Group, position | Commit | Numbers on the card, where the README states them |
  |---|---|---|---|
  | `mcp-server` (#44) | AI engineering, after `llm-eval-harness` | `92615cc` | §5.1 table: first run 5 bypasses; final runs 0 bypasses, 0 echoes, 111 payloads, both transports |
  | `agent-system` (#43) | AI engineering, after `mcp-server` | `5013ea2` | Result line and §5: 25.0% vs 27.8%, +2.8 points [0.0, +8.3], hypothesis not supported; safety suite 0 writes |
  | `finetune-transformer` (#41) | AI engineering, after `classical-nlp` (same BANKING77 data) | `2ee6e22` | Result line and §5 table: embeddings beat fine-tuning at every k; 0.932 vs 0.918 at full data; rule 3 "null result" |
  | `segmentation` (#45) | AI engineering, after `custom-detector` | `436624c` | §5 tables: test IoU 0.946 vs 0.960, gap −0.014 [−0.039, +0.012], H1 not supported |
  | `video-analytics` (#46) | AI engineering, after `segmentation` | `3abf2c1` | Result line and §5: recall ≤ 0.19 in every configuration, switches ≤ 5% of errors, 3 of 4 claims not supported |
  | `geo-graph` (#40) | Analytics, after `cohort-funnel` | `46566de` | Result line and §5 table: 100.00% vs 97.09% of 1.06 million residents, 2.91 pp [1.28, 4.98], H1 not supported |

  The geo-graph card says nothing about the walking distances being checked against an independent router: its
  README lists that owner spot-check as not done yet. Header, meta description, README and GUIDELINES say 42.
- **Colours now match the resume PDFs** (`D:\Resume`, read from the PDF itself: ink `#201e1d`, accent `#ae1800`).
  Light: white page, warm greys, ink text, red accent; like the resume, the role line is in the accent and a 2 px ink
  rule closes the header. Dark: the same hues on a warm near-black (`#171514`, cards `#221e1c`) with a coral accent
  (`#ff8a70`) that reads as the same red. Contrast, computed per WCAG for every text/background pair: lowest is
  muted text on a tag, 6.39:1 (light) and 7.42:1 (dark); accent on page 7.17:1 and 7.91:1. Skip-link text uses the
  page background so it holds on either accent. Favicon recoloured to the accent.
- **Browser checks** (pane hidden, so viewports were emulated): 1280 px three columns, 375 px one column, no
  horizontal overflow, no console errors, both themes rendered with the computed colours above.
- **CI replay** (`node:22-bookworm`, fresh clone, `npm ci` per job, `ci.yml` in order, same differences as before):
  `0111fbf` validate clean, Lighthouse assertions passed; Accessibility, Best Practices and SEO 100 on all three runs,
  Performance 93 / 100 / 98 with the machine busy (the assertion uses the best run, LHCI's default).
  `dab47e2` (colours) and `4b8d47e` (40 cards): validate clean, 100 / 100 / 100 / 100 on all three runs, the
  `color-contrast` audit passing. **`5e25f6a` (42 cards, the last site change):** validate clean, every assertion
  passed, Accessibility, Best Practices and SEO 100 on all three runs, Performance 96 / 100 / 100, `color-contrast`
  passing. Lighthouse runs in light mode only; dark-mode contrast rests on the computed ratios above.
  This NOTES entry is committed after that replay and changes nothing under `public/`.

### 2026-11-01 — multimodal-search card (43 cards)

- `multimodal-search` (#47) added in AI engineering after `video-analytics`, with the other image cards. The repo
  is public at `652b646` (hosted CI green on `478337f`; `652b646` changes only docs). Header, meta description,
  README and GUIDELINES say 43.
- **Stats line checked against that README at `652b646`:** reading-slice nDCG@10 +0.066 [+0.054, +0.079] against
  the pre-registered +0.10 bar (H1 FAIL) and visual slice −0.008 (H2 PASS) are its headline and verdict table. The
  owner's hand-tag slices are still pending there, so nothing from them is on the card.
- **Checks on `6d80d5d`:** html-validate clean; render at 375 px with no overflow or console errors. CI steps were
  taken from the commit's own `ci.yml` (`validate`: `npm ci`, `npm run validate`; `lighthouse`: `npm ci`,
  `npm run lhci`). The **validate job passed** on a fresh Windows clone (`npm ci` with Chrome's download skipped,
  which that job never uses). **The lighthouse job was not replayed:** Docker Desktop was stopped (another
  project's timed benchmark depends on it) and Lighthouse on Windows still hits the `EPERM` profile-cleanup crash.
  The last Lighthouse replay is `5e25f6a`, one card earlier, which passed every assertion.

### 2026-12-23 — doc-intelligence card (44 cards)

- `doc-intelligence` (#48) added in AI engineering after `production-rag`, whose corpus it reuses. The repo is public at
  `3e16702` (hosted CI green). Header, meta description, README and GUIDELINES say 44.
- **Stats line checked against that README's section 5:** 8,832 audited queries with 0 forbidden chunks, and recall@5
  0.739 to 0.463 at medium damage. The card says the users, rules and scan damage are synthetic or simulated.
- **Checks:** html-validate clean; at 375 px no sideways scroll and no console errors. Lighthouse was not run locally;
  hosted CI runs it on push.

### 2026-12-23 — redesign: colour tiles, a real map, plain wording

- **Why:** 44 identical cards had no pictures and no starting point, and the page was about 21 phone screens long.
  Three looks were drawn first (city map, findings, colour tiles); colour tiles was picked, with the map beside the headline.
- **Map:** drawn from geo-graph's committed OpenStreetMap network. Shortest path at 5 km/h from every street to the nearest
  mapped hospital, clinic or doctor, coloured 0 to 20 minutes and capped there. It is a picture for this page, not a
  geo-graph result; its README's numbers come from its own method.
- **Wording:** all 44 descriptions rewritten in plain language and checked twice: every number against the repo's README, then the
  meaning by a separate reader. That second pass changed 23 lines, mostly missing qualifiers. Examples from the old
  cards: the 28.2x lakehouse saving holds only when data arrives out of order (2.5x in order); production-rag's 0.602 to 0.662
  is against the basic hybrid, and tuned fusion alone reaches 0.658; async-jobs' 10.0 s is an estimate.
- **Demo answer:** a real reply from the live production-rag demo, cropped to its text. It took 194 s on the free
  model (125 s in an earlier try), so the tile says answers can take minutes.
- **Broke:** the first build dropped the PyPI and model-weights links, and its focus ring was invisible on the main button.
  Both came up in review and are fixed.
- **Checks:** no sideways scroll at 320, 375, 768, 1024, 1280 and 1440 px; lowest text contrast 5.34:1 in both themes; keyboard,
  filter, theme and no-script behaviour tested in Chrome. No real phone was used, and Safari and Firefox were not tested.
- **CI replay** (`node:22-bookworm`, fresh clone of `94836e0`, reports written to disk): validate clean, Lighthouse 100 / 100 /
  100 / 100 on all three runs. On this Windows PC a freshly started headless Chrome scored about 70 for performance
  (long unattributed tasks, smaller without rounded corners), so the Linux figure is the one to compare with CI.

### 2026-12-23 — second round: turning tiles, previews, stronger buttons

- **Buttons and links:** the pale buttons disappeared on white. The LinkedIn button is now blue, the theme button uses the text colour,
  "More results" has an outline, and header links are underlined all the time.
- **Tiles turn over** to show more findings. The side facing away is `inert`, so it can't be reached by keyboard or read aloud.
- **Preview pictures** open on hover, and from a Preview button for touch and keyboard. They load only when opened.
- **Glass cards** use layered gradients, not `backdrop-filter`: 44 live blurs would make scrolling slow.
- **Broke:** `display: flex` on the cards overrode `hidden`, so phones showed all 44 instead of four a group. Fixed.
- **Checks:** container replay of CI gave 97 to 100 for performance, 100 accessibility, 96 best practices, 100 SEO. The four points were a
  placeholder image with the wrong shape, since fixed (100 locally). Lowest text contrast 4.52:1. Chrome only; no real phone, Safari or Firefox.
- **The list's heading and area buttons moved up**, right under the introduction, because a visitor had to scroll past seven tiles to find
  them. Choosing an area hides the picked tiles, so its projects appear directly under the buttons. In the page order the buttons come before
  the map, which puts them above it on phones; wide screens place the map beside the introduction.

---

## Rejected approaches

| Approach | Why rejected |
|---|---|
| Reuse `_template/` as-is | Zero Python code in this project; pyproject.toml/pytest would be dead weight. |
| pa11y-ci for accessibility, separate from Lighthouse | Lighthouse's own Accessibility category (Chrome's axe-core rules) already gives a CI-gated a11y score; a second tool would duplicate it without adding coverage. |
| Deploy from repo root | Would publish README.md/NOTES.md/package.json alongside the site. Moved deployable assets into `public/` so only the site ships. |

## Open questions

- [ ] Resume/CV PDF link in the footer — deferred, user will add later.
- [x] `INTERVIEW.md` / `RESUME_BULLET.md` answered before shipping (2026-08-29, `55e53de`).
