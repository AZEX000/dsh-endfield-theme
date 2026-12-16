# 主题对比度（1.4.0 → 1.8.0）

## 1.8.0 — 深色 Cold Forge（当前）

深色底 `#0C171D`、layer1 `#13252D`：主字 `#E7F0F3` / 底 15.71:1；secondary `#A6BAC2` 9.02；tertiary `#8299A2` 6.08；
caption `#78919C` 4.88；border-l2 `#4E7587` 3.65（layer1 3.17）；accent `#FF7A2D` / 底 6.98；墨 `#0A151A` / 橙 7.11；
hover `#FF9A5C` 8.68；error `#FF7764` 6.99；success `#7AD3A4` 10.11；warn `#F1BF5C` 10.68。
亮色 1.7 的冷锻配色不变。下面 1.7 段仍是亮色数值。

## 1.7.0 — Cold Forge 冷锻（亮色，1.8 沿用）

冷钢蓝纸 `#E8EFF1`（60%）/ 石墨 `#0C171D`、墨 `#0A151A`（30%）/ 信号橙 `#F26B1D`（10% 内强调，hue 22 ↔ 193 近互补）。
墨/纸 15.90:1、secondary 9.14:1、tertiary 7.17:1、caption 6.54:1；border-l1 `#6F8791` 3.25:1（装饰）、
border-l2 `#405661` 6.63:1（控件）。橙色填充上的墨 `#0A151A` = 6.08:1；accent-deep `#9A3600` / 纸 6.22:1。
橙 fill / 纸仅 2.62:1，不当文字用。石墨侧栏：`#E7F0F3` on `#0C171D` 15.71:1；secondary 9.02:1；tertiary 6.08:1。
完整角色和 60-30-10 面积预算见 `PALETTE.md`。下面是 1.4–1.6 的旧记录。

## 1.5.0–1.6.0 — 采用 01 工业橙（历史，已被 1.7 取代）

纸 `#FFF8EF`、墨 `#100D09`、secondary `#40362C`、tertiary `#554737`、caption `#635442`、dimmed `#93826F`；
accent fill `#F26B1D`、accent-deep `#9A3600`、hover `#FF8A3D`、dim `#B35A2D`；sidebar `#F5EBDD`。
墨/纸 18.39:1，secondary 11.18，tertiary 8.51，caption 6.92；border-l1 `#9A8874` 3.24（从 1.4 的 3.90 回调），
border-l2 `#6B5B49` 6.19。强调块仍用 #161616 字（5.94:1，AA），accent-deep 对纸 6.87:1 用作光晕。
fill/纸 2.89 不是文字 contrast；深橙是对纸做光晕和细线的那一档。`--ef-accent*` 在 light 下是橙，dark 仍解析为黄。
1.4.0 的旧表保留在下面作为历史（当时只调灰阶，未解决黄底发光；1.5.0 用橙色替换后再看本表）。

## 参考

- [WCAG 2.2 · 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)：
  普通文字 ≥ **4.5:1**，大字 ≥ **3:1**。
- [WCAG 2.2 · 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)：
  识别 UI 组件及其状态所需的边界、图形 ≥ **3:1**。
- [WebAIM · Contrast and Color Accessibility](https://webaim.org/articles/contrast/)：同样给出 4.5:1 / 3:1 门槛。
- 既有终末地调研 `docs/RESEARCH-2026-12-15.md`：大面积近白（#FFF / #F4F4F2）、近黑 #191919，
  唯一信号色 #FFFA00，黄只做实体块底 + 墨字。

结论：**不引入新色相**。沿用「近白纸 + 近黑墨 + 信号黄」的底色组合，把暖灰阶、边框和状态色全部拉开——
白场更白，黑场更黑，中间的灰阶不再挤在很窄的浅灰范围里。

## 落地（EF140_CSS）

选择器同时写 `html[data-dsh-endfield][data-ds-theme-source="light"]` 和它下面的 `body`。

1.2.0 曾把浅色的 secondary/tertiary/border-l1/l2 只写在 `html` 上；但 `TOKEN_CSS` 的 `LIGHT` 同时写到
`html` 和 `body`，body 上的旧值覆盖了从 html 继承的新值（实测 body 的 secondary 还是 `#565650`）。
1.4.0 将浅色覆盖改写到 html + body，并删掉旧的那段 html-only override。

| 角色 | 旧（实际 body） | 新 | 对纸底（旧 → 新） |
|---|---|---|---:|
| bg-base | `#F4F4F2` | `#FBFBF7` | — |
| bg-layer-2 | `#EDEDE9` | `#E3E3DA` | — |
| bg-layer-3 | `#E7E7E1` | `#D6D6CB` | — |
| sidebar | `#EDEDE7` | `#E8E8DF` | — |
| label-primary | `#161616` | `#080807` | 16.43 → 19.31 |
| label-secondary | `#565650` | `#33332D` | 6.71 → 12.25 |
| label-tertiary | `#6C6C64` | `#494941` | 4.81 → 8.75 |
| label-caption | `#707068` | `#56564D` | 4.53 → 7.14 |
| label-dimmed | `#B9B9B0` | `#89897E` | 1.79 → 3.41 |
| border-l1 | `#D9D9D3` | `#7F7F74` | 1.29 → 3.90 |
| border-l2 | `#C2C2BA` | `#6F6F64` | 1.63 → 4.90 |
| state error | `#C0281F` | `#9E1B12` | 5.35 → 7.73 |
| state success | `#1E7A4D` | `#0E5E33` | 4.83 → 7.59 |
| state warn | `#A8730A` | `#7A4C00` | 3.72 → 7.08 |
| state idle | `#8A8A82` | `#5F5F55` | 3.16 → 6.22 |
| state business | `#A8A400` | `#665E00` | 2.39 → 6.39 |

黄底上的墨字仍很高：现有黄色块内硬编码的 `#161616` on `#FFFA00` 是 16.31:1；本次 primary 墨 `#080807` on `#FFFA00` 是 18.06:1。
浅色下仍禁止拿品牌黄直接画字或画线。

边界数据的适用范围：border-l1 `#7F7F74` 对纸底 3.90、对 layer2 `#E3E3DA` 3.13，过 3:1；对更深的 layer3 `#D6D6CB` 是 2.76。更深的 border-l2 对 layer3 是 3.47。
（border-l1 也用在装饰性细线上，所以视觉上会比旧版重；若只想要控件边界过线而分隔线保持轻，可局部换回浅一档。）
深色令牌完全不动（EF140_CSS 只选 `data-ds-theme-source="light"`）。
