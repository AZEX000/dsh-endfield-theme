# Harness Editorial / Cold Forge 设计说明（DESIGN.md）

> 面向维护者。用户视角的用法见 `README.md`；逐版差异见 `CHANGELOG.md`。
> 设计语汇来自桌面「图书馆」里的 `arknights-ui-design` 规范，本文件只记录**落到代码上的取舍**。

## 0. 当前 1.11.0 — 取消开机 boot wipe（2026-12-26）

- 首次 paint 不再自动 `playThemeWipe()`（删掉 bootWiped），打开 / 刷新无扫光。**手动**浅/深色切换的扫光仍保留；
  现有 `.ef-theme-wipe` 与函数先留给“自定义开机动画”复用或替换。

## 0.1 1.10.0 — 性能优化（compositor pointer light）+ 01 视差回归（2026-12-17）

- **1.10.0 性能**：`.ef-light` 760px plate 用 transform 移动（不再全屏 radial/gradient 重绘）；`--ef-mx/my/nx/ny` 只写 HUD，`--ef-gx/gy` 和 `--ef-scroll` 只写 header — root 不再被 pointer/scroll 触发全树 style invalidate（当时 22,271 nodes）。pointer/scroll/observer 均用 rAF 合并；hero 查询移出每次 mutation；`scheduleRestyle` 不再删插 style 3 次；scope 240ms + diff。
- **恢复 01**：`.ef-glow` 的 `opacity:0`（1.5 给 spotlight 留下的副作用）被拆掉，light idle 不再把 01 隐藏；`--ef-nx/--ef-ny` 重新写入，`::before` transform ±12px/±9px + .28s transition，idle 回中。

## 0.1 1.9.0 — 扫描随主题 + pin 让位 + tok/s scope + cursor proximity（2026-12-17）

- **1.9.0 fix**：旧浅色扫描 `rgba(201,180,0)` → `rgba(var(--ef-accent-rgb))`；sidebar `panelEntry` hover 时 counter `right:34px`，余出 28px pin 按钮。
- **tok/s oscilloscope**：`.hNGZaa_pill` 内追加 32×12 SVG；JS 每 180ms 读 `hNGZaa_label` 真实值，24 点；靠 `V4vHZW_running` 判活；静止归零；reduced-motion 隐藏。
- **header cursor proximity**：`data-ef-pointer="live"` 时 `header::after` 采用 background-clip:text + 位于 `--ef-gx/--ef-gy` 的 radial accent；1.8s idle 还原；reduced-motion 不启用根变量。仅页眉水印，不碰正文。

## 0.1 1.8.0 — Cold Forge Night + 字里开窗（2026-12-17）

- **1.8.0 深色**：换成同套冷钢蓝/石墨/橙的 dark 值（底色 `#0C171D`、layer1 `#13252D`、字 `#E7F0F3`、accent `#FF7A2D`），不再用 1.5 暖黑黄。浅色 1.7 配色原样保留。
- **字里开窗**：仅新会话英雄标题；JS 从 DOM 实时文字写 `data-ef-title`，标题 `::after` 复制同字并以 signal-orange 横缝开合（`ef-word-slit`，1.04s，延迟 .5s；reduced-motion 隐藏）。用 `html[data-ef-slit=1]` 门控；对话正文无 `.WOwLGG_titleGroup`，不受影响。
- **block wipe**：新会话小眉标一次橙色块擦入 .62s。
- **深色 QA 修**：composer 的 + 按钮（`GRgSLq_add` 的底色是 App 固定浅色 `rgb(245,246,247)`，现已 dark 覆盖为 layer-2）、todo 条 `DXuOLW_root` 的 App 固定 rgba(252,253,254,.7) 浅底（dark 用 layer-1）、以及蓝色新版徽标。

## 0.1 上一版 1.7.0 — Cold Forge 亮色（2026-12-16）

> 第 0 节是当前版本的权威摘要；第 1 节起为早期 0.x–1.6 的演变记录，其中旧的色值/字体/措辞可能已过时。

- **配色**：冷钢蓝 `#E8EFF1` 60% 主色；石墨 `#0C171D` / 墨 `#0A151A` 30%（浅色 sidebar 整体变石墨命令栏）；信号橙 `#F26B1D` ≤10%（与冷钢蓝 171° 近互补），只做填充；`#9A3600` 为 accent-deep；详见 `PALETTE.md`。
- **字体**：唯一 Latin 字族 Archivo（可变 wght + wdth）——页眉 80/800/wdth112、数字压缩 90/86、UI 常规；中文 Noto Sans SC。1.6 的衬线系统已撤掉。
- **动效**：pointer spotlight + 0.46s 点击方环；无 reticle / 无编号视差 / 无 send sweep。
- **边界**：2px 墨 focus；border-l1 3.25:1 / border-l2 6.63:1。浅色 header 与 frame 均为钢色（#E8EFF1 / #D7E2E6），top 不再有白/暖色横带。

## 1. 目标与边界

- 目标：让 DSH Web UI 呈现「终末地 · 工业编辑」观感 —— 有质感的纸、墨黑字、单一荧光黄信号色、全直角、等宽数字、机械短动效。
- 边界：**只改外观，不改行为、不改布局**。任何需要挪动 DOM 结构、覆盖组件交互、或改变 App 既有排版的做法都视为越界（0.19–0.27 的返工就是越界造成的）。
- 单一信息源：颜色/圆角/字体只在 `client.js` 的 `PALETTE`、`SURFACE`、`EF_VARS` 里定义，CSS 文本里不出现裸色值（`#FFFA00` 只允许作为 `--ef-accent` 的取值出现一次）。

## 2. 三层结构

| 层 | 位置 | 职责 |
|---|---|---|
| 令牌层 | `PALETTE` / `SURFACE` / `EF_VARS` + `declare()` / `tokenRules()` | 定义 `--dsw-alias-*` 与 `--ef-*` 变量，同时命中 `html[data-ds-theme-source=…]` 与 `body[data-ds-…-theme]` 两种属性写法 |
| 样式层 | `CSS` 常量（分区：基底 / 排版 / 导航 / 按钮 / 代码 / 消息尾部 / 滚动条 / 芯片 / 浮窗 / 扫描线 / HUD） | 只做「变量没覆盖到」的细节：直角收口、选中态、代码块、表格、滚动条 |
| 装饰层 | `.ef-hud` 覆盖层（`position:fixed;inset:0;pointer-events:none`） | 顶部三色条、右侧 45° 斜线带、`// E N D F I E L D` 角标、四角裁切标记、左两角括号 |

**为什么装饰层要独立成节点**：0.44.0 用 `body::before/::after` 画角标与斜线带，与顶部三色条、四角裁切共用同一个伪元素，互相覆盖，三色条实际只有 56px 宽。伪元素是共享资源，不能再拿来堆特性。

## 3. 令牌映射（摘要）

| 语义 | 浅色 | 深色 |
|---|---|---|
| 纸底 `--dsw-alias-bg-base` | `#FBFBF7` | `#141413` |
| 面板 `--dsw-alias-bg-layer-1/2` | `#FFFFFF` / `#E3E3DA` | `#1B1B19` / `#232320` |
| 浮层 `--dsw-alias-bg-overlay` | `#FFFFFF` | `#101010` |
| 边线 `--dsw-alias-border-l1/l2` | `#7F7F74` / `#6F6F64` | `#3A3A34` / `#4C4C44` |
| 信号色 `--dsw-alias-brand-primary` | `#FFFA00` | `#FFFA00` |
| 正文 / 次要 | `#080807` / `#33332D` | `#ECECE6` / `#9C9C92` |
| 状态 | error `#9E1B12`、success `#0E5E33`、warn `#7A4C00`、idle `#5F5F55`、business `#665E00` | `#FF6A5C` / `#7AC9A0` / `#E8B24A` / `#77776F` / `#FFFA00` |

字体：`"Bahnschrift", "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", sans-serif`；数字统一 `tabular-nums`（时间戳、表格）。
> 待办：拉丁宽体应换自托管 Saira（`~/.dsh/skills/endfield-ui/assets/Saira.ttf`，`font-stretch:125%`），目前仍依赖系统 Bahnschrift。

## 4. 强调色纪律

- 荧光黄只用于三件事：**当前位置**（选中 tab / 当前会话）、**可点**（主按钮、悬停）、**提醒**（焦点环、危险外的告警）。不用于装饰性大色块。
- 黄色块上一律墨字（浅色 `#161616`、深色 `#111111` 同值）；黄色永不作为正文、线、字色。
- 浅色主题下链接下划线用墨色 `rgba(22,22,22,.42)`，hover `.72`（白底黄线对比 1.1:1，不可读）。
- 失败 / 告警用图书馆 design-language 的语义状态色：**错误红、警告黄，不随强调色切换**（0.57.0 起）。
  `.turnErrorRow` = PRTS Message 语法：左侧 3px 状态条（`border-image` 拼直角）+ 同色 6% 浅底
  + 45° 7% 极淡斜纹 + 状态色旗块反色标题（错误 #FF6A5C/#C0281F 上压 #141413/#F4F4F2，均过 AA）。
  `--dsw-alias-state-error-primary` / `-warn-primary` 直接作为 `--ef-fault` 的来源。
- 0.58.0 起失败块再叠一层工业平面构成：26px 状态色方块 + 纸色 `!`、顶部 4px 标尺刻度、
  `// FAULT RECORD` 眉标、右下 64px `ERROR` 水印（7.5%）、错误码前 5px 方块；
  warning 走 `// OUTPUT LIMIT` / `LIMIT` 文案。全是 `turnError*` 节点的 CSS 伪元素，不动 DOM。
- 0.60.0「工业编辑 · 主题一致版」（按反馈修）：暗色 command chrome（侧栏 `[class*="sidebarCol"]` 局部令牌、
  黑刊头）**只在 `data-ds-theme-source="dark"`**；light 用纸色刊头/侧栏、墨色 5.5% `ENDFIELD` 水印。
  用户气泡同向着色：`color-mix(brand 9%, bg-layer-1)` 底 + label-primary 字 + 1px 边框 + 3px 黄左条
  （不再反色）；`REQ // USER INPUT` 眉标；发送按钮黄块、hover 反相 160ms；残留蓝灰 token 全部换暖灰/墨/黄。
  主题切换：MutationObserver 盯 `data-ds-theme-source`，播一次 `.ef-theme-wipe` 黄带扫光（reduced-motion 跳过）；
  刊头 78px 水印 + HUD 顶栏居中标语。
  注意：**不要**把暗色令牌挂在 `quietBars` 上——App 在 pointerInside 时会摘掉这个 class（侧栏 hover 变白的根因）。
  样式在 `client.js` 的 `EF60_CSS`，只在实机 DOM 上做纯 CSS 覆盖，未改 App 结构。
- 0.61.0「更多平面设计 + 更多动画」：Composer 加 `// COMMAND INPUT` 眉标 / 3px 墨左条 / focus 内描边；
  侧栏 `panelEntry` 编号 01–07；HUD 右侧竖排铭文 `.ef-rail` + 左界刻度尺 `.ef-tick::after`；
  顶部 2px 滚动进度 `.ef-progress`（JS 读 `_scrollBody` 的 scrollTop）、新 flowItem 淡入 `.ef-enter`（MutationObserver）、
  首次 paint 的 boot 扫光；`[role=tab]` 过渡。纯 CSS/少量 DOM 观测，不改 App 结构。
- 0.62.0「海报复兴」：新会话 `WOwLGG_*` 封面做巨幅海报（68px 标题 / `// NEW SESSION` 眉标 / 黄块预览徽标 / 128px 空心 00）；
  HUD 顶栏实时时钟；pointermove 的 `.ef-glow` 径向辉光；`.ef-hatch::after` 6.8s 琥珀扫描带；
  `--ef-scroll` 驱动 header 水印 26px 视差；换肤扫光的 `ENDFIELD` 16vw 大字闪显。
- 0.63.0「看 38 支视频后校正」：补上真正的 Saira `@font-face`（woff2 → data URI，family `EF Saira`）并把
  `--ef-latin` 第一项换成它（之前 Bahnschrift 永远先命中，Saira 从未加载）；新会话 00 改成黄斜板上的实心墨数字；
  `.ef-rail` 换 30px 竖排 `ENDFIELD`；侧栏 hover 黄底 280ms mech 擦入。研究证据与 38 支视频清单在
  `docs/RESEARCH-2026-12-15.md`。
- 1.0.0「终端重建」：页眉字标 96px 空心 + 45° 斜纹裁字；左上 `// ENDFIELD` 黄块墨字标签；
  用户气泡 `REQ // USER INPUT` 黄底立标 + 右下黄色 L 角撑；Composer 右上 26px 黄切角 + `// 指令输入 / COMMAND INPUT`；
  新会话按钮黄块；侧栏编号 10px/800；当前 tab 右下 10px 斜切。一次改 6 处可见系统（见 CHANGELOG 1.0.0）。
- 1.0.1「tab 同形连条」：tablist gap 32→20（抵消每 tab 的 -10px margin，视觉贴合且不重叠），
  clip-path 从仅选中态扩到所有 `[role=tab]`（右下 9px 切角，hover 也成立），未选中 tab 给 5% 灰底成条；
  当前 hover 保持实黄。别再把 gap 设 0：会重叠 20px。
  合并 CSS 时注意去 UTF-8 BOM：BOM 落在模板字符串首条规则前会让该 selector 失效（已清 3 个）。
- 1.0.2「页签形状更正」：1.0.1 的右下切角不对；`references_research.md` §3 记的是官网**页签右上角斜切**。
  所有 tab 改为 `polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)`（top-right 10px chamfer），
  gap20 / 5% 灰底 / hover 22% 黄 / 当前实黄 不变。
- 1.1.0「清掉线噪声 → 面 + 巨型数字」：删掉 body 点阵、main/composerSeat 的重复环+斜纹、侧栏斜线、
  右边线带纹理、刻度尺；主区只剩一个右上 680×480 暖光 + 124° 斜切面。左空栏放 148px/900 的
  **当前 view tab 编号**（`.ef-glow::before{content:attr(data-ef-no)}`，JS 监听 `aria-selected`，取自 `viewTabs`），
  dark opacity .09 / light .095。它是有含义的真实数字，不是装饰假数据。
- 1.2.0：页眉水印从 96px/斜纹空心（header overflow 内会被切底 26px、并压到 utilities 按钮）
  缩到 **72px / line-height .86 / right 214 / bottom 2** 的**实心**字（light 墨 .095、dark 黄 .13）——
  字右缘 1493 与 utilities 的 1559 留 66px，垂直全在 40..117 的 header 里。
  浅色主题加深：背景 halo 16% + 斜切面 12%（从 70% 起）、移动扫描 62% 黄、边框与 secondary/tertiary 墨色各深一档。
- 1.3.0「LIVE PILOT」：四角瞄准框（pointermove，`.ef-glow::after`，1.8s idle 后隐藏）、
  指针光 380px、01/02/03 巨型编号随指针 ±12/±9px 视差、点击扫描环 `.ef-click-ping`、
  composer 发送 `.ef-send-sweep` 黄色光脉冲；reduced-motion 全部跳过。
- 1.4.0「HIGH-CONTRAST LIGHT」：浅色纸 `#F4F4F2→#FBFBF7`、墨 `#161616→#080807`，灰阶拉开
  （secondary 12.25:1、caption 7.14:1、border-l1 3.90:1）；状态色全部加深过 AA。
  `EF140_CSS` 同时挂 html 和 body，修掉 1.2.0 只挂 html 被 body 旧值挡住的 bug。WCAG 1.4.3/1.4.11 对齐。
- 1.5.0「SIGNAL ORANGE」：采用 01 工业橙；浅色 accent fill/deep `#F26B1D`/`#9A3600`，纸 `#FFF8EF`，墨 `#100D09`。
  强调色全部变量化（light=橙，dark=黄）；焦点环 2px 墨；撤掉 EF130 的准星/视差/点击环/发送光，
  只留指针聚光（accent-deep 28%，停 1.8s 淡出）；border-l1 回调到 3.24，控件边界和焦点用 l2/墨。
- 1.6.0「HARNESS EDITORIAL」：可见 ENDFIELD 字标全部改 HARNESS；字体换成 Instrument Serif（展示）+
  Inter Tight（界面）+ JetBrains Mono（盒/眉标）+ Noto Serif/Sans SC（中文回退）；light 顶栏背景同纸；
  恢复单击 pulse（仅 click，accent-deep 2px 方环 0.46s，520ms 清），保留 pointer spotlight。

## 5. 几何

- `SURFACE`：`border-radius:0`、`box-shadow:none`、焦点环 `2px` 实线（1.5.0 起；light 墨色，dark 黄；不用发光）。
- 切角（`clip-path:polygon`）只给**可点元素**：tab、按钮、EF 芯片（芯片为双层：外框 9px 切角 + 内片 7px 切角，`::before` 画外框色、`::after` 画衬底）。
- 装饰元素不得使用切角；装饰不得压住文字（0.19.0 角标压字、0.36.1 伪元素压字都是先例）。

## 6. 动效

- 只做三种：悬停（≤120ms 背景/透明度）、扫描线（0.62s，头亮尾淡，`transform/width` 只走合成层）、浮窗展开（160ms）。不做滚动视差、不做 3D、不引入第三方运行时（Lenis / Rive / GSAP 均不引入）。
- 扫描线定义只留一份（0.43.4 版）：`linear-gradient(90deg, transparent 0%, rgba(255,250,0,.45) 86%, rgba(255,250,0,.72) 90%, rgba(255,250,0,.95) 94%, rgba(255,250,0,.66) 97%, rgba(255,250,0,.28) 99%)`，无 `mix-blend-mode`。

## 7. JS 生命周期约定

- `ensureStyle / ensureHud / ensureDock` 幂等；`paint` / `unpaint` 必须成对，`unpaint` 负责：`dropTokens()`、清 `timers`、移除 `style`/`hud`/`dock`、`dockCleanup()` 解绑 document 监听、去掉 `data-dsh-endfield`。
- 主题切换只调 `theme.setTheme('endfield'|'endfield-dark')`；**不手写** `data-ds-theme-source` / `data-ds-dark-theme`（那是 App 的状态，改了会与 App 自己的明暗判断打架）。`MutationObserver` 只用于同步 EF 浮窗的选中态。
- 设置页行用 `ctx.slots && typeof ctx.slots.inject === 'function'` 守卫；任何一步失败都不能影响主题本身（外层 try/catch + `console.warn`）。
- 首屏竞态：`bootGuard` 在 0/200/800/2000/4000ms 各补一次，`setEnabled` 时重置。

## 8. 测试

- 静态：`node --check client.js`；另检查 CSS 括号平衡（当前 181/181）与无 `${` 残留。
- 端到端：`%WORKSPACE%\_ef_shots\theme_harness.html` 伪造 `window.__ModuleLoader__` 与最小 ctx，真实加载本插件；`#dark` 附加片段切深色。渲染：
  ```
  msedge --headless=new --window-size=1440,1000 --screenshot=th_light.png theme_harness.html
  msedge --headless=new --window-size=1440,1000 --screenshot=th_dark.png  theme_harness.html#dark
  ```
- 真机：改完必须**自己先截图看**再交付（用户明示的规矩）；上机验证需要重启 App，重启点由用户决定。

## 9. 回退

每版整文件落在 `history/<version>.js`。回退＝把目标版本覆盖回 `client.js`（`package.json` 版本号同步改），重启 App。当前回退点：`history/1.3.0.js`。

## 10. 已知未做

1. 强调色面积与对比度实测（需 App 能起 headless 且登录态可用）。
2. Saira 自托管替换 Bahnschrift。
3. 字号阶梯 1.33 与 12px 下限对齐。
4. 空状态改造（仍待确认容器）；错误态已在 0.56.0 按真实 DOM 落地，0.57.0 按图书馆参考改成语义状态色提示牌。
5. 工作台卡片切角（风险最高，最后做）。

## 基线实测（2026-12-11，`_ef_shots/b3_light.png` 1440×1000）

| 指标 | 实测 | 规范线 | 判定 |
|---|---|---|---|
| 强调色面积（黄色像素占比） | **1.40%** | ≈5%，>10% 过火 | 通过（偏克制） |
| 正文 ink/paper | **16.43:1** | ≥7:1 | 通过 |
| 次要文字 muted/paper | **6.71:1** | ≥4.5:1 | 通过 |
| 墨字/黄底 | **16.31:1** | ≥4.5:1 | 通过 |
| 深色 正文 label/base | **15.54:1** | ≥7:1 | 通过 |
| 深色 次要 muted/base | **6.66:1** | ≥4.5:1 | 通过 |
| **黄线/纸底** | **1.01:1** | 装饰 ≥1.06:1 | **不通过——只能当装饰，浅色下禁止黄线/黄字** |

结论：令牌不动。`1.01:1` 这一条把「浅色主题禁止荧光黄做线/字」从审美判断变成了硬数据；
所有浅色下的线一律走 `border-l1/l2`，黄只用于「底色 + 墨字」的组合。
