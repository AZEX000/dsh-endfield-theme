# endfield-theme 变更记录

## 1.11.0 — 2026-12-26（取消开机动画 boot wipe）

- 删除 `let bootWiped` 与 `paint()` 中的 `if (!bootWiped) { bootWiped = true; setTimeout(playThemeWipe, 300) }`：
  首次加载 / 刷新后不再自动播 `.ef-theme-wipe` 的扫光（这是 0.61.0 加的 boot wipe）。
- 保留 `ensureThemeWatch -> playThemeWipe`：手动切换浅/深色仍播主题切换扫光；`.ef-theme-wipe` CSS 保留，供之后自定义开机动画。
- 版本 1.11.0；回退 `history/1.10.0.js`。重载后实测 `v=1.11.0 | theme=1 | wipeNow=0 | hud=true`，页面正常下装。
- QA `docs/QA-1.11.0.md`；截图 `theme_v111_boot_wipe_off.webp`。

## 1.10.0 — 2026-12-17（性能优化 + 恢复 01 数字视差）

- **重做指针灯光路径**：新增 `.ef-light` 760×760 固定画板，`transform:translate3d(calc(var(--ef-mx) - 380px), calc(var(--ef-my) - 380px),0)` 由 pointer 变量驱动；只合成该层，不再全屏 radial-gradient 重绘。`.ef-glow` 只剩 `01` 排版层，`background:none!important`；同时把 1.5 遗留的 light `opacity:0` 从 `.ef-glow` 拆走，light idle 也会显示 01。
- **恢复 1.3 的 01 视差**：`efApplyPointer` 重新写 `--ef-nx/--ef-ny`；`html[...] .ef-hud[data-ef-pointer="live"] .ef-glow::before{transform:translate3d(nx*12px,ny*9px,0)}`，`transition:.28s cubic-bezier(.16,1,.3,1)`；停 1.8s 后 attr 移除回中，reduced-motion 无 transform。
- **去掉 root-level 热变量**：`--ef-gx/--ef-gy` 由 root 改到 `[data-slot="conversation.header"] > header`；`--ef-scroll` 改到 header；HUD 的 `--ef-mx/--ef-my/--ef-nx/--ef-ny` 只至 8 个 HUD 子节点。之前 22,271 节点页面每 mousemove / scroll 都改 root var，会全树 style invalidation。
- **合帧 / 缓存**：pointermove 与 scroll 用 rAF 合并；`efTabNoWatch` 改为 rAF 调度，不再每条 mutation 全页 query hero（hero stamp 移至初始 paint + `flowWatch` 新增 `.WOwLGG_titleGroup` 节点时）；`scheduleRestyle` 只补丢失的 style，不再每次删插 3 遍；scope 180→240ms、缓存 label、只写变化的 points/attr。
- 验证：v=1.10.0，hudptr=live → nx=-0.063 ny=-0.062，01transform=matrix(... -0.756,-0.558) → 1.8s 后 hudptr=null、01op=1、transform=none、lightop=0；合成层 light transform 420,120 at client 800,500。90 帧 pointer 采样 avg 7.2ms / max 42.4ms（DevTools attached）。
- 版本 1.10.0；回退 `history/1.9.0.js`；QA `docs/QA-1.10.0.md`。

## 1.9.0 — 2026-12-17（细节修：扫描随主题 / pin 让位；动效接续：tok/s scope / cursor proximity）

- **EF 面板与 tab 的扫描线不再是旧黄色**：8 处浅色 `rgba(201,180,0,…)` 全改为 `rgba(var(--ef-accent-rgb),…)`；
  light → 242,107,29 / dark → 255,122,45。伴随 `--ef-accent-rgb` 在深色已是亮橙，切换主题即换。
- **插件市场 hover 的 pin 与编号重叠**：`panelEntry::after` hover 时 `right:2px → 34px`，数字保留在 pin 左侧；
  实测 pin hover 采样 right:34px、opacity:1，row bg size 100%。
- **#4 neundex tok/s 示波器**：在真实 `.hNGZaa_pill` 后追加 32×12 SVG polyline；读取画面里 `274 tok/s`，
  `V4vHZW_running` 为真才给 amplitude，否则归零。24 samples / 180ms；reduced-motion 隐藏。
- **#6 21st.dev cursor proximity**：仅用于页眉 `HARNESS` 水印（background-clip:text + radial 位于 --ef-gx/--ef-gy），
  pointer live 时显 1.8s、停止即回原水印；不碰正文。`efOnPointerMove` 在根上设置 --ef-gx/--ef-gy 和 data-ef-pointer。
- 其余待选：#2 Pheratech 节点图需要真实编队数据，#3 径向语音 HUD 会与现有 voice plugin 的横波叠，暂不做。
- 版本 1.9.0；回退点 `history/1.8.0.js`。QA `docs/QA-1.9.0.md`，截图 `theme_v190_cursor_proximity.webp` /
  `theme_v190_scope.webp`。打包/同步 GitHub main。

## 1.8.0 — 2026-12-17（COLD FORGE NIGHT · 字里开窗 · 微擦除）

- **深色主题换到 Cold Forge 色系**：60% 石墨深钢 `#0C171D`（layer1 `#13252D`、layer2 `#1A323C`）+ 30% 钢灰文字/线
  `#E7F0F3` / `#A6BAC2`, + ≤10% 信号橙 `#FF7A2D`。替换 1.5 到 1.7 的暖黑/黄盘与所有暗色本地 token；
  focus 用 `#E7F0F3` 2px。dark accent-deep/hover 用 `#FFB078` / `#FF9A5C`；underlines 改 token（不再 #FFC400）。
  主字/底 15.71:1、secondary 9.02、border-l2 3.65、accent 6.98、墨/橙 7.11（详见 PALETTE / CONTRAST）。
- **新增主效果「字里开窗」**（来自 landing.love / Studio Marcar「字里开窗」原则，自建内容）：新会话英雄标题
  （`.WOwLGG_titleGroup > span:first-child`）由 `stampHeroWordmark` 把实时标题写到 `data-ef-title`，`::after` 复制文字，
  clip-path 在字面中间打开一道 signal-orange 横缝（1.04s，延迟 .5s），只用新会话空态；设置根 `data-ef-slit=1` 门控，
  unpaint 清理。对话正文不触发；reduce motion 隐藏。
- **微反馈 block wipe**：`WOwLGG_headline::before` 眉标一次橙色块擦入（.62s），随后回安静钢灰。
- **深色 QA 修**：`GRgSLq_add` 的 + 按钮是 App 固定浅色底 rgb(245,246,247)，1.8 dark 下变成白圆/看不见图标 → 用
  layer-2 深底；`DXuOLW_root` 的任务条是 App 固定 rgba(252,253,254,.7) 浅底 → 用 dark layer1；`VUhOWa_indicator`
  的「新版本」蓝色徽标 → accent-hover / 橙底 11%。
- 版本 1.8.0；回退点 `history/1.7.0.js`。深色截图：`_ef_shots/theme_v180_dark_hero.webp`、
  `theme_v180_dark_conversation.webp`；新标题 slit 截图：`theme_v180_word_slit.webp`。

## 1.7.0 — 2026-12-16（COLD FORGE 冷锻：冷钢蓝 60 / 石墨 30 / 信号橙 10 · Archivo 工业字）

- **先定主基调**：冷钢蓝 `#E8EFF1`（hue 193）做 60% 主色纸面；石墨 `#0C171D` / 墨 `#0A151A`（hue 201）做
  30% 辅助色——浅色主题的左命令栏整块石墨黑（`[class*="sidebarCol"]` token 覆盖），正文/线条统一冷墨。
  信号橙 `#F26B1D`（hue 22）是 10% 内的唯一强调色，与主色近互补（171°）；只做填充，`#9A3600` 为 deep。
- **去掉 1.6 的衬线展示字体**：撤掉 Instrument Serif / Inter Tight / JetBrains Mono 的全部 @font-face；
  改用 **Archivo**（可变 wght 100–900、wdth 62–125）唯一 Latin 字族，页眉 `HARNESS` 80px/800/wdth112，
  巨型 `01`、wipe、`00` 用压缩宽度；h1–h3/crumb 用 700–800 重墨。中文仍回退 Noto Sans SC / Microsoft YaHei UI。
- **修 1.6 留下的 `--ef-latin` 尾覆盖**（EF63 还写着 EF Saira，导致 label 落到 Bahnschrift）；全部统一 Archivo。
- 背景大斜切/右上亮面改成钢色 monochrome sheen，不再铺橙 wash（橙只留小面积）；sidebar hatch 换浅钢细线。
- 修 1.7 初次 reload 暴露的 sidebar badge 低对比：把 `--dsw-alias-label-primary-inverted` 在石墨 sidebar
  内设为 `#0C171D`，顶部 `HARNESS` 徽标变深字浅底，可读。
- 对比度：墨/纸 15.9:1、on-accent 6.08:1、deep/纸 6.22:1、border-l1 3.25:1、border-l2 6.63:1；
  sidebar 主字 15.71:1。详见 `docs/PALETTE.md` + `docs/CONTRAST.md`；QA 见 `docs/QA-1.7.0.md`。
- 版本 1.7.0；回退点 `history/1.6.0.js`。深色本轮未改，仍是暖黑/黄。

## 1.6.0 — 2026-12-16（HARNESS EDITORIAL：新字标 / 新字体 / 顶栏同纸 / 点击脉冲回归）

- **去终末地可见字标**：页眉大字、竖排 rail、theme wipe、左上 HUD 标签、浮动面板标题、设置行里的 `ENDFIELD` 全部改为 `HARNESS` / `HARNESS EDITORIAL`；locale title、description、package description 与 icon 同步为 Harness Editorial（原 Endfield 包 id / data 属性保留作兼容）。
- **字体系统换成编辑式三件套（Latin 子集内嵌 + OFL）**：
  - Display：`Harness Serif` = Instrument Serif (normal + italic) → 页眉字标（86px/400）、巨型 `01`、theme wipe、new-session `00`、h1–h3、crumb；
  - UI：`Harness Sans` = Inter Tight variable → `--ef-latin` 与 `--dsw-font-family`，中文回退 Noto Sans SC；
  - Mono：`Harness Mono` = JetBrains Mono → `.ef-hud::after` 顶栏铭文。
  移除不再使用的 Saira @font-face（fonts/ 里仍留原文件）；加入 3 个 OFL 文本。
- **顶栏背景与纸面统一**：light `[data-slot="conversation.header"] > header` 的背景从 layer-1 白改成 bg-base `#FFF8EF`；实测 computed header=rgb(255,248,239)。不再出现明显的白色横带。
- **点击脉冲回归**：`.ef-click-ping` 重新加入并可点；仅 click 可交互元素时出现，small square ring 18px × 2px、accent-deep（light `#9A3600`、dark `#FFFA00`）、0.46s 放大淡出、520ms 清；body 点击不触发；prefers-reduced-motion disable。pointer spotlight 保留，准星 / 编号视差 / send sweep 仍保持收掉。
- 版本 1.6.0；回退点 `history/1.5.0.js`。

## 1.5.0 — 2026-12-16（01 工业橙 · 焦点环 · 单一光斑 · 层级回调）

承 1.4.0 的四套浅色候选，**选 01 工业橙**，并做上一轮列出的 2–4：

- **浅色改成 01 工业橙**：纸 `#FFF8EF`、layer2 `#EFE4D4`、layer3 `#E2D3BF`、墨 `#100D09`、
  secondary `#40362C`、tertiary `#554737`、caption `#635442`；accent fill `#F26B1D`、
  accent-deep `#9A3600`（光晕）、hover `#FF8A3D`、dim `#B35A2D`；sidebar `#F5EBDD`。
  对比：墨/纸 18.39:1，secondary 11.18，caption 6.92，border-l1 3.24，border-l2 6.19。
  强调块继续压 #161616 (5.94:1)；accent-deep/纸 6.87:1。状态色全部仍过 AA。
- **强调色变量化**：53 个 `#FFFA00`、17 个 rgba(255,250,0,…) 及 hover/dim/deep 色改为
  `--ef-accent` / `--ef-accent-rgb` / `--ef-accent-hover` / `--ef-accent-dim` / `--ef-accent-deep`；
  light 下是工业橙，dark 仍解析为 `#FFFA00`（深色色盘没改）。EF150 的 light token 选择器同时写 html 与 body。
- **焦点环修复**：`--dsw-focus-ring-color` 和 `:focus-visible` 从 1px `#FFFA00`（浅色纸底上 1.07:1）改成
  2px `var(--ef-focus)`（light `#100D09`，18.39:1；dark `#FFFA00`），dock row 的 focus 也统一。
  `--dsw-focus-ring-width` 1px→2px。
- **动效收束（1→1）**：从样式组装里拿掉 `EF130_CSS`，删掉 click ping + send sweep 的 JS 监听与节点创建，
  pointermove 只写聚光位置 / `data-ef-pointer`。只留 **pointer spotlight**：light 用 accent-deep 28% 的 380px radial，
  移动时出现，停 1.8s 淡出（opacity 0.22s）；dark 仍用 7% brand 光（不淡化）。准星、编号视差不再存在。
  这样正文静止时没有动画/光斑。
- **层级回调**：light 的 border-l1 从 3.90→3.24（`#9A8874` 暖灰），border-l3 3.72，border-l4 2.08；
  input/textarea/select/[contenteditable] 的 border 用 border-l2 6.19；键盘焦点用墨色 2px。
  装饰细线不再和控件描边同为 3.9:1 的重线。
- QA：塔台（第三方）的 10px「当前」chip 把 brand 当文字色（#F26B1D / 纸 ≈2.89:1），light 下用
  `accent-deep #9A3600` 覆盖为可读深橙（约 6.2:1）。
- 验证：`window.__DSH_ENDFIELD_APPLIED__==='1.5.0'`；getComputedStyle(body): bg #FFF8EF, accent #F26B1D,
  ink #100D09, l1 #9A8874; pointermove → data-ef-pointer=live, glow opacity 1；1.8s 后 → null/0;
  `.ef-click-ping/.ef-send-sweep` 0 个，reticle `::after` content none。
  截图 `_ef_shots/theme_v150_light_nopointer.webp` 与 `_ef_shots/theme_v150_light_pointer_glow.webp`。
  回退点 `history/1.4.0.js`。

## 1.4.0 — 2026-12-16（HIGH-CONTRAST LIGHT：把浅色灰阶拉开）

依据 WCAG 2.2 对比度要求：正文 4.5:1、大字 3:1（1.4.3），非文字 UI 边界 3:1（1.4.11）。
官方终末地配色本来就是「近白纸 + 近黑墨 + 信号黄」；这一版不改色相，只把灰阶拉宽。

- **修掉 1.2.0 的作用域 bug**：TOKEN_CSS 的 LIGHT 同时写在 `html` 和 `body`，1.2.0 的“浅色加深”只写 `html`，
  `body` 自己的旧值把它盖掉（实测 body secondary 仍是 #565650，不是 #4C4C46）。1.4.0 的 `EF140_CSS` 同时命中
  `html[data-dsh-endfield][data-ds-theme-source="light"]` 和它下面的 `body`；删掉 1.2.0 那段 html-only override。
- **纸 / 面板**：bg-base `#F4F4F2 → #FBFBF7`；layer-2 `#EDEDE9 → #E3E3DA`；layer-3 `#E7E7E1 → #D6D6CB`；
  sidebar `#EDEDE7 → #E8E8DF`。白纸更白，面板之间分得开。
- **墨**：primary `#161616 → #080807`（对纸 16.43→19.31:1）；secondary `#565650 → #33332D`（6.71→12.25）；
  tertiary `#6C6C64 → #494941`（4.81→8.75）；caption `#707068 → #56564D`（4.53→7.14，之前刚够 AA）。
- **线**：border-l1 `#D9D9D3 → #7F7F74`（对纸 1.29→3.90，过 3:1）；border-l2 `#C2C2BA → #6F6F64`（1.63→4.90）；
  border-l3 `#D2D2CA → #7B7B70`；border-l4 `#DDDDD6 → #B3B3A8`。
- **状态色过 AA**：error `#C0281F → #9E1B12`；success `#1E7A4D → #0E5E33`；warn `#A8730A → #7A4C00`；
  idle `#8A8A82 → #5F5F55`；business `#A8A400 → #665E00`（2.39→6.39）。deep-diving `#6B5D00 → #5A4E00`。
  dimmed `#B9B9B0 → #89897E`（仍是禁用色但不再几乎不可见）。
- 深色不动；品牌黄 `#FFFA00` 不动（继续只能做底色 + 墨字）。无新增动画。
- 验证：`window.__DSH_ENDFIELD_APPLIED__==='1.4.0'`；浅色 reload 后 html 与 body 的 secondary 都是 `#33332D`；
  `bg-base=#FBFBF7`、`border-l1=#7F7F74`；截图 `_ef_shots/theme_v140_light_contrast.webp`。回退点 `history/1.3.0.js`。

## 1.3.0 — 2026-12-15（LIVE PILOT：4 个新的交互效果）

- **指针四角瞄准框**：`.ef-glow::after` 四个 8px 黄色角标 + 中心 2px 方点，跟着 `--ef-mx/--ef-my` 走；
  `data-ef-cursor="live"` 时 0.9 不透明，停止移动 1.8s 后淡出（light 用深金 `#8D8200` 保证白底可见）。
- **指针聚光加强**：320px→380px，light 5%→12%（深色 7%），不再是看不见的微光；
- **巨型标签编号视差**：pointermove 更新 `--ef-nx/--ef-ny`（-1..1），01/02/03 字平移 ±12 / ±9px，0.28s snap。
- **点击扫描环**：捕获 click，在 `button / tab / a / treeitem / option / menuitem` 的点击位置生成 18px 方环
  `.ef-click-ping`（45° 旋转，.3→3.8 倍，.46s cubic(.16,1,.3,1) 后消失，520ms 清）；light 用深金 2px。
- **发送光脉冲**：点击 composer 的 primary 或在其内按 Enter（非 Shift/非输入法）→ 底部 140px 黄色渐变
  `.ef-send-sweep` 从 +70px 升到 -180px，.55s mech 后消失；reduced-motion 下 CSS+JS 都跳过。
- 验证：`window.__DSH_ENDFIELD_APPLIED__==='1.3.0'`；合成 pointermove → `data-ef-cursor=live`、
  `::after opacity .9`、`--ef-nx=-.063`、`::before matrix(...,-.756,-.558)`；
  guarded primary click → `.ef-click-ping` + `.ef-send-sweep` 同时生成，animationName 正确；
  截图 `_ef_shots/theme_v130_fx_demo.webp`。回退点 `history/1.2.0.js`。

## 1.2.0 — 2026-12-15（右上水印终于完整：72px 干净实心字，让出 utilities；浅色主题加深）

反馈截图：右上角 ENDFIELD「显示不全，字母有很多重叠」；浅色主题太淡，右下角黄色 + 右边移动黄色特效几乎看不清。

- **水印裁切/重叠的数值原因**：header 是 `x280 y40 1427×77, overflow:hidden`；旧 ::after 是
  `font-size:96; line-height:.9; bottom:-26` → 字盒伸到 header 底外 26px 被切；宽度约 470，右边缘到 1681，
  盖到 `headerUtilities`（1559..1659 的三个按钮）。
- **修**：`font-size:72`, `line-height:.86`, **`right:214`**（字右缘 1493 < utilities 1559，留 66px）、
  `bottom:2`（线盒高 61.9，顶 ~53、底 115，全在 40..117 的 header 内）。
  从「空心 + 45° 斜纹」改成**实心淡色**（`-webkit-text-stroke:0`, `background-image:none`,
  `background-clip:border-box`）；light 墨 .095 / dark 黄 .13。字母不再被线纹和图标切碎。
- **浅色主题加深**：
  - 背景右上 halo `7% → 16%`，右下 124° 斜切面 `3.5% → 12%`、起点 74%→70%；
  - 右边移动黄色扫描 `.ef-hatch::after` 峰值 `26% → 62%` 黄；
  - 其它浅色：border-l1 `#D9D9D3→#CFCFC7`、border-l2 `#C2C2BA→#B7B7AE`、
    label-secondary `#565650→#4C4C46`、label-tertiary `#6C6C64→#5D5D55`。
- 实测 computed：border / secondary 新值生效，背景为 16% halo + 12% plane，扫描是 62% 黄；
  截图 `_ef_shots/theme_v120_light_header.png` / `theme_v120_light_full.webp`。回退点 `history/1.1.0.js`。

## 1.1.0 — 2026-12-15（清掉线噪声：不是换更多线，是换成「一块面 + 一个巨型真数字」）

反馈：背景斜线/圆线/各种线交叉在一起，很乱；不一定要用线，也可以参考其他平面设计。

**删掉的线层**（页面里同时叠了 5 套 repeating 纹理，还因为选择器命中 `an3WzG_body` / `an3WzG_composerSeat` 两层重复叠）：
- `:where(main,[role=log],…)` 的 repeating-radial 环 + repeating-linear 45° 斜纹 → `background-image:none`；
- `body` 的 22px 点阵（含 `body[data-ds-dark-theme]` 的更高 specific 版本）；
- 侧栏 `sidebarCol > div > div` 的 135° 斜线；
- `.ef-hatch` 的 45° 右边线带（保留 `.ef-hatch::after` 的缓慢扫描光）；
- `.ef-tick::after` 的左边刻度尺（直接 display:none）。

**换成非线条的平面构成**：
- 主区域（`[class*="an3WzG_body"]`）只留 1 个 `radial-gradient` 暖光（100% 0 右上，680×480，brand 7%→透明 68%）
  + 1 个 124° 的**大面积斜切面**（74%→100%，brand 3.5%），不再重复、不再有纹理。
- 在 186px 的左侧空栏里放一个 **148px / 900 的巨型当前标签编号**（`01`→`02`→`03`），
  `.ef-glow::before{content:attr(data-ef-no)}` + JS `MutationObserver` 监听 `aria-selected`，取自 `viewTabs` 的当前 tab index（真实数据）。
  位置 left 292 / top 142；dark opacity .09，light .095（Saira 宽体）。切到上下文时显示 02，编队时 03。
- 实测：`getComputedStyle(.ef-tick,'::after').display === 'none'`，`.ef-hatch` background none，
  body / main / composerSeat 都不再有 repeating background；重建后体感由 5 套线变成 2 个面层。
- 回退点 `history/1.0.2.js`。

## 1.0.2 — 2026-12-15（按官网页签改：右上斜切，而不是右下切角）

反馈：「参考一下其他标签页的图形，这个不合适」。翻回调研 `references_research.md` §3 的原话：
**「斜切和平行四边形：页签右上角斜切、立绘裁成倾斜条、`clip-path` 多边形色块」**——1.0.1 的右下切角不是官网的页签形状。

- 所有 tab 的 `clip-path` 从 `polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%)`
  改成 **右上 10px 切角**：`polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)`。
  文字离切角有 10px 上内边距 + 13px 右内边距，不压字。
- 保留 1.0.1 的 `gap:20px` 贴合、未选中 5% 灰底、hover 22% 黄、当前实黄（hover 仍实黄）。
- 验证：reload 后 `__DSH_ENDFIELD_APPLIED__='1.0.2'`，gap 20px，clip-path 为上面的 5 点 polygon；
  截图 `_ef_shots/theme_v102_tabs_crop.png`。回退点 `history/1.0.1.js`。

## 1.0.1 — 2026-12-15（标签页：所有状态同形斜切 + 连成一条）

反馈：hover 其他标签页时是矩形没有切角，只有点击后的当前页有切角；标签间有空隙 + 只切当前右下角不协调。

原因：1.0.0 的 `clip-path` 只写给 `[aria-selected="true"]`；app 的 tablist 是 `gap:32px` 且每个 tab 有 `margin:-10px` 横向负边距，
视觉上留下 12px 空隙；若直接把 gap 设 0，相邻 tab 会**重叠 20px**（实测 x 298..362、342..421、401..467）。修正：

- 给 `[role="tablist"] > [role="tab"]`（不分 aria-selected / hover）统一
  `clip-path:polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%)!important` 与 `padding-right:13px`；
  hover 只改背景，不改形状 → 悬停也立刻是切角。
- `[role="tablist"]{gap:20px!important}`：刚好抵消每个 tab 的 -10px 侧边距，三块会**相邻贴合**（无空隙、不重叠）。
- 未选中 tab 增加 5% label-primary 的底色（成块的灰色斜切块）；hover 仍是黄 22%，当前仍为实黄；
  当前页 hover 也显式保持 `#FFFA00`（避免旧 hover 规则把它压暗）。
- 验证：computed style 三个 tab 的 clipPath 都是同一个 polygon、tablist gap=20px；截图确认 01 对话 / 02 上下文 / 03 编队 连成一条且每块右下 9px 斜切；
  用 `!important` 模拟 hover 背景确认贴合斜切形状。回退点 `history/1.0.0.js`。
- 另修：之前 PowerShell 写入的 CSS 带 UTF-8 BOM，合并进 client 后每块**第一条规则**的 selector 前有 U+FEFF
  （EF100 的 header 斜纹字、EF101 的 gap20 都曾失效）。已清掉 client.js 里 3 个 BOM；重载后
  gap=20、三块 tab x 依次 298..363 / 363..442 / 442..507 刚好相接，header 斜纹字也恢复生效。

## 1.0.0 — 2026-12-15（TERMINAL REDESIGN：一次改 6 处，不是一处）

用户说「你就改了一个」；这一版把「可见部分」整体重画，仍然是纯 CSS/JS 观测、不改 App 行为：

1. **页眉字标**：78px 实心淡黄 `ENDFIELD` → **96px 空心中空字**，1.3px 黄描边（浅色墨描边）+
   45° 斜纹裁进字形（`repeating-linear-gradient` + `-webkit-background-clip:text`），来自官网的「超大英文字用斜纹裁进字形」。
2. **左上角 `// ENDFIELD`**：从 9px 灰字升级为 **黄块墨字标签**（padding 3px 6px、800 字重）——与游戏里「黄 block + 墨字」一致。
3. **用户气泡**：`REQ // USER INPUT` 从淡字变 **黄底墨字立标**（inline-flex 18px 高）；气泡右下加 18×18 **黄色 L 角撑**；
   底色从 brand 9% → 7% + 边线保持 layer-1，不再反色（0.60 的结论不变）。
4. **Composer**：右上角 **26px 黄色直角三角**（clip-path）压边；眉标改成中英成对 **`// 指令输入 / COMMAND INPUT`**。
5. **侧栏**：`panelEntry` 编号 8px/30% → **10px/800/50%**；`新会话` 主按钮变 **黄底墨字**（此前是暗底描边），
   点下去仍是原来的动作；hover 黄擦入保留。
6. **当前 tab**：`clip-path` 右下 10px 斜切，padding-right 12px；tab 文字不触边。

验证：真机注入 0.64 layer → 深/浅截图 → merge 为 **1.0.0** → reload。`__DSH_ENDFIELD_APPLIED__='1.0.0'`；
`node --check` 通过。回退点 `history/0.63.0.js`。

## 0.63.0 — 2026-12-15（看完 38 支视频后回头重做：Saira / 黄板 00 / 竖排 ENDFIELD / 黄擦入）

调研全部记在 `docs/RESEARCH-2026-12-15.md`：28 个搜索词 → 344 候选 → **38 支视频**；逐支下载 B 站官方
videoshot 故事板（10×10 格），每支取 6 个时间点 = **228 帧**，做带时间码的 contact sheet 全部看过
（`_ef_shots/research/sheets/<BV>.jpg`）；另读 hhikr/endfield-ui-skill 的 research/rules/tokens/motion 文档与 6 张样张、
ccdr4gon/endfield_menu README。

- **找回 Saira**：仓库里早有 `fonts/saira-latin.woff2`，但 client 里从未出现 `@font-face`，`--ef-latin` 还把
  Bahnschrift 写在 Saira 前面 → 浏览器从未加载过 Saira。0.63 把 woff2 转 data-URI 的 `@font-face`
  （family `EF Saira`，font-stretch:125%，weight 100-900，swap）放进 `EF63_CSS`，`--ef-latin` 排第一。
  实测 `document.fonts.check('16px "EF Saira"')===true`；16px/700 `ENDFIELD` 宽度 78.40 vs Bahnschrift 73.85（+6%）。
- **黄色 00 斜切板**：会话封面右上的 `00` 从空心描边改成 **实心墨色数字放在斜切黄板** 上
  （`clip-path:polygon(14% 0,100% 0,100% 100%,0 100%)`，宽 200；整体比 0.62 抬高 60px，不与「探索未至之境」相接）。
  对应游戏角色页的黄色斜板 + 巨大数字。
- **竖排大字 ENDFIELD**：HUD `.ef-rail` 8px 文案 → **30px/900 竖排 `ENDFIELD`**（light 墨 16%、dark 白 9%），
  对应角色培养页右侧的巨字。原来的小字竖排 `INDUSTRIAL EDITORIAL` 被替换（顶栏还有标语）。
- **侧栏黄擦入**：`panelEntry:hover` 的 `linear-gradient` 黄底 `background-size:0→100%`，280ms mech；
  hover 时 parent 与子元素一起变墨色，编号 `::after` 变 100% 不透明。来自 motion 文档的「黄色擦入」。
- 验证：真机热注入 → 截图深浅封面对比 → merge → reload；回退 `history/0.62.0.js`。

## 0.62.0 — 2026-12-15（海报复兴：新会话封面 + 实时时钟 + 指针辉光 + 动效群）

- **新会话海报**：`WOwLGG_titleGroup` 标题 32px → **68px / 800**，`.5s` 自左 `clip-path` 划入；
  headline 前插入 `// NEW SESSION / ENDFIELD TERMINAL` 眉标；`预览版` 徽标改黄块墨字；右上 `00` 128px 空心描边
  (`-webkit-text-stroke:1px border-l2`)。`prefers-reduced-motion` 关闭划入。
- **实时时钟**：`.ef-hud::after` 用 `attr(data-ef-clock)` 拼出 `INDUSTRIAL EDITORIAL // DEEPSEEK HARNESS // 2026.12.15  22:02:13`，
  JS 每秒刷新（卸载时 clearInterval）。
- **指针辉光**：`.ef-glow` 320px 半径 `brand 5%` 径向光斑，passive pointermove 写 `--ef-mx/--ef-my`。
- **右侧线带扫描**：`.ef-hatch::after` 160px 琥珀渐变带 6.8s linear infinite 向下扫。
- **滚动视差**：`updateEfScrollProgress` 同步 `--ef-scroll`（0..1），header 水印 `translateX(ratio*26px)`。
- **换肤大字**：`.ef-theme-wipe::after` 中央 `ENDFIELD`（16vw/900）0.46s 闪显，和黄色扫带同帧。
- 验证：reload 后 `__DSH_ENDFIELD_APPLIED__='0.62.0'`，`data-ef-clock` 在跳秒，`.ef-glow` 存在；截图见 hero 巨题/`00`/扫描带/辉光。
  回退点 `history/0.61.0.js`。

## 0.61.0 — 2026-12-15（更多平面设计 + 更多动画）

- **平面设计**：
  - Composer `_card` → 1px 边 + 3px 墨左条（border-image 拼直角）、`bg-layer-1` 底、`box-sizing:border-box`；
    `::before` 眉标 `// COMMAND INPUT`（9px / .2em），`:focus-within` 内描边。
  - 侧栏 `panelEntry` 用 CSS counter 编号 **01–07**（8px 宽体数字，右侧 opacity .30）。
  - HUD 新增 `.ef-rail` 右侧竖排铭文 `ENDFIELD INDUSTRIES // INDUSTRIAL EDITORIAL`（vertical-rl 8px/.34em）。
  - `.ef-tick::after`：主区左界 6px 宽刻度尺（1px/12px 节距）。
- **动画**：
  - `.ef-progress` 顶部 2px 滚动进度线：document 捕获 scroll，按 `_scrollBody.scrollTop / (scrollHeight-clientHeight)` 设 `scaleX`，
    .09s linear；浅色墨 / 深色黄。实测 top=1000 → scaleX(0.1899)。
  - 新 `_flowItem` 走 MutationObserver → `.ef-enter`（.26s translateY 7px + 淡入）；520ms 后摘类，初始项进 WeakSet 不播；
    用假 flowItem 验证：加类 → 摘类。
  - 首次 paint 300ms 后补一次同一扫光（bootWiped 守卫）；reduced-motion 跳过。
  - `[role=tab]` 背景/颜色 .16s 过渡、按下 translateY(1px)。
- 验证：reload 后 `__DSH_ENDFIELD_APPLIED__='0.61.0'`；hud rail/progress 都在；`node --check`、括号平衡通过。
- 回退点 `history/0.60.0.js`。

## 0.60.0 — 2026-12-15（按反馈修：侧栏 hover 变白 / 气泡反色 / 浅色黑刊头 + 主题切换扫光）

反馈四件事，逐条修 + 实测：

1. **浅色下侧栏平时黑、鼠标一进就白** — 根因：0.59 把暗色令牌挂在 `quietBars` 上，而 App 的 SidebarRoot 在 pointerInside 时
   会摘掉 `quietBars`（`!pointerInside && quietBars`）。→ 改挂到始终存在的 `[class*="sidebarCol"]` 结构上；
   并且暗色 command rail **只在 `data-ds-theme-source="dark"` 生效**。实测派发 pointermove 后 quietBars true→false，
   背景保持 rgb(237,237,231)（浅色）/ #101110（深色）。
2. **对话框（用户气泡）和主题反色** — 0.59 用 label-primary 做底、bg-base 做字，于是浅色黑泡、深色白泡。
   改回同向：`color-mix(brand 9%, bg-layer-1)` 底 + label-primary 字 + 1px 边框 + 3px 黄左条。
   浅色 computed `color(srgb 1 .998 .91)` / #161616；深色暗橄榄底 / 米白字。
3. **浅色黑刊头突兀** — 暗色刊头/侧栏只在 dark；light 换回纸色刊头（bg-layer-1 白底）+ light 侧栏
   + 墨色 5.5% ENDFIELD 水印 + 2.2% 墨斜纹；HUD 角标在浅色下改墨色（黄字看不见）。
4. **动画** — 新增主题切换扫光：MutationObserver 盯 `data-ds-theme-source`，变一次生成 `.ef-theme-wipe`
   （46vw 黄色渐变带，.5s cubic-bezier(.7,0,.2,1) 扫过，700ms 删）；reduced-motion 跳过。
   发送按钮 hover 反相（黄→墨底黄字）+ 160ms 过渡。实测：切浅色后 `__wipeSeen=1`、
   computed `animationName: ef-theme-wipe / 0.5s`。
- 0.59.0 的 78px ENDFIELD 水印保留，light 下改 ink/5.5%；标题 22px `//` 保留。
- 验证：DevTools `location.reload()` 后 `window.__DSH_ENDFIELD_APPLIED__ === '0.60.0'`（var 加固生效）；浅/深切换实测；
  `node --check` 通过。回退点 `history/0.59.0.js`。

## 0.59.0 — 2026-12-15（工业编辑 · 全量视觉：黑命令栏侧栏 + 黑刊头 + 反色气泡）

看了图书馆与 B 站参考（BV142zkBbEL6 设计美学 / BV1SiJv6PEAX 菜单复刻 / BV18q826bE53 平面设计 / BV1Q3k2zzEiC 官网加载动画），
在真实运行中的 DSH 里用 DevTools Console + fetch 注入 CSS 逐屏试（`_ef_shots/ef-live.css`），定稿后写入 `EF59_CSS`（`ensureStyle` 追加）：

- **侧栏 → 常暗 command rail**（两套主题都暗）：`[class*="quietBars"]` 局部重设 `--dsw-alias-*` 令牌，
  `#101110` 底 + `#ECECE6` 字 + 右侧 `#2F2F2A` 竖线 + 极淡 45° 黄斜纹；选中行仍是黄块。
- **黑刊头**：`[data-slot="conversation.header"] > header` 局部深色令牌 + `#111110` 底；
  `[class*="_crumbCurrent"]` 标题 14→22px/800、前置 `//`；header `::after` 78px `ENDFIELD` 水印（8.5% 黄）；
  选项卡仍为黄块；标题行底部 1px 线。
- **用户消息 → 反色墨块**：`[class*="userStack"] > [class*="bubble"]` 用 `--dsw-alias-label-primary` 作底、
  `--dsw-alias-bg-base` 作字、左侧 3px `#FFFA00` 竖条；`::before` 眉标 `REQ // USER INPUT`（8px 宽体、.2em）。
  （试过 REQ 序号 counter：虚拟列表下计数不真实，撤掉，只留静态眉标。）
- **发送按钮** → 黄块墨字 `[data-slot="conversation.composer.bar"] [class*="_primary"]`（原为遗留品牌蓝）。
- **清掉残留蓝灰 token**（两套）：`label-tertiary/caption/dimmed/link/deep-diving/state-business/button-info/bg-layer-3/border-l3/l4/selected/label-primary-bluish`；
  正文 tertiary 从蓝灰 `rgb(129,133,140)` 换暖灰（浅 #6C6C64 4.81:1 / 深 #8E8E84 5.58:1），caption 浅 #707068 / 深 #828278，
  链接浅墨 / 深黄。
- **HUD 顶栏标语**：`.ef-hud::after` 居中 `INDUSTRIAL EDITORIAL // DEEPSEEK HARNESS`（9px/.28em/.55）。
- **加载加固**：顶层 `const __efModule` → `var __efModule`。DevTools Console 里能看到同一页面反复重评脚本时
  报 `Identifier '__efModule' has already been declared`（顶层 const 不可重声明，脚本根本没走到 boot 守卫）；
  var 允许重声明，`window.__DSH_ENDFIELD_REGISTERED__` 的短路守卫恢复生效。
- 验证：真实运行 app（1280×822）里逐段截图校过（浅/深都切了），`node --check` 通过，CSS 花括号平衡。
- 版本串 → 0.59.0；回退点 `history/0.58.0.js`。

## 0.58.0 — 2026-12-15（工业平面构成增补：把失败块做成「故障工单」）

用户要「多加点工业平面构成」。只在既有 `turnError*` DOM 上叠 CSS，不改 JS、不改结构：

- StateDot 不再藏掉，改造成 **26×26 状态色方块 + 纸色 `!`**（方形、直角）——点/面锚点；
  warning 时仍自动用 warn 色；app 自带圆点 `::after` 关掉。
- 顶部 4px **标尺刻度**：1px 线、12px 节距（`repeating-linear-gradient`），约 7 成透明；
- 眉标 `// FAULT RECORD`（warning → `// OUTPUT LIMIT`）：9px 宽体、大写、字距 .2em；
- 右下 **64px 大字号水印** `ERROR` / `LIMIT`（7.5% 状态色，`z-index:-1` 压字后）——尺度对比；
- 错误码标签前加 5px 状态色方块（点 element）；grid 改 `26px minmax(0,1fr) auto`。
- 验证：`err_v4_dark.png` / `err_v4_light.png` / `err_v4_narrow.png`（760px 窄宽无横向溢出）；
  `node --check` 通过。回退点 `history/0.57.0.js`。

## 0.57.0 — 2026-12-15（运行失败提示牌 v2：回查桌面「图书馆」后，按语义状态色 + PRTS Message 语法改）

重读 `C:\Users\www17\Desktop\图书馆` 的两份设计参考：
- `endfield-official-design-language.md`「语义状态色——不参与配色切换：错误就该是红的」；
- `prts-decoration.md`「一侧粗色条 + 1px 细边框」直接写 border 会在粗细相接处切出 45° 小斜角，
  标准做法用 `border-image`；PRTS `.ak-message--stripes` 的危险提示是「同色浅底 + 45° 斜纹」+ 左侧状态条。

- **语义回归**：`turnErrorTitle` 旗块从品牌黄改为 `--dsw-alias-state-error-primary`（深 #FF6A5C / 浅 #C0281F），
  字用 `--dsw-alias-bg-base`（深 #141413 / 浅 #F4F4F2）→ 6.56:1 / 5.35:1，均过 AA；
  warning 的 `maxTokensTitle` 仍走品牌黄（0.56 的旗），错误红 / 警告黄不再混用。
- `.turnErrorRow`：左侧 3px 色条改用
  `border-image: linear-gradient(to right, var(--ef-fault) 3px, border-l2 3px) 1 1 1 3`，严格直角；
  底色 `color-mix(fault 6%, bg-layer-1)` + `repeating-linear-gradient(-45deg, … 7% / 8–9px)` 极淡危险斜纹；
  自定义属性 `--ef-fault` 区分状态（`:has([class*="maxTokensTitle"])` → warn）。
- 保留 0.56 的墨线外框、隐藏圆点、黄旗/红旗的 0.28s 擦入、代码标签。正文对比：深 5.75:1 / 浅 6.71:1。
- 截图：`_ef_shots/err_v3_dark.png` / `err_v3_light.png`（harness 同 0.56 页，未改 DOM）；`node --check` 通过。
- 版本串 → 0.57.0；回退点 `history/0.56.0.js`。

## 0.56.0 — 2026-12-15（运行失败提示牌：按真实 DOM 重写，删掉误伤六层的 `[class*="rror"]`）

用户截图里的「本轮运行失败」被画成六道红杠（`| ▮—| | 本轮运行失败 | …`）：
0.51.0 的 `[class*="rror"]{border-left + padding-left}` 把 `.turnErrorRow` 的**每一层**都命中了
（Row / Dot / Copy / Title / Message / Code 六个 class 都含 `Error`），六层各自再多一条左边框 + 左内边距。

- 删掉 `[class*="rror"]` 一刀切，保留 `[role="alert"]` 的 3px 状态条（普通 alert 对照仍正常）。
- 按 app.asar（MessageItem）里真实的**后缀类名**重写为一张 EF 提示牌：
  - `.turnErrorRow`：1px 发丝边框 + 左侧 3px 墨条 + `bg-layer-1` 底、直角无阴影，内边距 8/10/9/12，
    `grid-template-columns:minmax(0,1fr) auto`（原来的 10px 圆点列不再占位）；
  - 隐藏默认红点 `turnErrorDot`（aria-hidden 的装饰）；正文仍走 `label-secondary`；
  - `turnErrorTitle` / `maxTokensTitle` → 荧光黄小旗（黄底墨字），`::before` 0.28s 从左擦入，
    `prefers-reduced-motion` 时不动；不再用红色（endfield-ui：失败用黄块墨线，「红色只给删除」）；
  - `turnErrorCode` → 10px 等宽代码标签贴右，边框降为 border-l2；
  - 同一 `.turnErrorRow` 的 `TurnMaxTokensItem`（`maxTokensTitle`）一并覆盖——它原来也被误伤成红杠。
- 验证：新建 `_ef_shots/error_harness.html`（真实哈希类名 + StateDot / MessageItem CSS 原样搬入，深/浅两套）。
  `err_before_dark.png` 复现用户截图；`err_after_dark.png` / `err_after_light.png` 为改后。`node --check` 通过。
- 版本串 `0.49.0` → `0.56.0`（APPLIED / console 两处）。回退点 `history/0.55.0.js`。

## 0.55.0 — 2026-12-12（方案 A 落地：只切我们自己的节点）
用户选定 A。范围严格限定在插件自建节点，**不碰 App 内部类名**：

- `.ef-dock-panel` → 四角 10px `clip-path` 斜切 + `filter: drop-shadow(0 0 .7px)` 双层描边
  （drop-shadow 法：切角会把 border 裁掉，所以描边改用“投影成线”，不改 DOM 结构）
- `.ef-dock`（右下 EF 按钮）→ 同 0.7px 描边
- `prefers-contrast: more` → 关掉 clip-path、退回 1px 直角边框（会裁内容的降级方案）

验证：harness 自动点开面板截图 `_ef_shots/b11_dock.png`——面板四角斜切、芯片切角、描边清晰、文字未被裁。
`node --check` 通过；回退点 `history/0.54.0.js`。

## 0.54.0 — 2026-12-12（空态/错误态：猜测版）
用户选了「先猜一版，看不见就当没做」。只做不会破布局的两件事：

- 空态容器（`[class*="empty" i]` / `[class*="welcome" i]` / `[data-testid*="empty" i]`）：
  叠 3% 墨的 45° 极淡斜纹 + `border-radius:0`。**不改 padding / 不改盒子尺寸**，猜错只是看不见。
- 错误横幅（`[class*="error" i][role="alert"]` / `*errorBanner*`）：左侧 3px 状态红条 + 10px 内边距。

验证：harness 注入 `<div class="empty-state">` 模拟容器，斜纹可见且不压字（`_ef_shots/b9_empty.png`）。
仍未命中真机 → 需要真实 DOM 的 class（右键检查 → 复制那一行）。
回退点 `history/0.53.0.js`。

## 0.53.0 — 2026-12-12（EF 芯片的悬停/按下/键盘焦点）
队列第 ① 项，只碰我们自己的 `.ef-row` / `.ef-dock-btn`，不猜 App 内部类名：

- `.ef-row:hover` → 内嵌 1px 发丝描边（`inset 0 0 0 1px currentColor 42%`），不加阴影、不变形
- `.ef-row:active` / `.ef-dock-btn:active` → `translateY(1px)` 的机械位移（不缩放）
- `.ef-dock-btn:hover` → 荧光黄 16% 底
- 两者 `:focus-visible` → 2px 荧光黄描边 + 2px 外扩（键盘可达性的硬要求）
- 过渡统一 120ms linear；`prefers-reduced-motion: reduce` 时全部关掉

验证：`node --check` 通过；harness 渲染确认芯片无回归（`_ef_shots/b8_chips.png`）。
悬停/按下只能真机手感确认。回退点 `history/0.52.1.js`。

## 0.52.1 — 2026-12-12（修 0.52.0「看不到纹理」）
0.52.0 在真机上完全看不到纹理，两个原因都找到了：

1. **选择器太窄**：只写了 `main / [role=log] / [data-conversation-region="transcript"]`，而 DSH 的消息区不一定命中这三者。
   → 扩成 `:where(main,[role="log"],[data-conversation-region],[class*="transcript"],[class*="essageList"],[class*="essage-list"])`，
   其中 `[data-conversation-region]` 是**属性存在**匹配，不依赖具体取值。
2. **`background-image` 被简写重置**：App 用 `background:`（简写）设底色时会把 `background-image` 一起重置成 none，
   而我们这条规则特异性为 0，输给它。
   → 给 `background-image` 加 `!important`（`!important` 可以压过**行内**的非 important 简写）。

- 新增复现页：harness 里加了一个 `data-conversation-region="transcript"` + 行内 `background:#ffffff` 的探针块，
  改前纹理不出现、改后出现（`_ef_shots/b7b_crop.png`）。
- `node --check` 通过；回退点 `history/0.52.0.js`

## 0.52.0 — 2026-12-12（对话区纸面纹理）
按 skill `assets/endfield.css` 的做法，把「纸 + 等高线 + 斜纹」搬到对话区，只叠纹理、不改底色。

- 选择器用 `:where(main,[role="log"],[data-conversation-region="transcript"])`——特异性为 0，
  App 自己的样式随时能覆盖，不会像之前指纹类名那样一改就打架。
- 纹理两层：右上角为圆心的**等高线环**（`repeating-radial-gradient`，25px 间距、1px 线、5.5% 墨色，
  900×900 不重复）+ 全幅 **-45° 斜纹**（5/6.5px、2.8% 墨色）。
- 深色主题改用浅线（7% / 3.5%），沿用 `--ef-ring` / `--ef-hatch2` 两个变量。
- 验证：harness `_ef_shots/b6_crop.png`（`b6_light.png` 裁切）——环与斜纹可见但不抢字。
- 回退点：`history/0.51.0.js`

## 0.51.0 — 2026-12-12（不依赖 DOM 的排版补齐）
- `[role="alert"] / [class*="rror"]`：左侧 **3px 状态色条** + 左内边距 10px，直角、无阴影（与代码块同语法）。
- 行内 `code`：等宽 + 6% 灰底、直角；深色主题改 10% 浅底（`html[data-ds-theme-source="dark"]`）。
- `kbd`：1px 边框 + 2px 下边、直角、面板底色，作为按键帽。
- `hr`：1px 发丝线、上下 18px。
- `li::marker` 走次要色，避免列表点比正文更抢眼。
- 验证：harness 加入样张（`_ef_shots/b5c.png`）——色条/行内码/按键/分割线/列表全部按预期渲染；`node --check` 通过。
- 回退点：`history/0.50.0.js`

## 0.50.0 — 2026-12-11（排版阶梯 + 拉丁字体）
- 新增字号阶梯令牌：`--ef-fs-xs 11px / sm 12px / md 16px / lg 21px / xl 28px`（比值 1.33），中文 12px 下限。
- 拉丁/数字统一走 `--ef-latin`：`Bahnschrift, Bahnschrift SemiCondensed, Saira, Segoe UI Variable Text`；
  `//` 角标 11px/.18em、tab 编号 10px、时间戳 11px + `tnum`、侧栏区块标题 11px/.14em。
- 数字全部启用 `font-feature-settings:'tnum' 1`，避免时间戳跳动。
- **自托管 Saira 未落地**：latin 子集 woff2（25.7KB）已下载到 `fonts/saira-latin.woff2`，
  但以 base64 `@font-face` 内联后在无头 Edge 探针里 `document.fonts.check` 为 false、实际回退到 serif，
  判定为 data-URI 字体在 `dsh-app://` 下不可靠，遂回退到系统宽体栈（Bahnschrift 在 Win10+ 必带）。
  后续若要真自托管，需要走 bundle 静态资源路由，而不是内联。
- `node --check` 通过；harness 渲染 `_ef_shots/b4_light2.png` 正常。
- 回退点：`history/0.49.0.js`

## 0.49.0 — 2026-12-11（分批回放 · 第 3 批：加载加固）
针对 0.46.0 的故障模式（entry 停在 `loading`、页面无 bundle 请求）做根治。

- 顶层不再裸调 `window.__ModuleLoader__.load(...)`：改为 `const __efModule = {...}` + `bootEndfield(attempt)` 引导器。
- 装载器缺失时每 250ms 重试、最多 40 次（10s）；装载器迟到也能注册上。
- 注册幂等：`window.__DSH_ENDFIELD_REGISTERED__` 防重复；抛错时复位并 `console.error` 带堆栈，不再静默。
- 可观测：应用成功时写 `window.__DSH_ENDFIELD_APPLIED__ = '0.49.0'`，控制台固定输出 `module registered (v0.49.0)`。
- 去掉文件头 BOM（之前 `cat -A` 可见 BOM+空行，个别打包器会当语法错误）。
- 验证：`_ef_shots/retry_harness.html` 模拟"先删掉装载器、400ms 后再给"，结果 `LOAD called id=@local/dsh-endfield-theme / registered=yes`；常规 harness 渲染不变。
- 回退点：`history/0.48.0.js`

## 0.48.0 — 2026-12-11（分批回放 · 第 2 批：装饰层搬进 .ef-hud）
0.46.0 崩过一次，怀疑点就是这个结构性改动，所以单独一版、单独验。

- 五处装饰从 App 的伪元素迁到自建层 `<div class="ef-hud" data-ef-hud aria-hidden>`，子节点四个 `<i>`：`ef-tick`（四角裁切）、`ef-brackets`（左两角括号）、`ef-hatch`（右侧 45° 带）、`ef-bar`（顶部三色条）；角标文案仍在 `.ef-hud::before`。
- 现在 `body::before/::after` 与 `html::before` 上**一条主题规则都没有**（grep 计数 0），不再与 App 自己的伪元素抢层。
- 修掉两个过约束导致的定位错误：`.ef-hatch` 补 `left:auto;bottom:auto`、`.ef-bar` 补 `bottom:auto`（原先 `inset:0` 让 56px 的斜线带跑到左边、顶部条被拉高）。
- `ensureHud()` 在 `paint()` 里 try/catch 包裹，失败只 warn、不影响 token 注入；`removeHud()` 挂在 `unpaint()`。
- 版本串 -> v0.48.0；`node --check` 通过；harness 双主题 `_ef_shots/b2_light2.png` / `b2_dark2.png`（深色底/芯片仍为 mock 缺 token 的假象）。
- 回退点：`history/0.47.0.js`

## 0.47.0 — 2026-12-11（分批回放 · 第 1 批：纯清理）
在第 1 批里只做"等价改写 + 去重 + 补漏"，装饰仍在伪元素上，不碰 DOM 结构。

- 扫描线收敛为一份：删掉 0.42.1~0.42.4 四段互相覆盖的定义，只留 0.42.5（头亮尾淡、含宽度关键帧）。
- 删掉 0.39.0 遗留的旧扫描线规则（含 `mix-blend-mode:screen` 与 `opacity:0`）——它在 0.42.5 之后出现，实际把基础渐变换回了旧值，**浅色主题下因此看不见扫描线**。
- `::selection` / `:focus-visible` 各保留一份（带 `!important` 的那份），删掉 0.38.0 的重复规则。
- `bootGuard` 的 `visibilitychange` 只绑一次（新增 `visibilityBound` 标志），避免每次开关累积监听。
- 787 → 737 行；`node --check` 通过；harness 双主题渲染通过（浅色截图 `_ef_shots/b1_light.png`、深色 `b1_dark.png`）。
- 回退点：`history/0.45.1.js`（= 0.45.0 原始可运行版）

## 0.45.1 — 2026-12-11（回退版）
0.46.0 在真机重启后客户端入口停在 `loading`（`web boot: warning: 1 entry did not activate … loading`），页面从未发出本插件的 bundle 请求，DOM 里无 style/script。

- `client.js` 回滚为 0.45.0（最后一个确认可用的版本），实现原样不动。
- 0.46.0 的代码与重构说明保留在 `history/0.46.0.js` 与 `CHANGELOG.md` 的 0.46.0 条目，供后续离线二分。
- 已知差异待查：0.46.0 把 `body::before/::after` 装饰改成 `.ef-hud` DOM 层；其余为等价改写。

## 0.46.0 — 2026-12-11
全量重构（无新增视觉特性，行为等价、实现收敛）。

- 结构：单文件 786 → 677 行；CSS 由散落 7 段合并为 PALETTE / SURFACE / EF_VARS / tokenRules / 分区 CSS。
- 修掉的真实缺陷：
  1. `body::before`、`body::after` 被两组特性抢占，顶部三色条实际只有 56px 宽；装饰层改为自建 `.ef-hud`（pointer-events:none），不再抢 App 伪元素。
  2. `.ef-dead-composer/.ef-dead-dialog` 死规则 9 条 → 删除。
  3. 扫描线 5 层重复定义（含残留 mix-blend-mode:screen、互相覆盖的 @keyframes）→ 只留 0.43.4 那一版。
  4. `::selection` / `:focus-visible` 三重定义 → 各留一份。
  5. JS 泄漏：每次 setEnabled 新增 5 个定时器 + 1 个 visibilitychange、dock 监听不移除 → 改为幂等 ensure* + 成对 paint/unpaint + dockCleanup。
  6. `SURFACE` 值用 'k:v' 字符串 split(':') 解析（值含冒号会炸）→ 改为对象 + declare()。
  7. 主题切换不再手写 data-ds-theme-source/body 属性，改调 theme.setTheme()，MutationObserver 只做状态同步。
  8. 版本串 v0.18.1 → v0.46.0；首屏 5 次 bootGuard 兜底。
- 回退点：`history/0.45.0.js`
| 版本 | 变更 | 风险 |
|---|---|---|
| 0.28.0 | 恢复：左上 `// ENDFIELD` 角标、左侧两条 HUD 角框、侧栏 `sectionLabel` 小标、`timeEnd` 等宽时间、消息发丝分割线 | 低（全部 pointer-events:none 或纯排版） |
| 0.27.2 | 关掉输入框切角（`.ef-dead-composer` 墓碑），急救输入栏按钮 | — |
| 0.27.1 | 删除 0.18.1–0.27.0 全部 CSS（5035 字符） | — |
| 0.17.0 | 弹窗/输入框切角真描边（三明治伪元素） | 输入框切角=永久禁区 |
禁改区：输入栏任何 clip-path / 伪元素覆盖；`[class*="title"]` 这类过宽选择器；全局按钮 clip-path。
回退：`cp history/<版本>.js client.js` 后重启。
| 0.29.0 | EF 浮层：面板 1px 墨边、三颗按钮改成 5px 切角芯片（`clip-path` 只作用在自家 DOM） | 低 |
| 0.29.1 | 芯片文字可读（不再强制透明底）；浅色/深色直接写 data-ds-theme-source 兜底，防"自动切回深色" | 低 |
| 0.29.2 | 选中芯片补 `color:#161616`（黄底白字看不见） | 低 |
| 0.30.0 | 标签编号：`position:absolute` 的 `::after` 计数器，不参与排版（上次压坏是因为用了流内 `::before`） | 中低：`[role=tab]` 加了 `position:relative` |
| 0.30.1 | 标签编号挪到右上角并加 `z-index:2`（选中页的 01 被标题盖住） | 低 |
| 0.30.2 | 编号下移 4px；尝试让选中标签去掉自带蓝色指示线（`::before`/box-shadow 归零） | 中低：若 App 用子元素画线则无效 |
| 0.30.3 | 依真实 DOM（无子元素/无伪元素指示线）改为清边框：选中标签 border/outline/background-clip 归零 | 中低 |
| 0.30.4 | 判定蓝线是 `pointer-events:none` 的图层：清 tablist 伪元素 + 隐藏 tablist 下"空的非 tab 子节点" | 中：`:has` 依赖 Electron 新版 |
| 0.30.5 | 编号改为标签文字前的行内小字（`span::before`），彻底避开蓝线 | 低：会让标签文字右移约 14px |
| 0.30.6 | 不再追蓝线：给 tablist 顶部盖一条 5px 底色条（`::before`，z-index:5，pointer-events:none） | 低 |
| 0.31.0 | 侧栏当前会话：黄底方块 + 左侧 3px 墨条 + 悬停 14% 黄（按真实 `treeitem[data-row-key^=session:]` 写） | 低 |
| 0.31.1 | 分区小标右侧加 1px 发丝线（flex + `::after`），更像参考图的记录分隔 | 低：`sectionLabel` 改 flex |
| 0.32.0 | 消息脚注行：`[data-clock="end"]` 上方发丝线、时间等宽、按钮悬停黄 16% | 低 |
| 0.32.1 | 脚注规则加 `:has([class*=timeEnd])` 限定，只命中消息脚注，不再误伤输入栏 | 低 |
| 0.33.0 | 全局控件圆角归零（button/role=button/input/textarea/select），只改 radius | 低 |
| 0.33.1 | 回滚 0.33.0（全局 radius 归一）——输入栏/图片查看异常；内容=0.32.1 | — |
| 0.33.2 | 撤掉弹窗切角（`[role="dialog"]` → 死类）：疑似 clip-path + 透明底导致图片查看层看不见 | — |
| 0.34.0 | 正文排版：引用黄色竖条、`hr` 发丝线、表格 1px 墨边/表头淡底（只用语义标签） | 低 |
