# 1.11.0 QA — boot wipe disabled (2026-12-26)

## Change

- Removed `let bootWiped` and the first-paint call
  `if (!bootWiped) { bootWiped = true; setTimeout(playThemeWipe, 300) }` from `paint()`.
  This is the 0.61.0 `boot wipe` that swept across the page after opening/reloading.
- Kept `playThemeWipe()` and the `.ef-theme-wipe` CSS: the theme-switch MutationObserver
  (`ensureThemeWatch`) still calls it on a manual light/dark change.
- Version bumped to 1.11.0; `history/1.10.0.js` is the rollback snapshot.

## Verified

- Toggled the bundle off/on and reloaded the page. DevTools console showed
  `[endfield-theme] v1.11.0 on`; a console query after load returned
  `v=1.11.0 | theme=1 | wipeNow=0 | hud=true`.
- Screenshot after the reload (with DevTools closed): `_ef_shots/theme_v111_boot_wipe_off.webp`.
  The page is the normal 1.11.0 theme (light, sidebar, HARNESS header, 01 numeral, EF button).
- Source check: `bootWiped` count = 0; `playThemeWipe(` appears only as the function definition and the
  themeWatch call. No other startup wipe trigger exists in the bundle.
- Manual theme-switch wipe path was left unchanged (`ensureThemeWatch -> playThemeWipe`).
  This QA did not separately screenshot a manual light/dark switch; the runtime reload test was the priority.

## Notes

- The dark-theme cold forge palette, perf work, 01 pointer parallax, tok/s scope, and pin/scan fixes remain.
- Custom startup animation is intentionally not built yet — this change only removes the old boot wipe.
