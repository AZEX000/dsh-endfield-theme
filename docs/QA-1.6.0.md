# 1.6.0 QA — Harness Editorial (2026-12-16)

Viewport 1596×1000 after restoring the window (the earlier reload capture was 1610×1006).
Screens: `_ef_shots/theme_v160_light_editorial.webp`, `_ef_shots/theme_v160_light_pointer_glow.webp`.

## Passed

- Reload: `window.__DSH_ENDFIELD_APPLIED__ === '1.6.0'`.
- Fonts: `document.fonts.check('16px "Harness Sans"')` and `('40px "Harness Serif"')` = true;
  document.fonts lists Harness Serif (normal + italic), Harness Sans, Harness Mono all `loaded`.
  body font = `"Harness Sans", "Noto Sans SC", …`; crumb = `"Harness Serif", "Noto Serif SC", …`.
- Header band now matches the paper: computed `[data-slot="conversation.header"] header` background =
  rgb(255,248,239) = `#FFF8EF` (was layer-1 white).
- Visible wordmark/surfaces read `HARNESS`: header 86px Harness Serif; top-left `// HARNESS`;
  vertical rail `HARNESS`; theme wipe `HARNESS`; dock `HARNESS EDITORIAL`.
- Pointer: after the font reload, moved pointer to centre; `theme_v160_light_pointer_glow.webp`
  shows the orange spotlight and screenshots stay clean. (Same spotlight path as 1.5.0.)
- Click pulse is back: `document.body.click()` → 0 `.ef-click-ping`; clicking the selected tab
  → 1 `.ef-click-ping` with `animationName=ef-click-ping`, 7.64px box mid-scale; after 700 ms → 0.
  It is a light accent-deep (#9A3600) 2px square ring, 0.46s, gone in 520ms; reduced-motion hides it.
- No new overlap/clipping in the captured 1.6 screens after font swap and header re-tint.
- One operator slip during verification: a console diagnostic expression was accidentally pasted into
  the busy-agent *queued message* list instead of DevTools. It was deleted with the queued-message
  `删除排队消息` control; `queuedRows=0` and the composer shows its placeholder again. It was never sent.

## Known console notes (pre-existing)

- `settings row failed … slots without inject` appears at boot (settings slot guard warning).
- After disable/enable + reload the console showed a transient 404/import-failed for the client URL,
  then `[endfield-theme] v1.6.0 on` and the theme worked. Likely the module-loader cache/recompose race
  from the test toggle, not a runtime exception in the theme.
