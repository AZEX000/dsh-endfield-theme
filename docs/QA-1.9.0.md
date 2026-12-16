# 1.9.0 QA — detail fixes + data-driven motion (2026-12-17)

Screens: `_ef_shots/theme_v190_cursor_proximity.webp`, `theme_v190_scope.webp`,
`crop190_scope.png`, `crop190_proximity_header_live.png`.

## Verified

- After toggle + reload: console logs `[endfield-theme] v1.9.0 on`; `window.__DSH_ENDFIELD_APPLIED__ === '1.9.0'`.
- **Scan lines follow the theme**: replaced all 8 occurrences of old `rgba(201,180,0)` with
  `rgba(var(--ef-accent-rgb),…)`. Checked the injected theme stylesheet no longer contains
  `201,180,0`; the token is the active one (light 242,107,29; dark 255,122,45) and `.ef-row::after` /
  tab / pre use that gradient. No old yellow remains in the computed scan gradient.
- **Pin vs number**: before fix the pin (`BUTTON.wtg9ga_panelUnpin`) was x=241.33..269.33 (28px wide), and
  the index `::after` occupied right:2px with width 13.7 → overlap. After patch, a pointer-move recorder
  while over `插件市场` logged 12 hover samples: `right=34px`, `opacity=1`, row `background-size=100% 100%`;
  the 02 now sits left of the pin (and the orange hover wipe reaches the whole row).
- **tok/s scope**: `.ef-scope` found inside the real `.hNGZaa_pill`; while the turn was running,
  `data-ef-live=1`, `points` length 255, `hNGZaa_label` text `274 tok/s`,
  `[class*="V4vHZW_running"]` count 7. Scope line is drawn in the active accent; idle samples feed 0.
  With reduced motion the CSS hides the scope. (Idle fallback is based on the running class absence;
  it wasn’t separately screenshotted after the turn ended.)
- **Cursor proximity on header watermark**: synthetic `pointermove` at (1200,62) gave
  `data-ef-pointer=live`, `--ef-gx=1200px`, `--ef-gy=62px`, `background-clip:text`, opacity 1 and
  `radial-gradient(150px at 1200px 62px, rgb(154,54,0) 0%, transparent 72%)`. Screenshot pixels at
  y=60 near the pointer became warm (e.g. x=1150: 233,239,242 → ~196,177,166). After 1.8s the root
  attr is removed and the original pale watermark returns. Only `header::after` is targeted.
  Under `prefers-reduced-motion` the JS skips setting the root proximity state.
- Existing light/dark Cold Forge palette, word slit, block wipe, click pulse and pointer glow remain.
  v1.9.0 was loaded successfully from the same bundle; no new uncaught plugin error.

## Process note

- The theme source was switched via `data-ds-theme-source` during testing; the saved preference is light.
  Window focus/minimization can pause rendering; after a reload we activate the main window to paint.
- Pre-existing console warning about `settings row … slots` is still there from earlier layers.

## Deferred candidates from the same research (not added in 1.9.0)

- #2 Pheratech node-graph morph — needs real team/subagent graph data to avoid fake decoration.
- #3 Continuance radial voice HUD — the installed voice-input plugin already draws its own horizontal
  waveform while recording; stacking a second radial visual would be noisy. Revisit only with a
  dedicated redesign of the recording state.
