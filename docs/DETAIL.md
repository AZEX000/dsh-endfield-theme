# Harness Editorial（工业编辑）· 1.6.0

一个 DSH Web UI 主题 bundle：暖纸底色、信号橙强调、衬线展示字与紧排界面字、直角与斜切、巨型页签编号、指针光与点击脉冲。

## 它做了什么

- **1.6.0 Harness Editorial**：可见品牌从 ENDFIELD 改为 HARNESS；页眉 86px `Instrument Serif` 字标，h1–h3 / 页面标题转 `Noto Serif SC` 回退；界面拉丁字用 `Inter Tight`、数字眉标用 `JetBrains Mono`。
- **配色（1.5.0 起）**：浅色纸 `#FFF8EF`、墨 `#100D09`、强调 `#F26B1D`、深橙光晕 `#9A3600`；顶栏背景与纸面同为 `#FFF8EF`。2px 墨色键盘焦点环；border-l1 3.24:1、border-l2 6.19:1。深色保留 `#191919` / `#FFFA00`。
- **动效**：鼠标跟随的深橙聚光（accent-deep 28%，停 1.8s 后淡出）；点击可交互元素出现 accent-deep 方环 `.ef-click-ping`（0.46s，520ms 清）；`prefers-reduced-motion` 下都跳过。1.3 的准星、编号视差和发送光脉保持收掉。
- 启用后给 Web UI 挂上 `html[data-dsh-endfield]` 并根据 `data-ds-theme-source` 覆盖 alias 色板；不改 Host 行为。
- 右下角 EF 浮动面板：开/关、浅色/深色。

## 安装

解压 `dsh-endfield-theme-1.6.0.zip`，在 DSH 插件页用「添加插件」选择 `dsh-endfield-theme/`，或在有 `plugin_manager` 的会话里 `install_bundle`（绝对路径）。启用即可，无需重启、无需 npm install。

## 限制

- 依赖 DSH 0.3.0-rc.2 的 DOM 选择器；DSH 大版本升级后可能需要适配。
- 本地 bundle 名为 `@local/dsh-endfield-theme`（兼容保留），`private: true`。公开发布前需改名、去 private、补 repository。
