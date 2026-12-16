# Harness Editorial for DeepSeek Harness

冷锻（Cold Forge）工业主题 for DeepSeek Harness Web UI，**v1.8.0**。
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

1. 解压 `dsh-endfield-theme-1.8.0.zip`，得到 `dsh-endfield-theme/` 文件夹。
2. 在 DSH 的「插件」页面选择 **添加插件 / Add plugin**，指向这个文件夹；或让有 `plugin_manager` 的会话执行 `install_bundle`（绝对路径）。
3. 在插件页启用即可；右下角 EF 面板可开/关、浅/深切换。
4. 停用或卸载即可还原；不需要重启，不需要 npm install。

实现说明见 `docs/DESIGN.md`，逐版变更见 `CHANGELOG.md`，对比度依据见 `docs/CONTRAST.md`，1.8.0 QA 见 `docs/QA-1.8.0.md`。
