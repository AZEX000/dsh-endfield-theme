# 1.5.0 QA record — 2026-12-16

Viewport 1610×1006 px, light theme, DSH desktop (profile `desktop`), reloaded after a recomposition.
Screens are in the workspace `_ef_shots/`: `theme_v150_light_nopointer.webp`,
`theme_v150_light_pointer_glow.webp`, `theme_v150_light_pointer_sidebar.webp`, `theme_v150_light_pointer_header.webp`.

## Passed

- `window.__DSH_ENDFIELD_APPLIED__ === '1.5.0'`; computed body tokens: bg `#FFF8EF`, accent `#F26B1D`,
  ink `#100D09`, secondary `#40362C`, border-l1 `#9A8874`, border-l2 `#6B5B49`, focus `#100D09`.
- Pointer: moved the real CUA mouse across 8 UI spots ([630,420], [800,250], [1100,320], [1500,450],
  [1550,820], [1250,880], [420,680], [700,800]) plus the composer, sidebar and header. While moving,
  `data-ef-pointer="live"` and `.ef-glow` opacity 1. After 1.8 s idle the attribute is null and opacity 0.
  At the centre the glow pixel is ~rgb(228,195,174); #100D09 text on it is still ~11.7:1.
- Retired effects: `.ef-click-ping` / `.ef-send-sweep` count 0 on pointer move and after clicking the
  selected tab; `.ef-glow::after` content `none` (no reticle), no `--ef-nx/--ef-ny` transform.
- Focus: Tab produced `:focus-visible=true`; computed outline `rgb(16,13,9) 2px solid`, offset 2px.
  (Measured in a `focusin` callback before DevTools took window focus.)
- Yellow leak audit: 0 visible elements with computed yellow text/background/border/outline;
  style text has two #FFFA00 literals (both dark defaults in EF150) and one RGB default.
- Dark snapshot (temporarily toggled attribute and restored): bg `#141413`, accent `#FFFA00`,
  ink `#ECECE6`, focus `#FFFA00`. Light restored without reload.
- Screenshot review of idle / pointer sidebar / pointer header / pointer centre: no new overlap or
  clipping from 1.5.0; only colour/opacity changes and the 2px focus outline. The thumbnails inside the
  conversation are past CUA screenshot messages, not UI overlap.

## Found and fixed during QA

- dsh-tower's 10px `span.twr-chip` (“当前”) used accent as text on a 10% tinted background:
  #F26B1D on ~#FFF0E3 ≈ **2.6:1**. Added a light-only EF150 override to `accent-deep #9A3600`:
  computed colour is now rgb(154,54,0), about **6.2:1** on the tint. (Tower's other tiny meta text is
  outside this theme's tokens and was pre-existing.)

## Known remaining

- Dark was only token-snapshotted, not a full dark visual pass after 1.5.0.
- The wide-column screenshot is from the current long session; it is not a clean “hero” screenshot.
- DSH's own focus ring token is set to `var(--ef-focus)`; the direct CSS `:focus-visible` rule is measured.
