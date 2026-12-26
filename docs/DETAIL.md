# Harness Editorial · Cold Forge（冷锻）· 1.11.0

一个 DSH Web UI 主题 bundle：冷钢蓝工作纸面、石墨命令栏、单一信号橙、Archivo 工业宽体、机械短动效。

## 1.11.0 停用开机 boot wipe

- 移除首次 `paint()` 的 300ms 后 `playThemeWipe()` 调用和 `bootWiped` 状态。打开 / 刷新页面不再扫光。
- 手动 `data-ds-theme-source` 切换仍触发 `playThemeWipe`（保留 .ef-theme-wipe CSS 与函数为自定义开机做准备）。

## 1.10.0 性能与 01 视差

- `.ef-light` 760×760 合成层承担指针光；全屏 `.ef-glow` 只留 01。
- pointer/scroll rAF 合帧；根变量改到 header/HUD 作用域；MutationObserver rAF 调度；hero 全页 query 仅在新增 hero 节点时。
- `scheduleRestyle` 不再删插 style 3 次；scope 240ms + diff 写 points。
- 1.3 的 `--ef-nx/--ef-ny` 01 视差恢复（±12/±9px，0.28s，idle 回中），01 在 light idle 重新可见。

## 1.9.0 细节修复与数据动效

- **扫描线随主题**：EF 面板、tab、pre 的 hover 扫描 line 不再用浅色硬编码 `rgba(201,180,0)`，统一 `rgba(var(--ef-accent-rgb),…)`。
- **侧栏编号 vs pin**：`.panelEntry::after` 在 hover 时 `right:34px`，pin 按钮保持右侧；数字仍显示。
- **tok/s 示波器**：`.hNGZaa_pill` 尾部的 SVG `.ef-scope`；从 `hNGZaa_label` 读实际 tok/s，按 `.V4vHZW_running` 判活，180ms 一次取 24 点。没数据时平线；reduced-motion 隐藏。
- **页眉 HARNESS cursor proximity**：`html[data-ef-pointer=live]` 时 watermark 用 `background-clip:text` 的 radial 橙色高光跟随指针；1.8s idle 移除；reduced-motion 不设置。
- 保持 1.8.0 的深色 Cold Forge、字里开窗、block wipe、pointer glow、click pulse。

## 1.8.0 新动效：字里开窗 + block wipe

- **字里开窗**：新会话英雄标题的入口动画。JS 把实时标题写到 `data-ef-title`，标题 `::after` 复制同字，由 `clip-path` 切出一条 signal-orange 横缝（字为 on-accent 墨色）。1.04s（延迟 .5s）开合；只有 `.WOwLGG_titleGroup` 存在时触发，对话正文没有这个类。
- **block wipe**：`// NEW SESSION / HARNESS EDITORIAL` 眉标由一块橙底从左扫入、再收走（.62s）。
- `prefers-reduced-motion: reduce` 下两者隐藏，标题与文案完整静止显示。

## 1.7.0 主色与 60-30-10

| 角色 | 占比 | 颜色 | 用在哪里 |
|---|---:|---|---|
| 主色：冷钢蓝 | 60% | `#E8EFF1`（layer-1 `#F7FAFB`、layer-2 `#D7E2E6`） | 工作纸面、面板、背景的浅钢色平面 |
| 辅助色：石墨黑 | 30% | `#0C171D` / 墨 `#0A151A`（hue 201） | 浅色主题的左侧命令栏、正文、边线；和主色同一冷侧 |
| 强调色：信号橙 | 10% 以内 | `#F26B1D`（hue 22） | 当前页签、新会话、发送、状态/焦点填充；只做填充 |

色轮关系：冷钢蓝和信号橙相差约 171°，按**互补配色**使用——冷色承担安静的大面积，橙色只作少量事件；
深橙 `#9A3600` 是同一橙色的 deep 形态，用于光晕、细线和强调文字。正文/纸张 15.9:1，墨/橙填充 6.08:1，deep/纸 6.22:1。

## 字体（单一 Latin 字族）

- **Archivo**（可变：wght 100–900，wdth 62–125）——页眉 80px / 800 / wdth 112% 的 `HARNESS`，巨型 `01`、theme wipe、`00` 用紧凑宽度，
  UI 与正文都用它；中文回退 Noto Sans SC / Microsoft YaHei UI。
- Latin 子集 data URI 内嵌，OFL 随 `fonts/Archivo-OFL.txt` 提供。1.6 的 Instrument Serif / Inter Tight 展示系统已撤下。

## 部件与动效

- 浅色顶部 `frame` 与 `conversation.header` 已统一到钢蓝页；左侧命令栏是 30% 石墨块，浅字 #E7F0F3 on #0C171D = 15.71:1。
- 鼠标跟随深橙聚光，停 1.8s 淡出；点击可交互元素的 18px 方环 `.ef-click-ping`（0.46s 放大淡出，520ms 清，reduced-motion 下跳过）。
- 键盘焦点 `#0A151A` 2px；border-l1 3.25:1，控件 border-l2 6.63:1；纯直角与切角，机械曲线。
- 启用后挂 `html[data-dsh-endfield]` 并按 `data-ds-theme-source` 覆盖 alias tokens；不改变 Host 行为。

## 安装

解压 `dsh-endfield-theme-1.11.0.zip`，在 DSH 插件页用「添加插件」选择 `dsh-endfield-theme/`，或在有 `plugin_manager` 的会话里 `install_bundle`（绝对路径）。启用即可，无需重启、无需 npm install。

## 限制

- 依赖 DSH 0.3.0-rc.2 的 DOM 选择器；DSH 大版本升级后可能需要适配。
- bundle 名 `@local/dsh-endfield-theme` 是兼容保留的本地 id；`private: true`。公开发布前需改名、去 private、补 repository。
- 1.8.0 起深色也换成同套冷钢蓝/石墨/信号橙；深色画布现在是 `#0C171D` + `#13252D` layer，不再是暖黑/黄。
