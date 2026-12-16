# 1.8.0 QA — Cold Forge Night + 字里开窗 (2026-12-17)

Screens: `_ef_shots/theme_v180_light_hero.webp`, `theme_v180_dark_hero.webp`,
`theme_v180_word_slit.webp`, `theme_v180_dark_conversation.webp`.

## Passed

- Reload: console logs `[endfield-theme] v1.8.0 on`; `window.__DSH_ENDFIELD_APPLIED__ === '1.8.0'`;
  `document.fonts.check('16px "Harness Grotesk"')` stayed true. No new uncaught error from the theme.
- Opened a new session (`新建会话`), the live hero title is `探索未至之境`.
  `span[data-ef-title]` == `探索未至之境`, `getComputedStyle(span,'::after').content` == `"探索未至之境"`,
  `html[data-ef-slit="1"]`, and `getComputedStyle(span,'::after').animationName` == `ef-word-slit`.
  After the animation ends opacity is 0 (no permanent decoration).
- Paused the Web Animation at `currentTime = 800ms` (delay .5s + ~300ms in) to capture
  `theme_v180_word_slit.webp`: the bright `#F26B1D` band crosses the middle of the Chinese headline;
  glyphs inside the band are `#0A151A` (on-accent 6.08:1). `prefers-reduced-motion` hides the effect.
- Dark: set `data-ds-theme-source=dark` in DevTools. Base = `#0C171D`; header/sidebar joined the dark
  palette; accent = `#FF7A2D`; screenshot `theme_v180_dark_hero.webp`.
- Dark conversation reading view (`主题` session) screenshot `theme_v180_dark_conversation.webp`.
  Background cool graphite, body text `#E7F0F3`, links/controls orange; no visible orphaned yellow.
  Contrast (CSS tokens): primary 15.71:1; secondary 9.02; tertiary 6.08; border-l2 3.65;
  accent 6.98; ink-on-accent 7.11; hover 8.68. Details in PALETTE/CONTRAST.
- Dark pass found and fixed:
  1. composer `+` button: app-fixed `rgb(245,246,247)` background stayed light while its icon changed
     to `#E7F0F3` (white circle, invisible plus). Dark-only override now sets `background` to layer-2
     (`#1A323C`) and the plus reads clearly in the final screenshot.
  2. task bar `.DXuOLW_root`: app-fixed `rgba(252,253,254,.7)` background in dark → picked dark layer-1
     `#13252D`; title text now readable (crop `crop180_dark_todo_after.png`).
  3. `新版本` badge `.VUhOWa_indicator` inherited app-blue → accent-hover on 11% orange tint.
- Light 1.8 pass matches 1.7 Cold Forge palette; the new effects and existing click/pointer behavior
  are unchanged for the conversation view.

## Known notes

- The dark preview was set via the live `data-ds-theme-source` attribute for QA. Reload returns to the
  saved preference unless the theme switch in the UI is used.
- Pre-existing console warning `settings row failed … slots without inject` is still present from
  earlier layers; unrelated to this pass. The custom theme continues to load after it.
- landing.love motion clips are CDN-gated (403); the effect was built from the site's written
  animation breakdown + its live DOM structure, not from copied video.
