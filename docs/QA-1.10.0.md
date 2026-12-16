# 1.10.0 QA — performance pass + restored 01 parallax (2026-12-17)

Screens: `_ef_shots/theme_v110_01_restored.webp` (idle light), `theme_v110_glow_01.webp` (pointer lit).

## Profiling / change evidence

- The page at QA time had **22,271 DOM nodes**. The 1.9 code wrote `--ef-gx/--ef-gy` on `document.documentElement`
  on every raw pointermove and `--ef-scroll` on the root on every scroll. Those public variables are inherited by
  the whole tree, so Chrome had to re-evaluate the full 22k-node style tree for every event. Pointers also hit
  `.ef-glow`'s full-screen radial-gradient repaint per event.
- 1.10 removes both: custom props now live on the header (small subtree) and HUD (8 children). The spotlight is a
  pre-sized 760×760 `.ef-light` layer whose `transform` is driven by `--ef-mx/--ef-my` (compositor work only).
  `.ef-glow` no longer carries the spotlight background and no longer gets `opacity:0` in light.
- Pointer & scroll handlers are coalesced with `requestAnimationFrame` (one write per frame max). The tab-number
  MutationObserver now also schedules one rAF instead of calling `updateEfTabNo` per mutation; its expensive
  full-document hero query was removed from that hot path and runs only at initial paint / when `flowWatch`
  sees a new `.WOwLGG_titleGroup`.
- `scheduleRestyle` no longer removes and re-appends the style element three times per paint (which happened
  five times during boot via the reensure timers); it only re-ensures a missing/disconnected style.
- Scope tick is 240ms (was 180ms), caches its label element, and only writes `points` / `data-ef-live` on change.
- **Frame sample** (DevTools attached, 90 frames with a synthetic pointermove each frame): avg **7.2 ms**,
  max 42.4 ms. This is environment-dependent, not a benchmark against 1.9 (no before sample was retained).

## Functional verification

- `window.__DSH_ENDFIELD_APPLIED__ === '1.10.0'`; after reload `hudptr=null | rootptr=null`, `.ef-light` exists.
- Idle: computed `.ef-glow` opacity = **1**, `::before` transform = **none** → 01 is visible in light at rest.
  Screenshot `theme_v110_01_restored.webp` shows the large 01 top-left.
- After synthetic pointermove to (800,500): `hudptr=live`, `--ef-nx=-0.063`, `--ef-ny=-0.062`,
  `::before` transform `matrix(1,0,0,1,-0.756,-0.558)` (= 12×nx, 9×ny); `.ef-light` transform matrix(1,0,0,1,420,120)
  (= 800−380, 500−380) and opacity 1; header `--ef-gx=800px`; `.ef-light` no longer full-screen gradient.
- After 2.2s idle: `hudptr=null`, 01 transform `none`, 01 opacity **1**, light opacity **0** — parallax eased
  back to center and the numeral stays visible. (This also fixed the 1.5–1.9 bug where light idle hid 01.)
- Rest of theme unchanged: theme stays light after reload; new `theme_word_slit` CSS and other layers untouched.
