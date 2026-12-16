/* 0.59.0: `var`（不是 const）——同一页面里插件脚本被重载/重评时，顶层 const 会抛
   “Identifier '__efModule' has already been declared”，导致 boot 守卫根本走不到。
   var 允许重声明，下一行的 window.__DSH_ENDFIELD_REGISTERED__ 守卫就能正常短路。 */
var __efModule = ({
  id: '@local/dsh-endfield-theme',
  factory(require) {
    let React = null
    try { React = require('react') } catch (err) { React = null }

    const KEY = 'dsh-endfield:enabled'
    const LIGHT = {
      '--dsw-alias-bg-base': '#F4F4F2',
      '--dsw-alias-bg-layer-1': '#FFFFFF',
      '--dsw-alias-bg-layer-2': '#EDEDE9',
      '--dsw-alias-bg-overlay': '#FFFFFF',
      '--dsw-alias-border-l1': '#D9D9D3',
      '--dsw-alias-border-l2': '#C2C2BA',
      '--dsw-alias-brand-primary': 'var(--ef-accent)',
      '--dsw-alias-label-primary': '#161616',
      '--dsw-alias-label-secondary': '#565650',
      '--dsw-alias-state-error-primary': '#C0281F',
      '--dsw-alias-state-idle-primary': '#8A8A82',
      '--dsw-alias-state-success-primary': '#1E7A4D',
      '--dsw-alias-state-warn-primary': '#A8730A',
      '--dsw-specific-sidebar-fill': '#EDEDE7',
      '--dsw-alias-button-primary-fill': 'var(--ef-accent)',
      '--dsw-alias-button-primary-hover': 'var(--ef-accent-hover)',
      '--dsw-alias-button-primary-dimmed': 'var(--ef-accent-dim)',
      '--dsw-alias-button-contrast-fill': '#161616'
    }
    const DARK = {
      '--dsw-alias-bg-base': '#141413',
      '--dsw-alias-bg-layer-1': '#1B1B19',
      '--dsw-alias-bg-layer-2': '#232320',
      '--dsw-alias-bg-overlay': '#101010',
      '--dsw-alias-border-l1': '#3A3A34',
      '--dsw-alias-border-l2': '#4C4C44',
      '--dsw-alias-brand-primary': 'var(--ef-accent)',
      '--dsw-alias-label-primary': '#ECECE6',
      '--dsw-alias-label-secondary': '#9C9C92',
      '--dsw-alias-state-error-primary': '#FF6A5C',
      '--dsw-alias-state-idle-primary': '#77776F',
      '--dsw-alias-state-success-primary': '#7AC9A0',
      '--dsw-alias-state-warn-primary': '#E8B24A',
      '--dsw-specific-sidebar-fill': '#171716',
      '--dsw-alias-button-primary-fill': 'var(--ef-accent)',
      '--dsw-alias-button-primary-hover': 'var(--ef-accent-hover)',
      '--dsw-alias-button-primary-dimmed': '#6E6A00',
      '--dsw-alias-button-contrast-fill': '#161616'
    }
    const SURFACE = [
      '--dsw-radius-xs:0px', '--dsw-radius-sm:0px', '--dsw-radius-md:0px',
      '--dsw-radius-lg:0px', '--dsw-radius-xl:0px', '--dsw-radius-panel:0px',
      '--dsw-radius-round:0px', '--dsw-radius-full:0px',
      '--dsw-corner-shape:square',
      '--dsw-elevation-soft:none', '--dsw-elevation-panel:none', '--dsw-elevation-prominent:none',
      '--dsw-elevation-stroke-color:transparent',
      '--dsw-focus-ring-color:var(--ef-focus)',
      '--dsw-focus-ring-width:2px',
      '--dsw-font-family:"Bahnschrift","Segoe UI Variable Text","Segoe UI","Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif'
    ]

    const cssBlock = (sel, map) => sel + '{' + Object.keys(map).map((k) => k + ':' + map[k] + '!important;').join('') + '}'
    const TOKEN_CSS = [
      cssBlock('html[data-dsh-endfield][data-ds-theme-source="light"],html[data-dsh-endfield][data-ds-theme-source="light"] body', LIGHT),
      cssBlock('html[data-dsh-endfield][data-ds-theme-source="dark"],html[data-dsh-endfield][data-ds-theme-source="dark"] body', DARK) 
    ,
          "[role=\"alert\"]{border-left:3px solid var(--dsw-alias-state-error-primary)!important;padding-left:10px!important;border-radius:0!important;box-shadow:none!important}",
          "code:not(pre code){font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:.92em;background:rgba(22,22,22,.06);padding:1px 5px;border-radius:0}",
          "html[data-ds-theme-source=\"dark\"] code:not(pre code){background:rgba(236,236,234,.10)}",
          "kbd{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:11px;padding:1px 5px;border:1px solid var(--dsw-alias-border-l2);border-bottom-width:2px;border-radius:0;background:var(--dsw-alias-bg-layer-2)}",
          "hr{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:18px 0}",
          "li::marker{color:var(--dsw-alias-label-secondary)}",
          /* 0.53.0: EF 芯片悬停/按下/键盘焦点——只碰我们自己的 .ef-* 节点 */
          ".ef-row,.ef-dock-btn{transition:background-color .12s linear,box-shadow .12s linear,transform .06s linear}",
          ".ef-row:hover{box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 42%,transparent)}",
          ".ef-row:active{transform:translateY(1px)}",
          ".ef-dock-btn:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent)}",
          ".ef-dock-btn:active{transform:translateY(1px)}",
          ".ef-row:focus-visible,.ef-dock-btn:focus-visible{outline:2px solid var(--ef-focus);outline-offset:2px}",
          "@media (prefers-reduced-motion:reduce){.ef-row,.ef-dock-btn{transition:none}.ef-row:active,.ef-dock-btn:active{transform:none}}",
          /* 0.55.0: 方案 A 只作用于我们自己的节点——EF 面板四角 10px 斜切 + 0.7px 描边（drop-shadow 法，不改 DOM） */
          ".ef-dock-panel{clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);filter:drop-shadow(0 0 .7px var(--dsw-alias-label-primary)) drop-shadow(0 0 .7px var(--dsw-alias-label-primary))}",
          ".ef-dock{filter:drop-shadow(0 0 .7px var(--dsw-alias-label-primary))}",
          "@media (prefers-contrast:more){.ef-dock-panel{clip-path:none;border:1px solid var(--dsw-alias-label-primary)}}",
          /* 0.54.0: 空态/错误态（猜测版：只叠纹理与状态条，不改盒子模型） */
          ":where([class*=\"empty\" i],[class*=\"welcome\" i],[class*=\"placeholder\" i][class*=\"hero\" i],[data-testid*=\"empty\" i]){background-image:repeating-linear-gradient(-45deg,transparent 0 6px,color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent) 6px 7px);background-repeat:repeat;background-size:auto;border-radius:0}",
          ":where([class*=\"error\" i][role=\"alert\"],[class*=\"errorBanner\" i],[class*=\"ErrorBanner\" i]){border-left:3px solid var(--dsw-alias-state-error-primary);padding-left:10px}",
          /* 0.56.0: 运行失败提示牌。0.51.0 的 [class*="rror"] 会连带命中 turnErrorRow 里每一层
             (Row / Dot / Copy / Title / Message / Code)，六层各来一条 border-left+padding-left，
             就是截图里的六道竖杠。删掉这个猜测选择器，按 app.asar 里 MessageItem 的真实
             后缀类名重写。
             0.57.0: 按桌面图书馆再校：Endfield 设计语言「语义状态色：错误就该是红的」→ 失败旗
             改红色语义（`--dsw-alias-state-error-primary`），warning 仍用黄；PRTS Message
             「左侧色条 + 同色浅底 + 危险斜纹」→ border-image 拼直角色条（避免粗细 border
             相接的 45° 斜角）、同色 6% 浅底 + 45° 7% 细斜纹。标题反色块与擦入沿用 0.56。 */
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]{--ef-fault:var(--dsw-alias-state-error-primary);position:relative;isolation:isolate;box-sizing:border-box;grid-template-columns:26px minmax(0,1fr) auto;gap:2px 12px;align-items:start;margin:6px 0 4px;padding:9px 12px 9px 12px;border:1px solid var(--dsw-alias-border-l2)!important;border-left-width:3px!important;border-image:linear-gradient(to right,var(--ef-fault) 3px,var(--dsw-alias-border-l2) 3px) 1 1 1 3!important;border-radius:0!important;background-color:color-mix(in srgb,var(--ef-fault) 6%,var(--dsw-alias-bg-layer-1))!important;background-image:repeating-linear-gradient(-45deg,transparent 0 8px,color-mix(in srgb,var(--ef-fault) 7%,transparent) 8px 9px)!important;box-shadow:none!important}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]:has([class*=\"maxTokensTitle\"]){--ef-fault:var(--dsw-alias-state-warn-primary)}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] > [class*=\"turnErrorDot\"]{display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;width:26px!important;height:26px!important;margin-top:0!important;border-radius:0!important;background:var(--ef-fault)!important;color:var(--dsw-alias-bg-base)!important;font:900 17px/1 var(--ef-latin,Bahnschrift,sans-serif)!important}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] > [class*=\"turnErrorDot\"]::after{display:none!important}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] > [class*=\"turnErrorDot\"]::before{content:\"!\";font-weight:900;line-height:1;transform:translateY(-.5px)}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorTitle\"],html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"maxTokensTitle\"]{position:relative;z-index:0;isolation:isolate;display:inline-block;margin:0 8px 1px 0;padding:0 6px;background:transparent!important;color:#161616!important;font-weight:700!important;line-height:20px;letter-spacing:.01em}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorTitle\"]{color:var(--dsw-alias-bg-base)!important}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorTitle\"]::before,html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"maxTokensTitle\"]::before{content:\"\";position:absolute;inset:0;z-index:-1;background:var(--dsw-alias-brand-primary);animation:ef-err-flag .28s cubic-bezier(.7,0,.2,1) both}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorTitle\"]::before{background:var(--ef-fault)}",
          "@keyframes ef-err-flag{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}",
          "@media (prefers-reduced-motion:reduce){html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorTitle\"]::before,html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"maxTokensTitle\"]::before{animation:none}}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorCode\"]{align-self:start;padding:0 6px;border:1px solid var(--dsw-alias-border-l2)!important;background:transparent!important;color:var(--dsw-alias-label-tertiary)!important;font-family:Bahnschrift,Consolas,\"Courier New\",monospace!important;font-size:10px!important;line-height:18px;letter-spacing:.04em;white-space:normal;overflow-wrap:anywhere}",
          /* 0.58.0: 工业平面构成增补——把失败块做成「故障工单」：标尺刻度、眉标、红色警示方块、
             右下大字号水印、方块与斜纹的尺度对比；全部只挂在既有 turnError* DOM 上。 */
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;pointer-events:none;z-index:1;background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ef-fault) 55%,transparent) 0 1px,transparent 1px 12px);opacity:.7}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]::after{content:\"ERROR\";position:absolute;right:8px;bottom:-14px;z-index:-1;font-family:var(--ef-latin,Bahnschrift,sans-serif);font-size:64px;line-height:1;font-weight:900;letter-spacing:-.04em;color:var(--ef-fault);opacity:.075;pointer-events:none;user-select:none}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]:has([class*=\"maxTokensTitle\"])::after{content:\"LIMIT\"}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorCopy\"]::before{content:\"// FAULT RECORD\";display:block;margin:0 0 4px;font-family:var(--ef-latin,Bahnschrift,sans-serif);font-size:9px;line-height:1;font-weight:700;letter-spacing:.2em;color:var(--ef-fault);opacity:.9}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"]:has([class*=\"maxTokensTitle\"]) [class*=\"turnErrorCopy\"]::before{content:\"// OUTPUT LIMIT\"}",
          "html[data-dsh-endfield] [class*=\"turnErrorRow\"] [class*=\"turnErrorCode\"]::before{content:\"\";display:inline-block;width:5px;height:5px;margin-right:5px;background:var(--ef-fault);vertical-align:1px}",
          /* 0.52.0: 对话区纸面纹理——右上等高线环 + 全幅 45° 极淡斜纹（只叠纹理，不改底色） */
          ":where(main,[role=\"log\"],[data-conversation-region],[class*=\"transcript\"],[class*=\"essageList\"],[class*=\"essage-list\"]){background-image:repeating-radial-gradient(circle at 100% 0,transparent 0 25px,var(--ef-ring,rgba(22,22,22,.055)) 25px 26px),repeating-linear-gradient(-45deg,transparent 0 5px,var(--ef-hatch2,rgba(22,22,22,.028)) 5px 6.5px)!important;background-repeat:no-repeat,repeat;background-size:900px 900px,auto!important}",
          "html[data-ds-theme-source=\"dark\"]{--ef-ring:rgba(236,236,234,.07);--ef-hatch2:rgba(236,236,234,.035)}"
        ].join('\n')
    const POLISH = `
html[data-dsh-endfield] .hfx-root,
html[data-dsh-endfield] .hfx-canvas,
html[data-dsh-endfield] .hfx-noise{display:none!important;opacity:0!important;}
html[data-dsh-endfield] body{background-image:radial-gradient(rgba(0,0,0,.05) 1px, transparent 1px)!important;background-size:22px 22px!important;background-attachment:fixed!important;font-family:var(--dsw-font-family)!important;}
html[data-dsh-endfield] body[data-ds-dark-theme]{background-image:radial-gradient(rgba(255,255,255,.045) 1px, transparent 1px)!important;}
html[data-dsh-endfield] a{text-decoration-line:underline!important;text-decoration-color:#FFC400!important;text-decoration-thickness:1.5px!important;text-underline-offset:2px!important;}
html[data-dsh-endfield] ::selection{background:var(--ef-accent)!important;color:#161616!important;}
html[data-dsh-endfield] :focus-visible{outline:2px solid var(--ef-focus)!important;outline-offset:2px!important;}
html[data-dsh-endfield] .ef-dead-composer{border-radius:0!important;box-shadow:none!important;border:1px solid var(--dsw-alias-border-l1)!important;}
html[data-dsh-endfield] .ef-dead-composer:focus-within{border-color:var(--ef-focus)!important;}

/* ---------- reference-level polish: block tabs, block nav, ink buttons ---------- */
html[data-dsh-endfield] [role="tab"][aria-selected="true"]{
  background:var(--ef-accent)!important;color:#161616!important;border:1px solid #161616!important;
  border-radius:0!important;letter-spacing:.06em!important;font-weight:700!important;box-shadow:none!important;
}
html[data-dsh-endfield] [role="tab"]{border-radius:0!important;letter-spacing:.04em!important;}
html[data-dsh-endfield] [role="tab"]:hover{background:rgba(var(--ef-accent-rgb),.22)!important;color:inherit!important;}
html[data-dsh-endfield] nav [role="link"][aria-current="page"],
html[data-dsh-endfield] nav [aria-current="page"]{
  background:var(--ef-accent)!important;color:#161616!important;border-radius:0!important;box-shadow:inset 3px 0 0 #161616!important;
}
html[data-dsh-endfield] aside a:hover,
html[data-dsh-endfield] aside button:hover{background:rgba(var(--ef-accent-rgb),.18)!important;}
html[data-dsh-endfield] button{letter-spacing:.02em;}
html[data-dsh-endfield] button[data-variant="primary"],
html[data-dsh-endfield] [data-tone="brand"]{background:var(--ef-accent)!important;color:#161616!important;border:1px solid #161616!important;}
html[data-dsh-endfield] button[data-variant="primary"]:hover{background:var(--ef-accent-hover)!important;}
html[data-dsh-endfield] input,html[data-dsh-endfield] textarea{letter-spacing:.01em;}
html[data-dsh-endfield] [data-slot="conversation.composer"] > *{border-radius:0!important;}
html[data-dsh-endfield] h1,html[data-dsh-endfield] h2,html[data-dsh-endfield] h3{letter-spacing:.01em!important;}
html[data-dsh-endfield] [class*="bubble"]{border-radius:0!important;box-shadow:none!important;}

/* ---------- 0.14.0: icon tiles / caption labels / hairline cards ---------- */
html[data-dsh-endfield] [data-slot="sidebar.footer"] button,
html[data-dsh-endfield] [class*="iconButton"]{border-radius:0!important;border:1px solid var(--dsw-alias-border-l1)!important;background:transparent!important;}
html[data-dsh-endfield] [class*="iconButton"]:hover{background:var(--ef-accent)!important;color:#161616!important;border-color:#161616!important;}
html[data-dsh-endfield] code,html[data-dsh-endfield] pre{border-radius:0!important;border:1px solid var(--dsw-alias-border-l1)!important;box-shadow:none!important;}
html[data-dsh-endfield] pre{border-left:3px solid var(--ef-accent)!important;}
html[data-dsh-endfield] .ef-dead-dialog{border-radius:0!important;border:1px solid #161616!important;box-shadow:0 0 0 1px rgba(0,0,0,.06)!important;}
html[data-dsh-endfield] [role="menuitem"]:hover,html[data-dsh-endfield] [role="option"]:hover{background:var(--ef-accent)!important;color:#161616!important;}
html[data-dsh-endfield] ::-webkit-scrollbar-thumb{background:rgba(128,128,128,.45)!important;border-radius:0!important;}


/* ---------- 0.17.0: chamfer + true 1px outline via ::before/::after sandwich ---------- */
html[data-dsh-endfield] .ef-dead-composer,
html[data-dsh-endfield] .ef-dead-dialog{
  position:relative!important;
  isolation:isolate!important;
  background:transparent!important;
  border:0!important;
  box-shadow:none!important;
  clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px),0 10px)!important;
}
html[data-dsh-endfield] .ef-dead-composer::before,
html[data-dsh-endfield] .ef-dead-dialog::before{
  content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;
  background:var(--dsw-alias-border-l1);
  clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px),0 10px);
}
html[data-dsh-endfield] .ef-dead-composer::after,
html[data-dsh-endfield] .ef-dead-dialog::after{
  content:"";position:absolute;inset:1px;z-index:-1;pointer-events:none;
  background:var(--dsw-alias-bg-layer-1);
  clip-path:polygon(9.4px 0,calc(100% - 9.4px) 0,100% 9.4px,100% calc(100% - 9.4px),calc(100% - 9.4px) 100%,9.4px 100%,0 calc(100% - 9.4px),0 9.4px);
}
html[data-dsh-endfield] .ef-dead-composer:focus-within::before{background:var(--ef-focus)!important;}
/* 0.27.1: 0.18.1–0.27.0 CSS removed (composer toolbar click regression). Only 0.14/0.17 remain. */

/* ---------- 0.28.0: restored polish (all non-interactive; composer untouched) ---------- */
/* 1) fixed corner label — viewport layer, never swallows clicks */
.ef-hud{position:fixed;inset:0;pointer-events:none;z-index:2147482900;contain:layout style}
.ef-hud > i{position:absolute;inset:0;pointer-events:none}
.ef-hud::before{
  content:"// E N D F I E L D";
  position:absolute; left:14px; top:44px; z-index:2147482998;
  font-family:var(--dsw-font-family),monospace;
  font-size:9px; line-height:1; letter-spacing:.18em;
  color:var(--dsw-alias-brand-primary);
  opacity:.85; pointer-events:none; user-select:none;
}
/* 2) HUD brackets — LEFT two corners only (right side belongs to the EF dock) */
.ef-hud .ef-brackets{
  position:absolute; inset:8px; pointer-events:none; opacity:.55;
  background:
    linear-gradient(var(--dsw-alias-brand-primary),var(--dsw-alias-brand-primary)) left top/14px 1px no-repeat,
    linear-gradient(var(--dsw-alias-brand-primary),var(--dsw-alias-brand-primary)) left top/1px 14px no-repeat,
    linear-gradient(var(--dsw-alias-brand-primary),var(--dsw-alias-brand-primary)) left bottom/14px 1px no-repeat,
    linear-gradient(var(--dsw-alias-brand-primary),var(--dsw-alias-brand-primary)) left bottom/1px 14px no-repeat;
}
/* 3) sidebar section labels (hash-prefixed class, suffix match) */
html[data-dsh-endfield] [class*="sectionLabel"]{
  font-size:10px!important; letter-spacing:.16em!important;
  text-transform:uppercase!important; font-weight:600!important; opacity:.55;
}
html[data-dsh-endfield] [class*="sectionLabel"]::before{ content:"// "; }
/* 4) timestamps as tabular monospace */
html[data-dsh-endfield] [class*="timeEnd"]{
  font-family:Bahnschrift,"Segoe UI Variable Text",Consolas,monospace!important;
  font-variant-numeric:tabular-nums; letter-spacing:.04em!important; opacity:.7;
}
/* 5) message hairline separators (probe: silently no-ops if hooks vanish) */
html[data-dsh-endfield] :where([data-message-id],[data-testid*="message"]) + :where([data-message-id],[data-testid*="message"]){
  border-top:1px solid color-mix(in srgb, currentColor 10%, transparent);
  padding-top:10px;
}


/* ---------- 0.29.0: EF dock skin (our own DOM only) ---------- */
html[data-dsh-endfield] .ef-dock-panel{
  background:var(--dsw-alias-bg-layer-1,#F4F4F2)!important;
  border:1px solid var(--dsw-alias-label-primary,#161616)!important;
  box-shadow:none!important;
}
html[data-dsh-endfield] .ef-row{
  --ef-chip-bg:var(--dsw-alias-bg-layer-1,#F4F4F2);
  position:relative;
  font:600 10px/1 inherit!important;
  letter-spacing:.14em!important;
  text-transform:uppercase;
  padding:7px 0!important;
  border:0!important;
  color:inherit;cursor:pointer;
  background:var(--dsw-alias-label-primary,#161616)!important;
  clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px);
}
html[data-dsh-endfield] .ef-row::before{
  content:'';position:absolute;inset:2px;z-index:0;
  background:var(--ef-chip-bg);
  clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px);
}

/* ---------- 0.38.0: 选区 / 焦点环 / 行内代码（纯样式，不动布局） ---------- */
html[data-dsh-endfield] code:not(pre code){
  font-family:Bahnschrift,Consolas,"Courier New",monospace!important;
  font-size:.94em;letter-spacing:.01em;
  padding:1px 5px;border:1px solid var(--dsw-alias-border-l1);
  background:color-mix(in srgb,currentColor 6%,transparent);
}
html[data-dsh-endfield] .md-link,html[data-dsh-endfield] .markdown-body a{
  text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px;
  text-decoration-color:color-mix(in srgb,var(--ef-accent) 70%,currentColor)
}


/* ---------- 0.42.5: 恢复"先快后慢"，并把亮部堆积点左移（84% 处最亮，右侧留 16% 软尾） ---------- */
html[data-dsh-endfield] .ef-row::after,
html[data-dsh-endfield] [role="tab"]::after,
html[data-dsh-endfield] pre::after{
  content:'';position:absolute;left:0;top:0;height:100%;width:0;pointer-events:none;z-index:3;
  background: linear-gradient(90deg,rgba(var(--ef-accent-rgb),0) 0%, rgba(var(--ef-accent-rgb),.03) 40%, rgba(var(--ef-accent-rgb),.08) 60%,rgba(var(--ef-accent-rgb),.18) 74%, rgba(var(--ef-accent-rgb),.38) 84%, rgba(var(--ef-accent-rgb),.54) 90%,rgba(var(--ef-accent-rgb),.70) 95%, rgba(var(--ef-accent-rgb),.82) 100%) !important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-row::after,
html[data-dsh-endfield][data-ds-theme-source="light"] [role="tab"]::after,
html[data-dsh-endfield][data-ds-theme-source="light"] pre::after{
  background: linear-gradient(90deg,rgba(201,180,0,0) 0%, rgba(201,180,0,.04) 40%, rgba(201,180,0,.10) 60%,rgba(201,180,0,.20) 74%, rgba(201,180,0,.40) 84%, rgba(201,180,0,.56) 90%,rgba(201,180,0,.72) 95%, rgba(201,180,0,.84) 100%) !important;
}
html[data-dsh-endfield] .ef-row:hover::after,
html[data-dsh-endfield] [role="tab"]:hover::after,
html[data-dsh-endfield] pre:hover::after{
  animation: ef-scan-4 .62s cubic-bezier(.2,.7,.2,1) 1 !important;
}
@keyframes ef-scan-4{
  0%{width:0;opacity:0}
  8%{opacity:.66}
  96%{opacity:.66}
  100%{width:100%;opacity:0}
}

/* ---------- 0.44.0: 平面构成层——四角裁切标记 + 右侧 45° 技术线带（纯装饰，不吃布局） ---------- */
.ef-hud .ef-tick{
  position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) 10px 10px/16px 1px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) 10px 10px/1px 16px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) right 10px top 10px/16px 1px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) right 10px top 10px/1px 16px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) left 10px bottom 10px/16px 1px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) left 10px bottom 10px/1px 16px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) right 10px bottom 10px/16px 1px no-repeat,
    linear-gradient(var(--ef-tick,#8A8A84),var(--ef-tick,#8A8A84)) right 10px bottom 10px/1px 16px no-repeat;
  opacity:.55;
}
html[data-dsh-endfield][data-ds-theme-source="dark"] .ef-tick{ --ef-tick:#6E6E68 }
.ef-hud .ef-hatch{
  position:absolute;left:auto;right:0;top:0;bottom:auto;width:56px;height:100%;pointer-events:none;
  background:repeating-linear-gradient(45deg,transparent 0 10px,var(--ef-hatch,rgba(22,22,22,.07)) 10px 11px);
  opacity:.9;
}
html[data-dsh-endfield][data-ds-theme-source="dark"] .ef-hatch{ --ef-hatch:rgba(236,236,234,.05) }

/* ---------- 0.45.0: 终末地工业编辑——全直角；切角只留"可点"元素（EF 芯片 / tab / 按钮）；浅色禁止黄线 ---------- */
html[data-dsh-endfield] .ef-dead-composer,
html[data-dsh-endfield] .ef-dead-dialog{
  clip-path:none!important;border-radius:0!important;
}
html[data-dsh-endfield] .ef-dead-composer::before,
html[data-dsh-endfield] .ef-dead-composer::after,
html[data-dsh-endfield] .ef-dead-dialog::before,
html[data-dsh-endfield] .ef-dead-dialog::after{
  clip-path:none!important;border-radius:0!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] a{
  text-decoration-color:rgba(22,22,22,.42)!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] a:hover{
  text-decoration-color:rgba(22,22,22,.72)!important;
}

/* ---------- 0.40.0: 字号层级校准（参照 typography.csv: Minimal Swiss / Developer Mono / Dashboard Data）---------- */
html[data-dsh-endfield] body { line-height: 1.72; letter-spacing: .01em; }
html[data-dsh-endfield] h1, html[data-dsh-endfield] h2, html[data-dsh-endfield] h3 { letter-spacing: -.012em; line-height: 1.34; }
html[data-dsh-endfield] h1 { line-height: 1.22; }
html[data-dsh-endfield] p, html[data-dsh-endfield] li { line-height: 1.78; }
html[data-dsh-endfield] pre { font-size: 12.5px; line-height: 1.62; letter-spacing: 0; }
html[data-dsh-endfield] pre code { letter-spacing: 0; }

/* ---------- 0.42.0: 侧栏选中咬合（只动选中项自身，不动主区容器）---------- */
html[data-dsh-endfield] [aria-current="page"] { transform: translateX(-2px); transition: transform .08s cubic-bezier(.2,.7,.2,1); }
html[data-dsh-endfield] [aria-current="page"]:hover { transform: translateX(-3px); }

/* ---------- 0.42.5 基线：只保留定位（扫描线的渐变/动画统一由 0.42.5 提供） ---------- */
html[data-dsh-endfield] .ef-row,html[data-dsh-endfield] [role="tab"],html[data-dsh-endfield] pre{position:relative}

html[data-dsh-endfield] .ef-label{position:relative;z-index:1;color:inherit}
html[data-dsh-endfield] .ef-row:hover{opacity:.82}
html[data-dsh-endfield] .ef-dock-btn{
  border:1px solid currentColor!important;
  font:700 12px/1 inherit!important;
  letter-spacing:.06em!important;
}


/* ---------- 0.30.0: tab index badges, absolutely positioned (no flow, no clipping) ---------- */
html[data-dsh-endfield] [role="tablist"]{counter-reset:ef-tab}
html[data-dsh-endfield] [role="tablist"] > [role="tab"]{position:relative;counter-increment:ef-tab}
html[data-dsh-endfield] [role="tablist"] > [role="tab"]::after{
  content:none!important;
  position:absolute;top:7px;right:6px;left:auto;z-index:2;
  font-family:Bahnschrift,"Segoe UI Variable Text",Consolas,monospace;
  font-size:8px;line-height:1;letter-spacing:.06em;
  opacity:.42;pointer-events:none;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"][aria-selected="true"]::after{
  opacity:.9;color:#161616;
}


/* 0.30.2: try to neutralise the app's own active-tab indicator line */
html[data-dsh-endfield] [role="tab"][aria-selected="true"]{box-shadow:none!important;background-image:none!important}
html[data-dsh-endfield] [role="tab"][aria-selected="true"]::before{
  background:none!important;border-color:transparent!important;box-shadow:none!important;content:none!important;
}


/* 0.30.3: markup shows no child/pseudo indicator -> kill borders & any top hairline on the active tab */
html[data-dsh-endfield] [role="tab"][aria-selected="true"],
html[data-dsh-endfield] [role="tab"][aria-selected="true"]:hover{
  border:0!important;
  border-top:0!important;
  outline:0!important;
  background-clip:padding-box!important;
  text-decoration:none!important;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"]::before{
  content:none!important;background:none!important;border:0!important;
}


/* 0.30.4: the line cannot be picked with the inspector -> pointer-events:none layer.
   Kill the tablist's own pseudos and any EMPTY non-tab child (indicator strips). */
html[data-dsh-endfield] [role="tablist"]::before,
html[data-dsh-endfield] [role="tablist"]::after{
  content:none!important;background:none!important;box-shadow:none!important;border:0!important;
}
html[data-dsh-endfield] [role="tablist"] > :not([role="tab"]):not(:has(*)){
  display:none!important;
}


/* 0.30.5: number inline, BEFORE the label text (no overlap with the blue line) */
html[data-dsh-endfield] [role="tablist"] > [role="tab"] > span::before{
  content:counter(ef-tab,decimal-leading-zero);
  font-family:Bahnschrift,"Segoe UI Variable Text",Consolas,monospace;
  font-size:8px;font-weight:600;line-height:1;letter-spacing:.06em;
  margin-right:5px;opacity:.45;vertical-align:1px;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"][aria-selected="true"] > span::before{
  opacity:.7;
}


/* 0.30.6: stop hunting the blue line — paint over the strip's top edge */
html[data-dsh-endfield] [role="tablist"]{position:relative}
html[data-dsh-endfield] [role="tablist"]::before{
  content:"";
  position:absolute;left:-8px;right:-8px;top:-3px;height:5px;
  background:var(--dsw-alias-bg-base,#141413);
  z-index:5;pointer-events:none;
}


/* ---------- 0.31.0: sidebar current row = yellow block + 3px ink bar (real DOM) ---------- */
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"]{
  border-radius:0!important;
  box-shadow:none!important;
}
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"]:hover{
  background:rgba(var(--ef-accent-rgb),.14)!important;
}
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"][aria-selected="true"],
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"].wnFoaW_selected{
  background:var(--ef-accent)!important;
  color:#161616!important;
  box-shadow:inset 3px 0 0 #161616!important;
}
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"][aria-selected="true"] *,
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"].wnFoaW_selected *{
  color:#161616!important;
  opacity:1!important;
}
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"][aria-selected="true"] svg,
html[data-dsh-endfield] [role="treeitem"][data-row-key^="session:"].wnFoaW_selected svg{
  color:#161616!important;
}


/* 0.31.1: section labels get a hairline rule to the right (records-list look) */
html[data-dsh-endfield] [class*="sectionLabel"]{
  display:flex!important;align-items:center;gap:8px;
}
html[data-dsh-endfield] [class*="sectionLabel"]::after{
  content:"";flex:1 1 auto;height:1px;background:currentColor;opacity:.18;
}
html[data-dsh-endfield] [class*="sectionLabel"]::before{opacity:.55}


/* ---------- 0.32.1: message footer ONLY (never the composer) ---------- */
html[data-dsh-endfield] [data-clock="end"]:has([class*="timeEnd"]){
  border-top:1px solid color-mix(in srgb, currentColor 10%, transparent)!important;
  padding-top:6px!important;
  gap:2px!important;
  align-items:center!important;
}
html[data-dsh-endfield] [data-clock="end"]:has([class*="timeEnd"]) [class*="timeEnd"]{
  font-family:Bahnschrift,"Segoe UI Variable Text",Consolas,monospace!important;
  font-variant-numeric:tabular-nums!important;
  font-size:10px!important;letter-spacing:.06em!important;opacity:.65;
}
html[data-dsh-endfield] [data-clock="end"]:has([class*="timeEnd"]) button{
  border-radius:0!important;
  transition:background-color .12s linear,color .12s linear;
}
html[data-dsh-endfield] [data-clock="end"]:has([class*="timeEnd"]) button:hover{
  background:rgba(var(--ef-accent-rgb),.16)!important;
  color:var(--dsw-alias-label-primary,#161616)!important;
}
html[data-dsh-endfield] [data-clock="end"]:has([class*="timeEnd"]) svg{width:14px!important;height:14px!important}


/* ---------- 0.34.0: markdown body only (semantic tags, no chrome hooks) ---------- */
html[data-dsh-endfield] blockquote{
  margin:10px 0!important;padding:2px 0 2px 12px!important;
  border-left:3px solid var(--dsw-alias-brand-primary,var(--ef-accent))!important;
  border-radius:0!important;background:transparent!important;
  color:var(--dsw-alias-label-secondary,#9A9A90)!important;
}
html[data-dsh-endfield] hr{
  border:0!important;border-top:1px solid color-mix(in srgb,currentColor 14%,transparent)!important;
  margin:14px 0!important;
}
html[data-dsh-endfield] table{
  border-collapse:collapse!important;font-size:12px!important;
}
html[data-dsh-endfield] th,html[data-dsh-endfield] td{
  border:1px solid color-mix(in srgb,currentColor 16%,transparent)!important;
  padding:4px 8px!important;border-radius:0!important;
}
html[data-dsh-endfield] th{
  background:color-mix(in srgb,currentColor 6%,transparent)!important;
  font-weight:600!important;letter-spacing:.02em;
}

.ef-hud .ef-bar{position:absolute;top:0;left:0;right:0;bottom:auto;height:3px;background:linear-gradient(90deg,#FF2FA0 0 28%,var(--ef-accent) 28% 72%,#35E0E0 72% 100%);}

/* ---------- 0.35.0: 新会话按钮方块化（真实节点） ---------- */
html[data-dsh-endfield] button[class*="newSession"]{
  border-radius:0!important;
  border:1px solid color-mix(in srgb,currentColor 42%,transparent)!important;
  background:transparent!important;
  box-shadow:none!important;
  transition:background-color .12s linear,border-color .12s linear!important;
}
html[data-dsh-endfield] button[class*="newSession"]:hover{
  background:color-mix(in srgb,var(--ef-accent) 14%,transparent)!important;
  border-color:currentColor!important;
}
html[data-dsh-endfield] button[class*="newSession"]:active{transform:none!important;}
html[data-dsh-endfield] button[class*="newSession"] [class*="newSessionShortcut"] kbd{
  border-radius:0!important;
  border:1px solid color-mix(in srgb,currentColor 30%,transparent);
  background:transparent;box-shadow:none!important;
  font-family:Bahnschrift,Consolas,monospace;font-size:10px;letter-spacing:.04em;
}
/* ---------- 0.36.0: 新会话按钮左右内缩 8px ---------- */
html[data-dsh-endfield] button[class*="newSession"]{
  box-sizing:border-box!important;
  width:calc(100% - 16px)!important;
  margin-left:8px!important;margin-right:8px!important;
}

`
    /* ---------- 0.59.0: 工业编辑全量视觉 ---------- */
    const EF60_CSS = `
/* 0.60.0 — 工业编辑 · 主题一致版 + 切换扫光（桌面实机 live 校过，2026-12-15） */

/* A. dark command rail — DARK THEME ONLY; targeted on sidebarCol because quietBars is
     removed while the pointer is inside the sidebar (that caused the black→white hover bug). */
html[data-dsh-endfield][data-ds-theme-source="dark"] [class*="sidebarCol"]{
  --dsw-alias-label-primary:#ECECE6;
  --dsw-alias-label-secondary:#A9A99F;
  --dsw-alias-label-tertiary:#828278;
  --dsw-alias-label-caption:#74746B;
  --dsw-alias-label-dimmed:#5A5A52;
  --dsw-alias-border-l1:#2F2F2A;
  --dsw-alias-border-l2:#48483F;
  --dsw-alias-bg-base:#101110;
  --dsw-alias-bg-layer-1:#1A1A18;
  --dsw-alias-bg-layer-2:#22221F;
  --dsw-alias-bg-overlay:#181816;
  --dsw-alias-hovercard-bg:#1B1B19;
  --dsw-alias-button-contrast-fill:#ECECE6;
  --dsw-alias-button-primary-dimmed:#6E6A00;
  --dsw-alias-button-primary-hover:var(--ef-accent-hover);
  --dsw-specific-input-major:#1B1B19;
  --dsw-specific-sidebar-fill:#101110;
  background:#101110!important;
  color:#ECECE6!important;
  border-right:1px solid #2F2F2A!important;
}

/* B. user message = theme-tinted paper block with yellow left rail (NOT inverted) */
html[data-dsh-endfield] [class*="userStack"] > [class*="bubble"]{
  background:color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1))!important;
  color:var(--dsw-alias-label-primary)!important;
  border:1px solid var(--dsw-alias-border-l2)!important;
  border-left:3px solid var(--ef-accent)!important;
  border-radius:0!important;
  box-shadow:none!important;
}

/* C. composer primary send button = yellow block; hover inverts (short mechanical swap) */
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_primary"]{
  background:var(--ef-accent)!important;
  color:#161616!important;
  border:1px solid #161616!important;
  border-radius:0!important;
  transition:background-color .16s linear,color .16s linear,border-color .16s linear,transform .06s linear;
}
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_primary"]:hover{
  background:#161616!important;color:var(--ef-accent)!important;border-color:var(--ef-accent)!important;
}
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_primary"]:active{transform:translateY(1px)}

/* D. neutralise leftover app-blue text tokens */
html[data-dsh-endfield][data-ds-theme-source="light"],html[data-dsh-endfield][data-ds-theme-source="light"] body{
  --dsw-alias-label-tertiary:#6C6C64;
  --dsw-alias-label-caption:#707068;
  --dsw-alias-label-dimmed:#B9B9B0;
  --dsw-alias-link:#161616;
  --dsw-alias-label-deep-diving:#6B5D00;
  --dsw-alias-label-deep-diving-shimmer:#9E8B00;
  --dsw-alias-state-business-primary:var(--ef-accent-dim);
  --dsw-alias-button-info-fill:#161616;
  --dsw-alias-button-info-hover:#000000;
  --dsw-alias-bg-layer-3:#E7E7E1;
  --dsw-alias-border-l3:#D2D2CA;
  --dsw-alias-border-l4:#DDDDD6;
  --dsw-alias-border-selected:#161616;
  --dsw-alias-label-primary-bluish:#161616;
}
html[data-dsh-endfield][data-ds-theme-source="dark"],html[data-dsh-endfield][data-ds-theme-source="dark"] body{
  --dsw-alias-label-tertiary:#8E8E84;
  --dsw-alias-label-caption:#828278;
  --dsw-alias-label-dimmed:#575750;
  --dsw-alias-link:var(--ef-accent);
  --dsw-alias-label-deep-diving:var(--ef-accent);
  --dsw-alias-label-deep-diving-shimmer:#A08A00;
  --dsw-alias-state-business-primary:var(--ef-accent);
  --dsw-alias-button-info-fill:var(--ef-accent);
  --dsw-alias-button-info-hover:var(--ef-accent-hover);
  --dsw-alias-bg-layer-3:#2C2C28;
  --dsw-alias-border-l3:#55554C;
  --dsw-alias-border-l4:#66665D;
  --dsw-alias-border-selected:var(--ef-accent);
  --dsw-alias-label-primary-bluish:#ECECE6;
}

/* E. masthead */
html[data-dsh-endfield] [class*="_crumbCurrent"]{
  font-size:22px!important;
  font-weight:800!important;
  line-height:30px!important;
  letter-spacing:-.015em!important;
  padding:0!important;
  color:var(--dsw-alias-label-primary)!important;
}
html[data-dsh-endfield] [class*="_crumbCurrent"]::before{
  content:"// ";
  font-family:var(--ef-latin);
  font-size:11px;
  letter-spacing:.12em;
  vertical-align:4px;
  margin-right:4px;
  opacity:.5;
}
html[data-dsh-endfield] [data-slot="conversation.header"] > header{
  border-bottom:1px solid var(--dsw-alias-border-l1);
}

/* F. masthead — dark theme only; light theme gets a white paper header instead */
html[data-dsh-endfield][data-ds-theme-source="dark"] [data-slot="conversation.header"] > header{
  --dsw-alias-label-primary:#ECECE6;
  --dsw-alias-label-secondary:#A9A99F;
  --dsw-alias-label-tertiary:#828278;
  --dsw-alias-label-caption:#74746B;
  --dsw-alias-border-l1:#2F2F2A;
  --dsw-alias-border-l2:#48483F;
  --dsw-alias-bg-layer-2:#22221F;
  --dsw-alias-interactive-bg-hover: rgba(var(--ef-accent-rgb),.12);
  background:#111110!important;
  color:#ECECE6!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] [data-slot="conversation.header"] > header{
  background:var(--dsw-alias-bg-layer-1)!important;
}

/* H. user request label (static — virtualised list makes counters dishonest) */
html[data-dsh-endfield] [class*="userStack"] > [class*="bubble"]::before{
  content:"REQ // USER INPUT";
  display:block;
  font-family:var(--ef-latin);
  font-size:8px; line-height:1; letter-spacing:.2em;
  opacity:.55; margin:0 0 4px;
}

/* I. giant header watermark */
html[data-dsh-endfield] [data-slot="conversation.header"] > header{position:relative;isolation:isolate;overflow:hidden}
html[data-dsh-endfield] [data-slot="conversation.header"] > header::after{
  content:"ENDFIELD";
  position:absolute; right:36px; bottom:-20px; z-index:-1;
  font-family:var(--ef-latin);
  font-weight:900; font-size:78px; line-height:1; letter-spacing:-.03em;
  color:var(--ef-accent); opacity:.085; pointer-events:none;
}
html[data-dsh-endfield][data-ds-theme-source="light"] [data-slot="conversation.header"] > header::after{
  color:var(--dsw-alias-label-primary); opacity:.055;
}

/* J. HUD tagline in the window title strip */
.ef-hud::after{
  content:"INDUSTRIAL EDITORIAL  //  DEEPSEEK HARNESS";
  position:absolute; top:15px; left:50%; transform:translateX(-50%);
  font-family:var(--ef-latin); font-size:9px; line-height:1; letter-spacing:.28em;
  color:var(--dsw-alias-label-tertiary); opacity:.55;
  pointer-events:none; white-space:nowrap;
}


/* K. sidebar blueprint hatch — per theme, on the always-present sidebarCol/root */
html[data-dsh-endfield][data-ds-theme-source="dark"] [class*="sidebarCol"] > div > div{
  background-image:repeating-linear-gradient(135deg, transparent 0 12px, rgba(var(--ef-accent-rgb),.022) 12px 13px)!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] [class*="sidebarCol"] > div > div{
  background-image:repeating-linear-gradient(135deg, transparent 0 12px, rgba(22,22,22,.022) 12px 13px)!important;
}

/* L. theme-switch light sweep (created by JS on data-ds-theme-source change) */
.ef-theme-wipe{position:fixed;inset:0;z-index:2147482990;pointer-events:none;overflow:hidden;contain:strict}
.ef-theme-wipe::before{
  content:"";position:absolute;top:0;bottom:0;left:0;width:46vw;
  background:linear-gradient(90deg,transparent 0%,color-mix(in srgb,var(--ef-accent) 18%,transparent) 45%,color-mix(in srgb,var(--ef-accent) 70%,transparent) 92%,var(--ef-accent) 99%,transparent 100%);
  animation:ef-theme-wipe .5s cubic-bezier(.7,0,.2,1) both;
}
@keyframes ef-theme-wipe{from{transform:translateX(-100%)}to{transform:translateX(240vw)}}
@media (prefers-reduced-motion:reduce){.ef-theme-wipe{display:none!important}}

/* M. light HUD corner label: yellow is invisible on paper, use ink */
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud::before{color:var(--dsw-alias-label-primary)!important;opacity:.55}

`
    /* ---------- 0.61.0: more composition + motion ---------- */
    const EF61_CSS = `
/* 0.61.0 — more industrial composition + more motion (live-verified) */

/* A. composer = framed command plate */
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_card"]{
  position:relative!important;
  box-sizing:border-box!important;
  background:var(--dsw-alias-bg-layer-1)!important;
  border:1px solid var(--dsw-alias-border-l2)!important;
  border-left-width:3px!important;
  border-image:linear-gradient(to right,var(--dsw-alias-label-primary) 3px,var(--dsw-alias-border-l2) 3px) 1 1 1 3!important;
  border-radius:0!important;
  box-shadow:none!important;
  transition:box-shadow .16s linear,background-color .16s linear;
}
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_card"]:focus-within{
  box-shadow:inset 0 0 0 1px var(--dsw-alias-label-primary)!important;
}
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_card"]::before{
  content:"// COMMAND INPUT";
  position:absolute; left:0; top:-16px;
  font-family:var(--ef-latin); font-size:9px; line-height:1; font-weight:700; letter-spacing:.2em;
  color:var(--dsw-alias-label-tertiary); pointer-events:none; white-space:nowrap;
}

/* B. sidebar panel entries: quiet index numerals, right-aligned */
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelList"]{counter-reset:efnav}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]{counter-increment:efnav;position:relative}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]::after{
  content:counter(efnav,decimal-leading-zero);
  position:absolute; right:2px; top:50%; transform:translateY(-50%);
  font-family:var(--ef-latin); font-size:8px; line-height:1; font-weight:700; letter-spacing:.12em;
  opacity:.30; pointer-events:none;
}

/* C. HUD typographic edge + measuring rail */
.ef-hud .ef-rail{
  position:absolute; right:7px; top:50%; transform:translateY(-50%);
  writing-mode:vertical-rl; text-orientation:mixed;
  font-family:var(--ef-latin); font-size:8px; line-height:1; font-weight:700; letter-spacing:.34em;
  color:var(--dsw-alias-label-tertiary); opacity:.55; pointer-events:none; white-space:nowrap;
}
.ef-hud .ef-rail::before{content:"ENDFIELD INDUSTRIES  //  INDUSTRIAL EDITORIAL"}
html[data-dsh-endfield][data-ds-theme-source="dark"] .ef-hud .ef-rail{color:#8E8E84}
.ef-hud .ef-tick::after{
  content:""; position:absolute; left:286px; top:148px; bottom:122px; width:6px;
  background:repeating-linear-gradient(to bottom,var(--ef-tick,#8A8A84) 0 1px,transparent 1px 12px);
  opacity:.5; pointer-events:none;
}

/* D. scroll progress hairline (JS sets scaleX) */
.ef-hud .ef-progress{
  position:fixed; left:0; right:0; top:3px; height:2px; background:var(--dsw-alias-label-primary);
  transform-origin:0 50%; transform:scaleX(0); opacity:.85; pointer-events:none;
  transition:transform .09s linear;
}
html[data-dsh-endfield][data-ds-theme-source="dark"] .ef-hud .ef-progress{background:var(--ef-accent)}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-progress{background:#161616}

/* E. new flow item entrance */
@keyframes ef-flow-in{
  from{opacity:0; transform:translateY(7px)}
  to{opacity:1; transform:translateY(0)}
}
html[data-dsh-endfield] [class*="_flowItem"].ef-enter{animation:ef-flow-in .26s cubic-bezier(.2,.7,.2,1) both}
@media (prefers-reduced-motion:reduce){
  html[data-dsh-endfield] [class*="_flowItem"].ef-enter{animation:none}
  .ef-hud .ef-progress{transition:none}
}

/* F. tab/button micro transitions */
html[data-dsh-endfield] [role="tab"]{transition:background-color .16s linear,color .16s linear,transform .08s linear}
html[data-dsh-endfield] [role="tab"]:active{transform:translateY(1px)}

`
    /* ---------- 0.62.0: hero poster + ambient motion ---------- */
    const EF62_CSS = `
/* 0.62.0 — hero poster + ambient motion + live clock (live-verified) */

/* HERO */
html[data-dsh-endfield] [class*="WOwLGG_stack"]{position:relative}
html[data-dsh-endfield] [class*="WOwLGG_titleGroup"] > span:first-child{
  display:inline-block;
  font-size:68px!important; line-height:1.02!important; font-weight:800!important; letter-spacing:-.03em!important;
  animation:ef-hero-in .5s cubic-bezier(.7,0,.2,1) both;
}
@keyframes ef-hero-in{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
html[data-dsh-endfield] [class*="WOwLGG_previewBadge"]{
  background:var(--ef-accent)!important; color:#161616!important; border:1px solid #161616!important; border-radius:0!important;
  font-weight:700!important; align-self:flex-start!important; margin-top:4px!important;
}
html[data-dsh-endfield] [class*="WOwLGG_headline"]::before{
  content:"// NEW SESSION  /  ENDFIELD TERMINAL";
  display:block; font-family:var(--ef-latin); font-size:10px; line-height:1; font-weight:700; letter-spacing:.24em;
  color:var(--dsw-alias-label-tertiary); margin:0 12px 0 0; opacity:.85; white-space:nowrap;
}
html[data-dsh-endfield] [class*="WOwLGG_stack"]::after{
  content:"00"; position:absolute; right:0; top:-104px; z-index:-1;
  font-family:var(--ef-latin); font-size:128px; line-height:1; font-weight:900; letter-spacing:-.06em;
  color:transparent; -webkit-text-stroke:1px var(--dsw-alias-border-l2); opacity:.55; pointer-events:none; user-select:none;
}

/* LIVE CLOCK in the title strip */
.ef-hud[data-ef-clock]::after{
  content:"INDUSTRIAL EDITORIAL  //  DEEPSEEK HARNESS  //  " attr(data-ef-clock)!important;
  font-size:8.5px!important;
}

/* sidebar numbering: hover wakes the index */
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]::after{transition:opacity .12s linear,transform .12s linear}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]:hover::after{opacity:.95!important;transform:translateY(-50%) translateX(-2px)}

/* right hatch: slow amber scanner */
.ef-hud .ef-hatch::after{
  content:""; position:absolute; left:0; right:0; top:-160px; height:160px; pointer-events:none;
  background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--ef-accent) 26%,transparent),transparent);
  animation:ef-hatch-scan 6.8s linear infinite;
}
@keyframes ef-hatch-scan{from{transform:translateY(0)}to{transform:translateY(calc(100vh + 160px))}}

/* pointer glow */
.ef-hud .ef-glow{
  position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(320px circle at var(--ef-mx,50%) var(--ef-my,40%), color-mix(in srgb,var(--dsw-alias-brand-primary) 5%, transparent), transparent 70%);
}

/* scroll parallax of the header watermark (JS writes --ef-scroll) */
html[data-dsh-endfield] [data-slot="conversation.header"] > header::after{
  transform:translateX(calc(var(--ef-scroll,0) * 26px));
}

/* richer theme switch: word flash */
.ef-theme-wipe::after{
  content:"ENDFIELD"; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%);
  font-family:var(--ef-latin); font-weight:900; font-size:min(16vw,230px); line-height:1; letter-spacing:-.04em;
  color:var(--dsw-alias-label-primary); opacity:0; animation:ef-theme-word .46s ease both; pointer-events:none; white-space:nowrap;
}
@keyframes ef-theme-word{0%{opacity:0}32%{opacity:.24}100%{opacity:0}}

@media (prefers-reduced-motion:reduce){
  html[data-dsh-endfield] [class*="WOwLGG_titleGroup"] > span:first-child{animation:none}
  .ef-hud .ef-hatch::after{animation:none;display:none}
  .ef-theme-wipe::after{animation:none;display:none}
}

`
    /* ---------- 0.63.0: research pass ---------- */
    const EF63_CSS = `
/* 0.63.0 — research pass: real Saira + yellow 00 slab + vertical ENDFIELD + hover wipe */
@font-face{font-family:'EF Saira';font-style:normal;font-weight:100 900;font-stretch:125%;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');}
html[data-dsh-endfield]{--ef-latin:'EF Saira','Bahnschrift','Segoe UI Variable Text',system-ui,sans-serif}

/* big vertical ENDFIELD — the character-screen ghost type */
html[data-dsh-endfield] .ef-hud .ef-rail{font-size:30px;line-height:.88;font-weight:900;letter-spacing:-.015em;opacity:.16;color:var(--dsw-alias-label-primary);text-transform:uppercase}
html[data-dsh-endfield] .ef-hud .ef-rail::before{content:"ENDFIELD"}
html[data-dsh-endfield][data-ds-theme-source="dark"] .ef-hud .ef-rail{color:#F4F4EA;opacity:.09}

/* yellow plate behind the hollow 00 — character-screen yellow slab */
html[data-dsh-endfield] [class*="WOwLGG_stack"]::before{
  content:"";position:absolute;right:-26px;top:-160px;width:200px;height:132px;z-index:-2;
  background:var(--ef-accent);clip-path:polygon(14% 0,100% 0,100% 100%,0 100%);pointer-events:none;
}
html[data-dsh-endfield] [class*="WOwLGG_stack"]::after{
  right:10px;top:-146px;font-size:116px;color:#161616!important;-webkit-text-stroke:0!important;opacity:1!important;z-index:-1
}

/* yellow wipe on nav hover — “黄色擦入” from the motion vocabulary */
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]{
  background-image:linear-gradient(90deg,var(--dsw-alias-brand-primary) 0 100%);
  background-repeat:no-repeat;background-size:0% 100%;
  transition:background-size .28s cubic-bezier(.7,0,.2,1);
}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]:hover{background-size:100% 100%!important;color:#161616!important}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]:hover *{color:#161616!important}
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]:hover::after{opacity:1!important}

`
    /* ---------- 1.0.0: terminal redesign ---------- */
    const EF100_CSS = `
/* 1.0.0 — terminal redesign: hatch wordmark + yellow chips + corner wedge + primary block */

/* 1 · header wordmark: hollow, diagonal-hatched ENDFIELD */
html[data-dsh-endfield] [data-slot="conversation.header"] > header::after{
  right:26px; bottom:-26px; font-size:96px; line-height:.9; letter-spacing:-.045em;
  color:transparent!important; opacity:1!important;
  -webkit-text-stroke:1.3px var(--ef-accent);
  background-image:repeating-linear-gradient(45deg,rgba(var(--ef-accent-rgb),.58) 0 1.5px,transparent 1.5px 6px);
  -webkit-background-clip:text; background-clip:text;
}
html[data-dsh-endfield][data-ds-theme-source="light"] [data-slot="conversation.header"] > header::after{
  -webkit-text-stroke-color:var(--dsw-alias-label-primary);
  background-image:repeating-linear-gradient(45deg,rgba(22,22,22,.42) 0 1.5px,transparent 1.5px 6px);
  opacity:.62!important;
}

/* 2 · top-left // ENDFIELD becomes a yellow tag */
html[data-dsh-endfield] .ef-hud::before{
  background:var(--ef-accent); color:#161616!important; opacity:1!important;
  padding:3px 6px 2px; line-height:1; font-size:9px!important; letter-spacing:.16em!important; font-weight:800!important;
}

/* 3 · user request: yellow eyebrow chip + ink corner bracket */
html[data-dsh-endfield] [class*="userStack"] > [class*="bubble"]{
  position:relative!important;
  border-left-width:1px!important;
  background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-1))!important;
}
html[data-dsh-endfield] [class*="userStack"] > [class*="bubble"]::before{
  display:inline-flex; align-items:center; box-sizing:border-box; height:18px; width:max-content;
  padding:0 8px; margin:0 0 8px;
  background:var(--ef-accent)!important; color:#161616!important; opacity:1!important;
  font-size:8px!important; line-height:1!important; letter-spacing:.16em!important; font-weight:800!important;
}
html[data-dsh-endfield] [class*="userStack"] > [class*="bubble"]::after{
  content:""; position:absolute; right:0; bottom:0; width:18px; height:18px; pointer-events:none;
  border-right:3px solid var(--ef-accent); border-bottom:3px solid var(--ef-accent);
}

/* 4 · composer: yellow triangle at top-right + localised eyebrow */
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_card"]::after{
  content:""; position:absolute; top:-1px; right:-1px; width:26px; height:26px;
  background:var(--ef-accent); clip-path:polygon(0 0,100% 0,100% 100%); pointer-events:none;
}
html[data-dsh-endfield] [data-slot="conversation.composer.bar"] [class*="_card"]::before{
  content:"// 指令输入 / COMMAND INPUT"!important; letter-spacing:.2em!important;
}

/* 5 · sidebar: readable index numerals + yellow new-session block */
html[data-dsh-endfield] [class*="sidebarCol"] [class*="panelEntry"]::after{
  font-size:10px; font-weight:800; opacity:.5; letter-spacing:.06em;
}
html[data-dsh-endfield] button.wtg9ga_newSession{
  background:var(--ef-accent)!important; color:#161616!important; border-color:#161616!important;
  box-shadow:4px 4px 0 -1px rgba(var(--ef-accent-rgb),.28)!important;
}
html[data-dsh-endfield] button.wtg9ga_newSession *{color:#161616!important}

/* 6 · active tab: angled cut */
html[data-dsh-endfield] [role="tab"][aria-selected="true"]{
  clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%)!important;
  padding-right:12px!important;
}

`
    /* ---------- 1.0.1: coherent clipped tab strip ---------- */
    const EF101_CSS = `
/* 1.0.1 — tabs: one clipped strip, same shape for every tab (gap 20 cancels -10px margins) */
html[data-dsh-endfield] [role="tablist"]{gap:20px!important}
html[data-dsh-endfield] [role="tablist"] > [role="tab"]{
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)!important;
  padding-right:13px!important;
  transition:background-color .16s linear,color .16s linear;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"][aria-selected="false"]{
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)!important;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"][aria-selected="false"]:hover{
  background:rgba(var(--ef-accent-rgb),.22)!important;
}
html[data-dsh-endfield] [role="tablist"] > [role="tab"][aria-selected="true"]:hover{
  background:var(--ef-accent)!important;
}

`
    /* ---------- 1.1.0: clear field ---------- */
    const EF110_CSS = `
/* 1.1.0 — clear field: delete the line-noise, keep a quiet plane + glow */

/* strip every repeating texture from the page background */
html[data-dsh-endfield] body,html[data-dsh-endfield] body[data-ds-dark-theme]{background-image:none!important;background-color:var(--dsw-alias-bg-base)!important}
html[data-dsh-endfield] :where(main,[role="log"],[data-conversation-region],[class*="transcript"],[class*="essageList"],[class*="essage-list"]){
  background-image:none!important;
}
html[data-dsh-endfield][data-ds-theme-source="dark"] [class*="sidebarCol"] > div > div,
html[data-dsh-endfield][data-ds-theme-source="light"] [class*="sidebarCol"] > div > div{
  background-image:none!important;
}
html[data-dsh-endfield] .ef-hud .ef-hatch{background-image:none!important}
html[data-dsh-endfield] .ef-hud .ef-tick::after{display:none!important}

/* one broad plane + one soft light — no repeated lines */
html[data-dsh-endfield] [class*="an3WzG_body"]{
  background-color:var(--dsw-alias-bg-base)!important;
  background-image:
    radial-gradient(680px 480px at 100% 0%, color-mix(in srgb,var(--dsw-alias-brand-primary) 7%, transparent) 0%, transparent 68%),
    linear-gradient(124deg, transparent 0% 74%, color-mix(in srgb,var(--dsw-alias-brand-primary) 3.5%, transparent) 74% 100%)!important;
  background-repeat:no-repeat!important;
  background-size:100% 100%!important;
}

/* giant active-tab numeral in the empty left gutter (real: active tab index) */
html[data-dsh-endfield] .ef-hud .ef-glow::before{
  content:attr(data-ef-no);
  position:absolute; left:292px; top:142px;
  font-family:var(--ef-latin); font-size:148px; line-height:.8; font-weight:900; letter-spacing:-.06em;
  color:var(--dsw-alias-label-primary); opacity:.09; pointer-events:none; white-space:nowrap;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-glow::before{opacity:.095}

`
    /* ---------- 1.2.0: header fit + light depth ---------- */
    const EF120_CSS = `
/* 1.2.0 — header wordmark fits its free zone; light theme colours deepened */

/* header: one clean solid ENDFIELD, inside the free zone (after tabs, before the utility icons) */
html[data-dsh-endfield] [data-slot="conversation.header"] > header::after{
  right:214px!important;
  bottom:2px!important;
  font-size:72px!important;
  line-height:.86!important;
  letter-spacing:-.035em!important;
  -webkit-text-stroke:0!important;
  background-image:none!important;
  -webkit-background-clip:border-box!important; background-clip:border-box!important;
  color:var(--dsw-alias-label-primary)!important;
  opacity:.09!important;
  white-space:nowrap!important;
  z-index:-1!important;
}
html[data-dsh-endfield][data-ds-theme-source="dark"] [data-slot="conversation.header"] > header::after{
  color:var(--ef-accent)!important; opacity:.13!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] [data-slot="conversation.header"] > header::after{
  color:var(--dsw-alias-label-primary)!important; opacity:.095!important;
}

/* light theme: deepen the warm field (was 7% halo + 3.5% plane) and the moving yellow scanner (was 26%) */
html[data-dsh-endfield][data-ds-theme-source="light"] [class*="an3WzG_body"]{
  background-image:
    radial-gradient(680px 480px at 100% 0%, color-mix(in srgb,var(--dsw-alias-brand-primary) 16%, transparent) 0%, transparent 68%),
    linear-gradient(124deg, transparent 0% 70%, color-mix(in srgb,var(--dsw-alias-brand-primary) 12%, transparent) 70% 100%)!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-hatch::after{
  background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--ef-accent) 62%,transparent),transparent)!important;
}

/* 1.4.0: light tokens moved to EF140_CSS and applied to BOTH html and body.
   (1.2.0 only wrote html, so body kept the softer TOKEN_CSS/EF60 values.) */

`
    /* ---------- 1.3.0: live pilot layer ---------- */
    const EF130_CSS = `
/* 1.3.0 — live pilot layer: reticle, parallax numeral, click pings, send sweep */

/* pointer light a bit stronger in light now that the field is deeper */
html[data-dsh-endfield] .ef-hud .ef-glow{
  background:radial-gradient(380px circle at var(--ef-mx,50%) var(--ef-my,40%), color-mix(in srgb,var(--dsw-alias-brand-primary) 7%, transparent), transparent 72%)!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-glow{
  background:radial-gradient(380px circle at var(--ef-mx,50%) var(--ef-my,40%), color-mix(in srgb,var(--dsw-alias-brand-primary) 12%, transparent), transparent 72%)!important;
}

/* corner-bracket reticle follows the pointer; fades after 1.8s idle (JS toggles data-ef-cursor) */
html[data-dsh-endfield] .ef-hud .ef-glow::after{
  content:""; position:absolute; left:var(--ef-mx,50%); top:var(--ef-my,40%); width:26px; height:26px; margin:-13px 0 0 -13px;
  --ef-reticle:var(--ef-accent);
  background:
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) left top/8px 1px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) left top/1px 8px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) right top/8px 1px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) right top/1px 8px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) left bottom/8px 1px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) left bottom/1px 8px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) right bottom/8px 1px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) right bottom/1px 8px no-repeat,
    linear-gradient(var(--ef-reticle),var(--ef-reticle)) 50% 50%/2px 2px no-repeat;
  opacity:0; transition:opacity .2s linear; pointer-events:none;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-glow::after{--ef-reticle:var(--ef-accent-deep)}
html[data-dsh-endfield] .ef-hud[data-ef-cursor="live"] .ef-glow::after{opacity:.9}

/* the giant tab numeral floats a few pixels against the pointer */
html[data-dsh-endfield] .ef-hud .ef-glow::before{
  transform:translate(calc(var(--ef-nx,0) * 12px), calc(var(--ef-ny,0) * 9px));
  transition:transform .28s cubic-bezier(.16,1,.3,1);
}

/* click ping: a square scanner ring on pressable things */
html[data-dsh-endfield] .ef-click-ping{
  position:fixed; z-index:2147482994; width:18px; height:18px; margin:-9px 0 0 -9px; box-sizing:border-box;
  border:2px solid var(--ef-accent); pointer-events:none; animation:ef-click-ping .46s cubic-bezier(.16,1,.3,1) both;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-click-ping{border-color:var(--ef-accent-deep)}
@keyframes ef-click-ping{
  from{opacity:.95; transform:rotate(45deg) scale(.3)}
  to{opacity:0; transform:rotate(45deg) scale(3.8)}
}

/* send pulse: a soft yellow light rises from the composer when you send */
html[data-dsh-endfield] .ef-send-sweep{
  position:fixed; z-index:2147482993; left:0; right:0; bottom:0; height:140px; pointer-events:none;
  background:linear-gradient(to top, transparent, color-mix(in srgb,var(--dsw-alias-brand-primary) 24%, transparent) 45%, transparent);
  animation:ef-send-sweep .55s cubic-bezier(.7,0,.2,1) both;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-send-sweep{
  background:linear-gradient(to top, transparent, color-mix(in srgb,var(--dsw-alias-brand-primary) 36%, transparent) 45%, transparent);
}
@keyframes ef-send-sweep{
  0%{opacity:0; transform:translateY(70px)}
  22%{opacity:1}
  100%{opacity:0; transform:translateY(-180px)}
}

@media (prefers-reduced-motion:reduce){
  html[data-dsh-endfield] .ef-hud .ef-glow::after{display:none}
  html[data-dsh-endfield] .ef-click-ping,html[data-dsh-endfield] .ef-send-sweep{display:none!important;animation:none!important}
  html[data-dsh-endfield] .ef-hud .ef-glow::before{transition:none}
}

`
    /* ---------- 1.4.0: high-contrast light palette ---------- */
    const EF140_CSS = `
/* 1.4.0 — HIGH-CONTRAST LIGHT.
   Tuned against WCAG 2.2 SC 1.4.3 (4.5:1 normal text) and 1.4.11 (3:1 non-text UI).
   The selector must include body: TOKEN_CSS sets the old LIGHT map on body directly,
   so an html-only override inherits into every descendant behind body's old value. */
html[data-dsh-endfield][data-ds-theme-source="light"],
html[data-dsh-endfield][data-ds-theme-source="light"] body{
  --dsw-alias-bg-base:#FBFBF7!important;
  --dsw-alias-bg-layer-1:#FFFFFF!important;
  --dsw-alias-bg-layer-2:#E3E3DA!important;
  --dsw-alias-bg-layer-3:#D6D6CB!important;
  --dsw-alias-bg-overlay:#FFFFFF!important;
  --dsw-alias-border-l1:#7F7F74!important;
  --dsw-alias-border-l2:#6F6F64!important;
  --dsw-alias-border-l3:#7B7B70!important;
  --dsw-alias-border-l4:#B3B3A8!important;
  --dsw-alias-border-selected:#080807!important;
  --dsw-alias-label-primary:#080807!important;
  --dsw-alias-label-secondary:#33332D!important;
  --dsw-alias-label-tertiary:#494941!important;
  --dsw-alias-label-caption:#56564D!important;
  --dsw-alias-label-dimmed:#89897E!important;
  --dsw-alias-label-primary-bluish:#080807!important;
  --dsw-alias-link:#080807!important;
  --dsw-alias-state-error-primary:#9E1B12!important;
  --dsw-alias-state-idle-primary:#5F5F55!important;
  --dsw-alias-state-success-primary:#0E5E33!important;
  --dsw-alias-state-warn-primary:#7A4C00!important;
  --dsw-alias-state-business-primary:#665E00!important;
  --dsw-alias-label-deep-diving:#5A4E00!important;
  --dsw-alias-button-info-fill:#080807!important;
  --dsw-alias-button-info-hover:#000000!important;
  --dsw-alias-button-contrast-fill:#080807!important;
  --dsw-specific-sidebar-fill:#E8E8DF!important;
}
`

    /* ---------- 1.5.0: signal orange light, focus, one spotlight, hierarchy ---------- */
    const EF150_CSS = `
/* 1.5.0 — LIGHT: 01 Signal orange; 2px ink focus; soft dividers; only one pointer effect. */
html[data-dsh-endfield]{
  --ef-accent:#FFFA00;
  --ef-accent-rgb:255,250,0;
  --ef-accent-deep:#8D8200;
  --ef-accent-hover:#EEE800;
  --ef-accent-dim:#6E6A00;
  --ef-focus:#FFFA00;
}
html[data-dsh-endfield][data-ds-theme-source="light"],
html[data-dsh-endfield][data-ds-theme-source="light"] body{
  --ef-accent:#F26B1D;
  --ef-accent-rgb:242,107,29;
  --ef-accent-deep:#9A3600;
  --ef-accent-hover:#FF8A3D;
  --ef-accent-dim:#B35A2D;
  --ef-focus:#100D09;
  --dsw-alias-bg-base:#FFF8EF!important;
  --dsw-alias-bg-layer-1:#FFFFFF!important;
  --dsw-alias-bg-layer-2:#EFE4D4!important;
  --dsw-alias-bg-layer-3:#E2D3BF!important;
  --dsw-alias-bg-overlay:#FFFFFF!important;
  --dsw-alias-border-l1:#9A8874!important;
  --dsw-alias-border-l2:#6B5B49!important;
  --dsw-alias-border-l3:#8F7E6A!important;
  --dsw-alias-border-l4:#C0AC96!important;
  --dsw-alias-border-selected:#100D09!important;
  --dsw-alias-label-primary:#100D09!important;
  --dsw-alias-label-secondary:#40362C!important;
  --dsw-alias-label-tertiary:#554737!important;
  --dsw-alias-label-caption:#635442!important;
  --dsw-alias-label-dimmed:#93826F!important;
  --dsw-alias-label-primary-bluish:#100D09!important;
  --dsw-alias-link:#100D09!important;
  --dsw-alias-state-error-primary:#9E1B12!important;
  --dsw-alias-state-idle-primary:#5F5F55!important;
  --dsw-alias-state-success-primary:#0E5E33!important;
  --dsw-alias-state-warn-primary:#7A4C00!important;
  --dsw-alias-state-business-primary:#9A3600!important;
  --dsw-alias-label-deep-diving:#7A3D00!important;
  --dsw-alias-label-deep-diving-shimmer:#B35A2D!important;
  --dsw-alias-button-info-fill:#100D09!important;
  --dsw-alias-button-info-hover:#000000!important;
  --dsw-alias-button-contrast-fill:#100D09!important;
  --dsw-specific-sidebar-fill:#F5EBDD!important;
}

/* 1.5.0 hierarchy: border-l1 was 3.9:1 everywhere and flattened layers.
   This middle step keeps l1 just over 3:1; strong outlines/focus stay in l2 / ink. */
html[data-dsh-endfield][data-ds-theme-source="light"] :where(input,textarea,select,[role="combobox"],[role="textbox"],[contenteditable="true"]){
  border-color:var(--dsw-alias-border-l2)!important;
}
/* 1.5.0 QA: dsh-tower's 10px 「当前」 chip used brand colour as text (2.89:1 on paper).
   In light switch it to accent-deep on its 10% accent tint. */
html[data-dsh-endfield][data-ds-theme-source="light"] .twr-chip{color:var(--ef-accent-deep)!important}

/* 1.5.0 — the ONE pointer effect: a spotlight using the deep orange, fading out after
   1.8s idle. Reticle, click ring, send sweep and numeral parallax are retired in 1.5.0. */
html[data-dsh-endfield] .ef-hud .ef-glow{
  background:radial-gradient(380px circle at var(--ef-mx,50%) var(--ef-my,40%), color-mix(in srgb,var(--ef-accent) 7%,transparent), transparent 72%)!important;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud .ef-glow{
  background:radial-gradient(380px circle at var(--ef-mx,50%) var(--ef-my,40%), color-mix(in srgb,var(--ef-accent-deep) 28%,transparent), transparent 72%)!important;
  opacity:0; transition:opacity .22s linear;
}
html[data-dsh-endfield][data-ds-theme-source="light"] .ef-hud[data-ef-pointer="live"] .ef-glow{opacity:1}
@media (prefers-reduced-motion:reduce){
  html[data-dsh-endfield] .ef-hud .ef-glow{transition:none}
}
`

    return {
      apply(ctx) {
        let tokens = null
        let visibilityBound = false
        let styleEl = null
        let on = true
        try { const v = localStorage.getItem(KEY); on = v === null ? true : v === '1' } catch (err) { on = true }

        /* 0.50.0: 自托管 Saira（latin 子集，variable wdth125/wght100-900）+ 1.33 字号阶梯 */
        const TYPO_CSS = [
          "html[data-dsh-endfield]{--ef-latin:Bahnschrift,'Bahnschrift SemiCondensed','Saira','Segoe UI Variable Text',system-ui,sans-serif;--ef-fs-xs:11px;--ef-fs-sm:12px;--ef-fs-md:16px;--ef-fs-lg:21px;--ef-fs-xl:28px}",
          ".ef-hud::before{font-family:var(--ef-latin)!important;font-size:var(--ef-fs-xs)!important;letter-spacing:.18em!important}",
          ".ef-tab-no{font-family:var(--ef-latin);font-size:10px;line-height:1;font-feature-settings:'tnum' 1}",
          "[data-clock=\"end\"] [class*=\"timeEnd\"]{font-family:var(--ef-latin)!important;font-size:var(--ef-fs-xs)!important;font-feature-settings:'tnum' 1;letter-spacing:.04em}",
          "[class*=\"sectionLabel\"]{font-size:var(--ef-fs-xs)!important;letter-spacing:.14em}"
        ].join('\n')

        function ensureStyle() {
          if (styleEl) return
          styleEl = document.createElement('style')
          styleEl.setAttribute('data-dsh-endfield-theme', '')
          styleEl.textContent = POLISH + '\n' + TOKEN_CSS + '\n' + TYPO_CSS + '\n' + EF60_CSS + '\n' + EF61_CSS + '\n' + EF62_CSS + '\n' + EF63_CSS + '\n' + EF100_CSS + '\n' + EF101_CSS + '\n' + EF110_CSS + '\n' + EF120_CSS + '\n' + EF140_CSS + '\n' + EF150_CSS
          document.head.appendChild(styleEl)
        }
        let mo = null
        let decorating = false
        function decorateTabs() {
          if (!on || decorating) return
          decorating = true
          try {
            document.querySelectorAll('[role="tablist"]').forEach((list) => {
              const tabs = Array.from(list.querySelectorAll(':scope > [role="tab"]'))
              tabs.forEach((tab, i) => {
                if (tab.querySelector(':scope > .ef-tab-no')) return
                let before = 'none'
                try { before = getComputedStyle(tab, '::before').content } catch (err) { before = 'none' }
                if (before && before !== 'none' && before !== 'normal') return
                const s = document.createElement('span')
                s.className = 'ef-tab-no'
                s.setAttribute('aria-hidden', 'true')
                s.textContent = String(i + 1).padStart(2, '0')
                tab.prepend(s)
              })
            })
          } finally { decorating = false }
        }
        function undecorateTabs() {
          document.querySelectorAll('.ef-tab-no').forEach((n) => n.remove())
        }
        let debounce = null
        function watchTabs() {
          if (mo) return
          mo = new MutationObserver(() => {
            if (debounce) return
            debounce = setTimeout(() => { debounce = null; decorateTabs() }, 250)
          })
          mo.observe(document.documentElement, { childList: true, subtree: true })
        }
        let restyleTimers = []
        function scheduleRestyle() {
          const run = () => {
            if (!on || !styleEl) return
            styleEl.remove(); styleEl = null; ensureStyle()
          }
          restyleTimers.push(requestAnimationFrame(run))
          restyleTimers.push(setTimeout(run, 80))
          restyleTimers.push(setTimeout(run, 600))
        }
        function clearRestyle() {
          restyleTimers.forEach((t) => { try { cancelAnimationFrame(t); clearTimeout(t) } catch (err) {} })
          restyleTimers = []
        }
        let hudEl = null
        function ensureHud() {
          const host = document.body || document.documentElement
          if (!host) return null
          if (hudEl && hudEl.isConnected) return hudEl
          const hud = document.createElement('div')
          hud.className = 'ef-hud'
          hud.setAttribute('data-ef-hud', '1')
          hud.setAttribute('aria-hidden', 'true')
          ;['ef-tick', 'ef-brackets', 'ef-hatch', 'ef-bar', 'ef-rail', 'ef-progress', 'ef-glow'].forEach((cls) => {
            const el = document.createElement('i')
            el.className = cls
            hud.appendChild(el)
          })
          host.appendChild(hud)
          hudEl = hud
          return hud
        }
        function removeHud() {
          if (hudEl && hudEl.parentNode) hudEl.parentNode.removeChild(hudEl)
          hudEl = null
        }
        /* 0.60.0: 主题切换扫光——data-ds-theme-source 变一次，扫一次；reduced-motion 不播 */
        let themeWatch = null
        let themeWipeTimer = 0
        function playThemeWipe() {
          try {
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
            document.querySelectorAll('.ef-theme-wipe').forEach((n) => n.remove())
            const el = document.createElement('div')
            el.className = 'ef-theme-wipe'
            el.setAttribute('aria-hidden', 'true')
            document.body.appendChild(el)
            themeWipeTimer = setTimeout(() => { el.remove() }, 700)
          } catch (err) {}
        }
        function ensureThemeWatch() {
          if (themeWatch) return
          let last = document.documentElement.getAttribute('data-ds-theme-source')
          themeWatch = new MutationObserver(() => {
            const next = document.documentElement.getAttribute('data-ds-theme-source')
            if (next === last) return
            last = next
            if (on) playThemeWipe()
          })
          themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ds-theme-source'] })
        }
        /* 0.61.0: scroll progress hairline + new-item entrance + boot wipe */
        let efScrollBound = false
        function updateEfScrollProgress() {
          try {
            if (!on || !hudEl) return
            const sc = document.querySelector('[class*="_scrollBody"]')
            const bar = hudEl.querySelector('.ef-progress')
            if (!sc || !bar) return
            const max = sc.scrollHeight - sc.clientHeight
            const ratio = max > 0 ? Math.min(1, Math.max(0, sc.scrollTop / max)) : 0
            bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')'
            document.documentElement.style.setProperty('--ef-scroll', ratio.toFixed(4))
          } catch (err) {}
        }
        function efOnScroll(e) {
          try {
            const t = e.target
            if (t && typeof t.className === 'string' && t.className.indexOf('scrollBody') >= 0) updateEfScrollProgress()
          } catch (err) {}
        }
        function bindEfScrollProgress() {
          if (!efScrollBound) {
            efScrollBound = true
            document.addEventListener('scroll', efOnScroll, true)
            window.addEventListener('resize', updateEfScrollProgress)
          }
          updateEfScrollProgress()
        }
        function unbindEfScrollProgress() {
          if (efScrollBound) {
            efScrollBound = false
            document.removeEventListener('scroll', efOnScroll, true)
            window.removeEventListener('resize', updateEfScrollProgress)
          }
        }
        let flowWatch = null
        let flowSeen = null
        function startFlowWatch() {
          try {
            if (flowWatch) return
            if (!flowSeen) flowSeen = new WeakSet()
            const seen = flowSeen
            document.querySelectorAll('[class*="_flowItem"]').forEach((n) => seen.add(n))
            flowWatch = new MutationObserver((records) => {
              if (!on) return
              for (const rec of records) {
                for (const node of rec.addedNodes) {
                  if (!node || node.nodeType !== 1) continue
                  const list = []
                  if (node.matches && node.matches('[class*="_flowItem"]')) list.push(node)
                  if (node.querySelectorAll) for (const el of node.querySelectorAll('[class*="_flowItem"]')) list.push(el)
                  for (const el of list) {
                    if (seen.has(el)) continue
                    seen.add(el)
                    el.classList.add('ef-enter')
                    setTimeout(() => { try { el.classList.remove('ef-enter') } catch (err) {} }, 520)
                  }
                }
              }
            })
            flowWatch.observe(document.body, { childList: true, subtree: true })
          } catch (err) {}
        }
        function stopFlowWatch() {
          if (flowWatch) { try { flowWatch.disconnect() } catch (err) {} flowWatch = null }
          document.querySelectorAll('.ef-enter').forEach((n) => n.classList.remove('ef-enter'))
        }
        /* 0.62.0: live clock + pointer glow */
        let efClockTimer = 0
        let efPointerBound = false
        function efStampClock() {
          try {
            if (!hudEl) return
            const d = new Date()
            const p2 = (n) => String(n).padStart(2, '0')
            hudEl.setAttribute('data-ef-clock', d.getFullYear() + '.' + p2(d.getMonth() + 1) + '.' + p2(d.getDate()) + '  ' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()))
          } catch (err) {}
        }
        function startEfClock() {
          efStampClock()
          if (!efClockTimer) efClockTimer = setInterval(efStampClock, 1000)
        }
        let efCursorTimer = 0
        function efOnPointerMove(e) {
          try {
            if (!on || !hudEl) return
            hudEl.style.setProperty('--ef-mx', e.clientX + 'px')
            hudEl.style.setProperty('--ef-my', e.clientY + 'px')
            if (hudEl.getAttribute('data-ef-pointer') !== 'live') hudEl.setAttribute('data-ef-pointer', 'live')
            if (efCursorTimer) clearTimeout(efCursorTimer)
            efCursorTimer = setTimeout(() => { if (hudEl) hudEl.removeAttribute('data-ef-pointer') }, 1800)
          } catch (err) {}
        }
        function startEfPointerGlow() {
          if (efPointerBound) return
          efPointerBound = true
          document.addEventListener('pointermove', efOnPointerMove, { passive: true })
        }
        /* 1.1.0: big gutter numeral reflects the active view tab index (real data) */
        let efTabNoWatch = null
        function updateEfTabNo() {
          try {
            if (!hudEl) return
            const glow = hudEl.querySelector('.ef-glow')
            if (!glow) return
            const active = document.querySelector('[class*="viewTabs"] > [role="tab"][aria-selected="true"]')
            let no = ''
            if (active && active.parentElement) {
              const peers = Array.from(active.parentElement.querySelectorAll(':scope > [role="tab"]'))
              const idx = peers.indexOf(active)
              if (idx >= 0) no = String(idx + 1).padStart(2, '0')
            }
            if (no) glow.setAttribute('data-ef-no', no)
            else glow.removeAttribute('data-ef-no')
          } catch (err) {}
        }
        function startEfTabNoWatch() {
          updateEfTabNo()
          if (efTabNoWatch) return
          efTabNoWatch = new MutationObserver(updateEfTabNo)
          efTabNoWatch.observe(document.body, { attributes: true, attributeFilter: ['aria-selected'], childList: true, subtree: true })
        }
        let bootWiped = false
        function paint() {
          document.documentElement.setAttribute('data-dsh-endfield', '1')
          try { ensureHud() } catch (err) { console.warn('[endfield-theme] hud mount failed', err) }
          ensureStyle()
          try { ensureThemeWatch() } catch (err) { console.warn('[endfield-theme] theme watch failed', err) }
          try { bindEfScrollProgress() } catch (err) {}
          try { startFlowWatch() } catch (err) {}
          try { startEfClock(); startEfPointerGlow() } catch (err) {}
          try { startEfTabNoWatch() } catch (err) {}
          if (!bootWiped) { bootWiped = true; setTimeout(playThemeWipe, 300) }
          scheduleRestyle()
          /* 0.21.1: tab numbering disabled — the injected badge forced tabs to wrap
             (label pushed to a second line, clipped by the tab bar). Keep the CSS
             but stop decorating until the tab DOM contract is known. */
          const theme = typeof ctx.get === 'function' ? ctx.get('theme') : undefined
          if (theme && typeof theme.overrideTokens === 'function') {
            const all = {}
            for (const k of Object.keys(LIGHT)) all[k] = { light: LIGHT[k], dark: DARK[k] }
            for (const s of SURFACE) {
              const [name, val] = s.split(':')
              all[name] = { light: val, dark: val }
            }
            try {
              if (tokens) tokens()
              tokens = theme.overrideTokens('dsh-endfield-theme', all)
            } catch (err) { console.warn('[endfield-theme] override failed', err) }
          }
          window.__DSH_ENDFIELD_APPLIED__ = '1.5.0'
          console.info('[endfield-theme] v1.5.0 on · hud layer + loader guard')
        }
        function unpaint() {
          if (tokens) { try { tokens() } catch (err) {} tokens = null }
          document.documentElement.removeAttribute('data-dsh-endfield')
          removeHud()
          if (styleEl) { styleEl.remove(); styleEl = null }
          clearRestyle()
          undecorateTabs()
          if (debounce) { clearTimeout(debounce); debounce = null }
          if (mo) { try { mo.disconnect() } catch (err) {} mo = null }
          if (themeWatch) { try { themeWatch.disconnect() } catch (err) {} themeWatch = null }
          if (themeWipeTimer) { clearTimeout(themeWipeTimer); themeWipeTimer = 0 }
          document.querySelectorAll('.ef-theme-wipe').forEach((n) => n.remove())
          unbindEfScrollProgress()
          stopFlowWatch()
          if (efClockTimer) { clearInterval(efClockTimer); efClockTimer = 0 }
          if (efPointerBound) { efPointerBound = false; document.removeEventListener('pointermove', efOnPointerMove) }
          if (efTabNoWatch) { try { efTabNoWatch.disconnect() } catch (err) {} efTabNoWatch = null }
          if (efCursorTimer) { clearTimeout(efCursorTimer); efCursorTimer = 0 }
          document.documentElement.style.removeProperty('--ef-scroll')
          console.info('[endfield-theme] off')
        }
        function setEnabled(next, persist) {
          on = !!next
          if (persist !== false) { try { localStorage.setItem(KEY, on ? '1' : '0') } catch (err) {} }
          if (on) paint(); else unpaint()

          /* 0.34.1: 首屏没吃到样式时自动补一遍，不必再手动开关 EF */
          const reensure = () => {
            try {
              if (localStorage.getItem(KEY) === '0') return
              paint()
            } catch (err) { /* ignore */ }
          }
          ;[0, 200, 800, 2000, 4000].forEach((t) => setTimeout(reensure, t))
          if (!visibilityBound) { visibilityBound = true; document.addEventListener('visibilitychange', reensure) }
        }
        setEnabled(on, false)
        ctx.effect(() => () => unpaint())


        /* ---- always-available floating control (does not depend on slots) ---- */
        let dockEl = null
        function buildDock() {
          if (dockEl || !document.body) return
          const wrap = document.createElement('div')
          wrap.setAttribute('data-dsh-endfield-dock', '')
          wrap.className = 'ef-dock'
          wrap.style.cssText = 'position:fixed;right:16px;bottom:104px;z-index:2147483001;font-family:var(--dsw-font-family,system-ui);'
          const panel = document.createElement('div')
          panel.className = 'ef-dock-panel'
          panel.style.cssText = 'display:none;position:absolute;right:0;bottom:44px;width:196px;padding:10px;background:var(--dsw-alias-bg-layer-1,#F4F4F2);color:var(--dsw-alias-label-primary,#161616);border:1px solid var(--dsw-alias-border-l2,#161616);box-shadow:none;'
          panel.innerHTML =
            '<div style="font:600 11px/1.2 inherit;letter-spacing:.12em;text-transform:uppercase;margin-bottom:8px">ENDFIELD THEME</div>' +
            '<div style="display:flex;gap:6px;margin-bottom:8px">' +
            '<button class="ef-row" data-ef="toggle" style="flex:1"><span class="ef-label">已开启</span></button>' +
            '</div>' +
            '<div style="display:flex;gap:6px">' +
            '<button class="ef-row" data-ef="light" style="flex:1"><span class="ef-label">浅色</span></button>' +
            '<button class="ef-row" data-ef="dark" style="flex:1"><span class="ef-label">深色</span></button>' +
            '</div>' +
            '<div style="font:400 10px/1.4 inherit;opacity:.6;margin-top:8px">独立于设置页，点 EF 可随时开关</div>'
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.textContent = 'EF'
          btn.className = 'ef-dock-btn'
          btn.style.cssText = 'width:38px;height:38px;cursor:pointer;border:1px solid currentColor;background:transparent;color:inherit;font:700 13px/1 inherit;letter-spacing:.04em;opacity:.85;'
          wrap.appendChild(panel)
          wrap.appendChild(btn)
          document.body.appendChild(wrap)
          dockEl = wrap

          const sync = () => {
            const b = panel.querySelector('[data-ef]')
            const bLabel = b.querySelector('.ef-label')
            if (bLabel) bLabel.textContent = on ? '已开启' : '已关闭'
            b.style.setProperty('--ef-chip-bg', on ? 'var(--ef-accent)' : 'var(--dsw-alias-bg-layer-2,#EDEDE9)')
              b.style.color = on ? '#161616' : 'var(--dsw-alias-label-primary,#161616)'
            b.style.color = on ? '#161616' : 'inherit'
            btn.style.background = on ? 'var(--ef-accent)' : 'transparent'
            btn.style.color = on ? '#161616' : 'inherit'
            btn.style.borderColor = on ? '#161616' : 'currentColor'
            btn.style.opacity = on ? '1' : '.85'
            let mode = 'light'
            try { mode = ctx.get('theme').getTheme().preference === 'dark' ? 'dark' : 'light' } catch (err) {}
            for (const m of ['light', 'dark']) {
              const el = panel.querySelector('[data-ef="' + m + '"]')
              const active = m === mode
              el.style.setProperty('--ef-chip-bg', active ? 'var(--ef-accent)' : 'var(--dsw-alias-bg-layer-2,#EDEDE9)')
              el.style.color = active ? '#161616' : 'var(--dsw-alias-label-primary,#161616)'
              el.style.borderColor = active ? '#161616' : 'currentColor'
            }
          }
          btn.addEventListener('click', (ev) => {
            ev.stopPropagation()
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none'
            sync()
          })
          panel.addEventListener('click', (ev) => {
            ev.stopPropagation()
            const host = ev.target && ev.target.closest ? ev.target.closest('[data-ef]') : null
            const t = host ? host.getAttribute('data-ef') : null
            if (!t) return
            if (t === 'toggle') setEnabled(!on, true)
            if (t === 'light' || t === 'dark') {
              let ok = false
              try { ctx.get('theme').setTheme(t); ok = true } catch (err) { console.warn('[endfield-theme] setTheme failed', err) }
              document.documentElement.setAttribute('data-ds-theme-source', t)
              document.body.setAttribute(t === 'dark' ? 'data-ds-dark-theme' : 'data-ds-light-theme', '')
              if (!ok) console.info('[endfield-theme] source attr forced', t)
            }
            sync()
          })
          document.addEventListener('click', (ev) => {
            if (dockEl && ev.target && dockEl.contains(ev.target)) return
            if (panel.style.display === 'block') panel.style.display = 'none'
          })
          sync()
        }
        ctx.effect(() => {
          buildDock()
          return () => { if (dockEl) { dockEl.remove(); dockEl = null } }
        }, 'endfield-theme: floating control')

        if (React) {
          function Row(props) {
            const [state, setState] = React.useState(on)
            let initialMode = 'light'
            try {
              const snap = ctx.get('theme').getTheme()
              initialMode = snap && snap.preference === 'dark' ? 'dark' : 'light'
            } catch (err) {}
            const [mode, setMode] = React.useState(initialMode)
            const toggle = () => { const next = !state; setState(next); setEnabled(next, true) }
            const pick = (m) => {
              setMode(m)
              try { ctx.get('theme').setTheme(m) } catch (err) { console.warn('[endfield-theme] setTheme failed', err) }
            }
            const btn = (key, active, label, onClick) => React.createElement('button', {
              key, type: 'button', onClick,
              style: {
                minWidth: '64px', padding: '6px 10px', cursor: 'pointer',
                font: '600 12px/1 var(--dsw-font-family, inherit)', letterSpacing: '.08em',
                color: active ? '#161616' : 'inherit',
                background: active ? 'var(--ef-accent)' : 'transparent',
                border: '1px solid ' + (active ? '#161616' : 'currentColor'),
                borderRadius: 0, marginLeft: '6px'
              }
            }, label)
            return React.createElement('div', {
              style: {
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: '16px', padding: '12px 0', borderTop: '1px solid rgba(128,128,128,.25)', flexWrap: 'wrap'
              }
            }, [
              React.createElement('div', { key: 'text', style: { display: 'flex', flexDirection: 'column', gap: '2px' } }, [
                React.createElement('span', { key: 't', style: { fontSize: '13px', fontWeight: 600, letterSpacing: '.04em' } }, '终末地主题 / ENDFIELD'),
                React.createElement('span', { key: 'd', style: { fontSize: '12px', opacity: .65 } }, '直角、纸白、单一荧光黄；右侧可切换浅色/深色')
              ]),
              React.createElement('div', { key: 'ctl', style: { display: 'flex', alignItems: 'center' } }, [
                btn('on', state, state ? '已开启' : '已关闭', toggle),
                btn('light', mode === 'light', '浅色', () => pick('light')),
                btn('dark', mode === 'dark', '深色', () => pick('dark'))
              ])
            ])
          }
          try {
            ctx.effect(() => ctx.slots.inject('settings.general.item', () => ctx.slots.register({
              name: 'settings.general.item',
              id: 'endfield-theme',
              order: 40
            }, Row)))
            console.info('[endfield-theme] settings row registered')
          } catch (err) { console.warn('[endfield-theme] settings row failed', err) }
        }
      }
    }
  }
})

/* ---------- 0.49.0: 加载加固 ----------
   0.46.0 的死法是：entry 停在 loading、页面连 bundle 请求都没有。这版把
   "装载器缺失 / 注册抛错" 从静默失败变成可重试 + 可观测。 */
;(function bootEndfield(attempt) {
  const loader = window.__ModuleLoader__
  if (!loader || typeof loader.load !== 'function') {
    if (attempt < 40) { setTimeout(() => bootEndfield(attempt + 1), 250); return }
    console.warn('[endfield-theme] __ModuleLoader__ unavailable after 10s; skipped')
    return
  }
  if (window.__DSH_ENDFIELD_REGISTERED__) return
  window.__DSH_ENDFIELD_REGISTERED__ = true
  try {
    loader.load(__efModule)
    console.info('[endfield-theme] module registered (v1.5.0)')
  } catch (err) {
    window.__DSH_ENDFIELD_REGISTERED__ = false
    console.error('[endfield-theme] registration failed', err)
  }
})(0)
