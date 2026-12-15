# LESSONS — 三次翻车的成因与验证法（0.46.0 → 0.49.0）

## 一、装饰层不要住在 App 的伪元素上
`body::before` / `body::after` / `html::before` 是 App 自己的地盘。我们曾把
「角标 + 四角裁切 + 右斜线带 + 顶部三色条」四样塞进两个伪元素，后果：
- 后写的规则覆盖前写的 `content`，角标文字直接消失；
- 共用层导致顶部条被压成 56px（斜线带的宽度）；
- 一改就牵动全局，难回退。

**结论**：装饰一律挂在自建 `<div class="ef-hud">`（`position:fixed; inset:0;
pointer-events:none`）+ 四个 `<i>` 子节点，App 伪元素上不留任何主题规则。

## 二、`inset:0` 会制造过度约束
子元素统一 `inset:0` 后，再写 `right:0;width:56px` 是**过度约束**：`left:0` 仍在，
浏览器按 `left` 定位 → 右侧 56px 的斜线带跑到左边缘；`top/bottom/height` 同理。

**结论**：定位覆盖时把对立边也显式关掉（`left:auto` / `bottom:auto`）。

## 三、入口不能裸调装载器
顶层直接 `window.__ModuleLoader__.load({...})`：装载器迟到 → `TypeError`，而且
DSH 的 entry 会停在 `loading`、页面连 bundle 请求都不发，表现为"主题完全不生效、
控制台只有一条 loading"。

**结论**：`const __efModule = {...}` + `bootEndfield(attempt)`：每 250ms 重试，
最多 40 次；`window.__DSH_ENDFIELD_REGISTERED__` 幂等；成功后写
`window.__DSH_ENDFIELD_APPLIED__`，控制台固定打印注册结果。

## 四、验证法（每次改完必走）
1. `node --check client.js`
2. `theme_harness.html`（伪造 `__ModuleLoader__` + 最小 ctx，`#dark` 切深色）双主题渲染；
   ⚠️ 深色下的底色/芯片/代码块是 mock 缺 token 的假象，不作判据。
3. `retry_harness.html`：先 `delete window.__ModuleLoader__`、400ms 后再给，
   必须看到 `LOAD called id=@local/dsh-endfield-theme / registered=yes`。
4. 真机重启（唯一能验证加载与注入的环节），DevTools 看两行日志。

## 五、回退链
`history/0.45.1.js`（最早可运行）→ `0.47.0`（第1批：纯清理）→ `0.48.0`（第2批：`.ef-hud`）
→ `0.49.0`（第3批：加载加固，当前）。回退 = 覆盖 `client.js` 后重启。
