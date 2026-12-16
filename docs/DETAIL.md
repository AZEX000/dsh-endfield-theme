# 终末地主题（Endfield theme）· 1.4.0

一个 DSH Web UI 主题 bundle：纸面底色、单一荧光黄、Saira 宽体标签、直角与斜切、巨型页签编号和指针反馈。

## 它做了什么

- **1.4.0 浅色高对比**：纸 `#FBFBF7`、墨 `#080807`、边框 `#7F7F74`、次要字 `#33332D`；
  正文/次要/状态色与边框都按 WCAG 2.2 的 4.5:1 / 3:1 重新对过，深色不变。

- 启用后给 Web UI 挂上 `html[data-dsh-endfield]`，并按当前 `data-ds-theme-source`（light / dark）覆盖 alias 色板与界面样式；不会改 Host 行为。
- 页眉 72px 实心 `ENDFIELD` 字标（让开 utility 按钮）；斜切 10px 的页签；左栏巨型 `01 / 02 / 03` 当前页签编号（跟着切换）。
- Saira 宽体拉丁字体已用 data-URI 内嵌在 `client.js`，无需另装字体或构建；中文走系统黑体。
- 轻量的互动：指针四角瞄准框、编号视差、点击扫描环、Composer 发送光脉冲、页面右下的黄光扫描；都在系统 `prefers-reduced-motion` 下关闭。
- 右下角有 EF 浮动面板（开/关、浅/深、设置）。主题跟随 DSH 当前明暗，切换时会播一道黄色擦除扫光。

## 安装 / 分享

把解压后的 `dsh-endfield-theme/` 目录：在 DSH 的插件页用「添加插件 / Add plugin」选择它；或在有 `plugin_manager` 的会话里 `install_bundle`（target 用该目录绝对路径）。之后在插件页启用即可，无需重启。

## 限制

- 样式通过 DSH 0.3.0-rc.2 的 DOM（`data-slot` 与带 hash 的 class 后缀选择器）落地；DSH 大版本升级后可能需要对选择器做适配。
- 这是本地分享用 bundle：`private: true`，包名 `@local/dsh-endfield-theme`。要公开上 npm / 市场，请先改名、去 private、加 license 和 repository。
