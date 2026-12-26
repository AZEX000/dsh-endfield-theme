# Harness Editorial for DeepSeek Harness

冷锻（Cold Forge）工业主题 for DeepSeek Harness Web UI，**v1.11.0**。
从早期 Endfield 试验演化而来：现在的可见字标是 **HARNESS / Harness Editorial**，内部 bundle id `@local/dsh-endfield-theme` 仅作兼容保留。

## 1.8.0 色彩：冷锻（Cold Forge）

- **60% 主色：冷钢蓝** `#E8EFF1`（hue 193）——整个工作纸面；面板 `#F7FAFB`、layer-2 `#D7E2E6`。
- **30% 辅助色：石墨黑** `#0C171D`（hue 201）——浅色主题左侧命令栏、正文墨色 `#0A151A` 与细线；和主色同属冷侧。
- **10% 强调色：信号橙** `#F26B1D`（hue 22）——和冷钢蓝在色轮上相差 171°，是近互补对顶。只做填充：当前 tab、新会话、发送、焦点标记。
  `accent-deep #9A3600` 是橙色在纸上的深色形态，只用于聚光、细线和强调文字，不铺底。
- **深色同套**：60% 石墨深钢 `#0C171D`（layer-1 `#13252D`）；30% 钢灰字 `#E7F0F3` / 结构线；≤10% 信号橙 `#FF7A2D`（on-accent `#0A151A` 7.11:1）。深色不再用原来的暖黑/黄。
- 详细角色、面积预算和对比度写在 `docs/PALETTE.md`。60 / 30 / 10 是面积配额，橙色只做小面积事件。

## 字体

**Archivo**（可变字体，wght 100–900、wdth 62–125）一个 Latin 字体族包办字体系统；中文回退 Noto Sans SC / Microsoft YaHei UI。
- 页眉 `HARNESS`：80px / 800 / wdth 112%
- 巨型 `01`、主题切换字、新会话 `00`：800，压缩宽度
- UI micro-label：大写、宽体 + 0.14–0.28em 字距
- 正文：Archivo / Noto Sans SC 常规字重

Latin 子集以 data URI 内嵌在 `client.js`，不需要装字体或构建；`fonts/` 里留着原 woff2 和 OFL 许可。

## 1.11.0 取消开机 boot wipe（自定义开机动画待做）

- 首次 paint 不再 `setTimeout(playThemeWipe, 300)`；删掉 `bootWiped` 守卫。**打开 / 刷新页面时不再播主题扫光。**
- 手动切换浅/深色时的 `.ef-theme-wipe` 扫光保留在 `ensureThemeWatch -> playThemeWipe`，CSS 同样保留，之后做自定义开机可以直接复用或替换。
- 页面加载后的 01 视差、pointer 光、tok/s scope 等 1.10.0 效果不变。
- QA：`docs/QA-1.11.0.md`。

## 1.10.0 性能优化 + 01 视差回归

- **指针灯光改用合成层**：新增 760×760 `.ef-light` 小画板，`transform: translate3d(...)` 由鼠标驱动；不再每帧重绘全屏 radial-gradient。`.ef-glow` 只保留巨型 `01` 的排版层（`background:none`），灯光淡出不再把 01 一起隐藏。
- **CSS 变量不再写到 root**：`--ef-gx/--ef-gy` 只写到 header，`--ef-scroll` 只写到 header，HUD 的 `--ef-mx/--ef-my/--ef-nx/--ef-ny` 只影响 8 个 HUD 子节点。原来在 22,271 节点的页面上改 root var 会全树 style invalidation。
- **pointer / scroll / observer 合帧**：pointermove 与 scroll 用 rAF 合并（原来每个事件都写 4–5 个 var）；`efTabNoWatch` 改成 rAF 调度；hero title 只在初始和新增 `.WOwLGG_titleGroup` 节点时查询，不再在每次聊天流式 mutation 时全页 query。
- **少做重复样式工作**：`scheduleRestyle` 不再每次 paint 把 style 元素删掉重插 3 次；只在进行中样式丢失时补回。scope 间隔 180→240ms，折线未变时不写 points，缓存 label。
- **恢复 1.3 的 01 视差**：`--ef-nx/--ef-ny` 重新写入；指针 live 时 `.ef-glow::before` `translate3d(nx*12px, ny*9px,0)`，`.28s cubic-bezier(.16,1,.3,1)`，停 1.8s 回到中心。idle 时 01 仍然可见（此前 light 下和光一起 opacity:0）。
- QA：`docs/QA-1.10.0.md`；截图 `theme_v110_01_restored.webp`。

## 1.9.0 细节 + 数据动效

- **EF 面板 / tab 的扫描线**：清掉最后 8 处旧的 `rgba(201,180,0,…)`，改为 `var(--ef-accent-rgb)`；浅色扫线是橙 `242,107,29`，深色是亮橙 `255,122,45`，随主题换。
- **插件市场的固定按钮与编号**：sidebar counter 的 `right:2px` 在 hover 时移到 `right:34px`；实测 `插件市场` hover 时 `::after` 的 right=34px、opacity=1，pin 按钮从 x=241 起（28px 宽），不再叠到 02。
- **tok/s 示波器**（neundex 原则）：在真实 `.hNGZaa_pill` 的 token 读数后面追加 32×12px SVG 折线，采样来自画面里的 `274 tok/s`，用 `.V4vHZW_running` 判活；`data-ef-live=1` 时才动，静止归零；reduced-motion 隐藏。
- **HARNESS 页眉的 cursor proximity**（21st.dev）：`background-clip:text` 的真实水印字，径向高光跟随 `--ef-gx/--ef-gy`，只在 `data-ef-pointer=live` 的 1.8s 内显示；1.8s idle 后回到原水印。只作用页眉，正文不响应。
- 版本 1.9.0；zip `dsh-endfield-theme-1.9.0.zip`，QA 见 `docs/QA-1.9.0.md`。

## 1.8.0 动效：字里开窗

- **新会话英雄标题**（实际文字由 JS `data-ef-title` 读取）在入场时出现一道横穿字面的 **signal-orange 窄窗**：宽度遮罩从字心向上下撑开，再合上，总长 1.04s（延迟 .5s）。只在新会话空态出现，不在对话正文里。`prefers-reduced-motion` 下隐藏。
- 小眉标 `// NEW SESSION / HARNESS EDITORIAL` 增加一次短橙色块擦除，随后回到安静钢灰。
- 原有 pointer spotlight、click pulse、tab 序号、theme wipe 保留；没有新增持续动画。

## 其他

- 页眉底部 `HARNESS` 字标、左上 `// HARNESS`、右侧竖排 rail、浮窗与 locale 都已换成 Harness Editorial；图标是切角「H」。
- 交互：鼠标跟随的深橙聚光（停 1.8s 淡出）；点击可交互元素时 18px 方环脉冲（0.46s 放大淡出，520ms 清）；`prefers-reduced-motion` 下跳过。1.3 的准星、编号视差和发送光带保持收掉。
- 键盘焦点 2px 墨色；细线：border-l1 3.25:1（装饰）、border-l2 6.63:1（控件 & focus）。
- 右栏「塔台」的 10px「当前」chip 在浅色下用 accent-deep；深色用配套 orange-deep。

## 安装

1. 解压 `dsh-endfield-theme-1.11.0.zip`，得到 `dsh-endfield-theme/` 文件夹。
2. 在 DSH 的「插件」页面选择 **添加插件 / Add plugin**，指向这个文件夹；或让有 `plugin_manager` 的会话执行 `install_bundle`（绝对路径）。
3. 在插件页启用即可；右下角 EF 面板可开/关、浅/深切换。
4. 停用或卸载即可还原；不需要重启，不需要 npm install。

实现说明见 `docs/DESIGN.md`，逐版变更见 `CHANGELOG.md`，对比度依据见 `docs/CONTRAST.md`，1.11.0 QA 见 `docs/QA-1.11.0.md`。
