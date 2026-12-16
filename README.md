# Endfield theme for DeepSeek Harness

终末地风格的 DeepSeek Harness Web UI 主题（v1.4.0）：纸面浅色 / 深色两套主题、Saira 宽体字、黄色信号块、动态 tab 编号、指针瞄准框与点击 / 发送反馈。**没有构建步骤，也没有 npm 依赖**；client.js 自带字体和全部样式。

## 安装（把压缩包给朋友）

1. 解压 `dsh-endfield-theme-1.4.0.zip`，得到 `dsh-endfield-theme/` 文件夹。
2. 在 DSH 的「插件」页面选择 **添加插件 / Add plugin**，指向这个文件夹（本地目录）；或让有 `plugin_manager` 工具的人执行
   `install_bundle`，`target` 填解压目录的绝对路径。
3. 启用这个 bundle 后，主题就生效。主题的浅 / 深色在 **设置 → 外观** 里切换（`endfield` / `endfield-dark`）。

安装是当前 profile 级别的，会一直保留。卸载或关闭 bundle 会由插件的 cleanup 全部还原样式。

## 里面有什么

- 两套 alias token 主题（深 `#191919`，信号色 `#FFFA00`）；**1.4.0 浅色高对比**：纸 `#FBFBF7`、墨 `#080807`、边框 `#7F7F74`。
- 页眉字标、Saira 宽体标签、斜切 tab、动态 `01/02/03` 页签编号、黄色气泡眉标、Composer 切角与黄块主按钮。
- 指针四角瞄准框 + 聚光、编号视差、点击扫描环、发送光脉冲；全部遵守 `prefers-reduced-motion`。

实现说明在 `docs/DESIGN.md`，逐版变化在 `CHANGELOG.md`，调研在 `docs/RESEARCH-2026-12-15.md`。 浅色对比度数据与 WCAG 依据在 `docs/CONTRAST.md`。

## 许可

MIT。Saira 字体的 OFL 许可见 `fonts/Saira-OFL.txt`。

## 注意

- 这是本地分享用的 bundle（`private: true`，包名 `@local/dsh-endfield-theme`）。要发 npm 或上架，需要改成全网唯一的包名、去掉 `private`、补 license 并做公开仓库。
- 仅面向 DSH Desktop / Web 的 Web UI；不修改 Host 行为。
