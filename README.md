# Harness Editorial for DeepSeek Harness

暖纸、墨黑与信号橙的编辑式 Web UI 主题（v1.6.0）。这是从早期 Endfield 试验演化来的版本——**可见字标已改成 HARNESS / Harness Editorial**，内部 bundle id `@local/dsh-endfield-theme` 与 `data-dsh-endfield` 只为兼容而保留。

## 安装

1. 解压 `dsh-endfield-theme-1.6.0.zip`，得到 `dsh-endfield-theme/` 文件夹。
2. 在 DSH 的「插件」页面选择 **添加插件 / Add plugin**，指向这个文件夹；或让有 `plugin_manager` 工具的人执行 `install_bundle`，`target` 填解压目录的绝对路径。
3. 启用这个 bundle，主题立即生效。右下角 EF 面板可以开/关、切浅色/深色。
4. 停用或卸载即可还原；不需要重启，不需要 npm install。

## 里面有什么

- **浅色 Harness Editorial**：纸 `#FFF8EF`、墨 `#100D09`、信号橙 `#F26B1D`、深橙 `#9A3600`；深色保留 `#191919` / `#FFFA00`。
- **字体系统**：展示字 Instrument Serif（`Harness Serif`，normal + italic），界面字 Inter Tight（`Harness Sans`），数字/眉标 JetBrains Mono（`Harness Mono`）；中文回退 Noto Sans SC / Noto Serif SC。Latin 子集以 data URI 内嵌，附 OFL 许可，免构建。
- 斜切页签、左栏巨型 `01 / 02 / 03`、页眉 86px 衬线 `HARNESS` 字标、顶栏与纸面同色、2px 墨色键盘焦点。
- 指针跟随的深橙聚光（停 1.8s 淡出）；点击可交互元素时的 .46s 方环脉冲。1.3 的准星、编号视差和发送光带仍保持收掉。

实现说明在 `docs/DESIGN.md`，逐版变化在 `CHANGELOG.md`，对比度依据在 `docs/CONTRAST.md`，1.6.0 QA 见 `docs/QA-1.6.0.md`。
