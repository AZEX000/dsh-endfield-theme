# 1.7.0 QA — Cold Forge (2026-12-16)

Screens: `_ef_shots/theme_v170_coldforge_light.webp` (idle), `_ef_shots/theme_v170_coldforge_pointer.webp` (pointer glow).

## Verified after final reload

- `window.__DSH_ENDFIELD_APPLIED__ === '1.7.0'`; `document.fonts.check('16px "Harness Grotesk"') === true`;
  body font = `"Harness Grotesk", "Noto Sans SC", …`.
- Computed: `body background-color = rgb(232,239,241)` (`#E8EFF1`); conversation header =
  rgb(232,239,241); sidebar = rgb(12,23,29) (`#0C171D`); `--ef-accent=#F26B1D`; `--ef-focus=#0A151A`.
- Window frame point (500,20) = `DIV.mP3x-q_frame` bg rgb(215,226,230) (`#D7E2E6`), i.e. the top
  strip is now steel (it was warm beige before and mismatched). Header + paper share `#E8EFF1`.
- First 1.7 pass exposed one sidebar contrast bug (the brand HARNESS badge text uses
  `--dsw-alias-label-primary-inverted`, which stayed white after label-primary became light). Added
  `--dsw-alias-label-primary-inverted:#0C171D` to the graphite sidebar scope; reload screenshot crop
  shows pale badge + dark HARNESS letters. (See `_ef_shots/crop170_logo_after.png`.)
- Click pulse: `document.body.click()` → 0 `.ef-click-ping`; selected tab click → 1 ping,
  `animationName=ef-click-ping`, 18px, border rgb(154,54,0) (`#9A3600`); after 700ms → 0.
- Pointer: 1610×1006 screenshots before/after real CUA mouse move to [800,500]. Centre pixel:
  idle rgb(230,239,240) → pointer rgb(210,186,176); after 2.2s idle screenshot returns to base glow absent.
  (Orange glow over cool steel is softer than before; pointer-events none, no new overlay.)
- Screenshot review at 100%: wide Archivo HARNESS fits top right; no tab/CTA overlap; header text
  unchanged position. The sidebar glyphs/labels remain readable on graphite.
- 60/30/10 and contrast calculations: see `docs/PALETTE.md`; ratios were generated with the documented palette values.

## Reload / process notes

- F5 and Ctrl+R did not make the Electron DSH page pick up the plugin edit in this session. The usable
  route was: plugin_manager set_plugin false→true, open DevTools via the native 应用 menu
  (“开发者工具 Ctrl+Shift+I”), then `location.reload()` in its Console. The blank F12 DevTools opened
  earlier were reopened through the menu and worked. This is an environment/loader note, not part of the theme.
- A transient “插件已更新，页面未重开：有插件已不在运行” toast appeared after using 解除卡顿 while testing
  reload; a normal DevTools reload restored the theme and the latest client logs. Final state is 1.7.0.
- Dark theme was not re-audited after the 1.7.0 light-palette rewrite; it intentionally still uses the
  earlier dark/yellow tokens.
