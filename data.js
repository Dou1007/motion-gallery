window.EFFECTS = [
  {
    "id": "stack",
    "cat": "overlay",
    "en": "Bottom Sheet Swap",
    "zh": "底部菜单与历史记录切换",
    "goalEn": "Raise the action sheet from the bottom, swap it for history and return. Keep the backdrop dimmed.",
    "goalZh": "底部菜单先上升，切换历史记录后回到菜单",
    "params": [
      {
        "k": "Out",
        "v": "translateY(0 → 105%) · 100ms"
      },
      {
        "k": "In",
        "v": "translateY(105% → 0) · 300ms · delay 100ms"
      },
      {
        "k": "Backdrop",
        "v": "opacity 0 → 0.54 · 300ms · hold during swap"
      },
      {
        "k": "复用",
        "v": "共用背景遮罩，最后一层关闭后再撤掉遮罩。"
      }
    ],
    "specEn": "Slide up 300ms · exit down 100ms · persistent scrim",
    "specZh": "底部上升 300ms · 旧面板下收 100ms · 遮罩保持",
    "source": "Love8 › 宠物组 › 弹窗叠加",
    "code": "// Both sheets are anchored at bottom: 0. Keep the backdrop in place.\nfunction swapSheet(current, next) {\n  const easing = 'cubic-bezier(.25,.1,.25,1)';\n  current.animate({transform:['none','translateY(105%)']}, {duration:100,easing,fill:'forwards'});\n  next.animate({transform:['translateY(105%)','none']}, {duration:300,delay:100,easing,fill:'both'});\n}",
    "video": "assets/v/stack.mp4",
    "poster": "assets/c/stack.jpg",
    "duration": 5.267,
    "block": "进入",
    "aspect": 2.174129353233831,
    "focus": "center 45%",
    "anchor": "bottom",
    "number": 1,
    "aliases": "弹层菜单 Overlays 面板与抽屉 Sheets and drawers 底部面板接续切换 Bottom sheet replacement"
  },
  {
    "id": "switch",
    "cat": "button",
    "en": "State Switch",
    "zh": "按钮状态切换",
    "goalEn": "a button and its label swapping to the next step",
    "goalZh": "按钮和文案一起切到下一步",
    "params": [
      {
        "k": "Old",
        "v": "opacity 1→0 · 200ms"
      },
      {
        "k": "New",
        "v": "opacity 0→1 · 300ms"
      },
      {
        "k": "Rise",
        "v": "y 20→0 · 500ms"
      },
      {
        "k": "Offset",
        "v": "50ms"
      },
      {
        "k": "复用",
        "v": "由实际状态触发切换，在交接期间只让当前操作响应点击。"
      }
    ],
    "specEn": "old 200 out · new 300 in + y 500, offset 50",
    "specZh": "旧 200 出 · 新 300 进 + Y 500，错 50",
    "source": "Catzy › 产品组 › 呼吸按钮切换",
    "code": "old.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});\nnext.animate([{opacity:0},{opacity:1}],{duration:300,delay:50,fill:'forwards'});\nnext.animate([{transform:'translateY(20px)'},{transform:'translateY(0)'}],{duration:500,delay:50,fill:'forwards'});",
    "video": "assets/v/switch.mp4",
    "poster": "assets/c/switch.jpg",
    "duration": 3.033,
    "block": "呼吸-完成（提问） → 呼吸-完成（提问） 2",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "bottom",
    "number": 2,
    "aliases": "点击选择 Controls 按钮反馈 Button feedback 按钮内容淡入切换 Button content transition"
  },
  {
    "id": "stagger",
    "cat": "list",
    "en": "List Stagger",
    "zh": "列表错开入场",
    "goalEn": "a list whose rows land one after another",
    "goalZh": "一行接一行落下的列表",
    "params": [
      {
        "k": "Row",
        "v": "opacity 600ms + y 24→0 600ms ease-out"
      },
      {
        "k": "Gap",
        "v": "100ms per row"
      },
      {
        "k": "复用",
        "v": "只处理首屏可见内容。列表过长时限制总等待时间。"
      }
    ],
    "specEn": "opacity 600ms + y 24→0 600ms · stagger 100ms",
    "specZh": "透明度 600ms + Y 24→0 600ms · 错 100ms",
    "source": "Catzy › 产品组 › 引导页",
    "code": ".row{animation:row-in .6s cubic-bezier(0,0,0,1) both;animation-delay:calc(var(--i) * 100ms)}\n@keyframes row-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}",
    "video": "assets/v/stagger.mp4",
    "poster": "assets/c/stagger.jpg",
    "duration": 3,
    "block": "预览",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "family": "stagger",
    "anchor": "center",
    "number": 3,
    "aliases": "内容呈现 Content 列表与卡片 Lists and cards 内容错峰上浮 Staggered content entrance"
  },
  {
    "id": "td-texts-reveal",
    "origin": "transitions",
    "cat": "text",
    "en": "Texts reveal",
    "zh": "文字揭示",
    "goalEn": "Two lines rise with offset stagger",
    "goalZh": "两行文字错峰上升",
    "params": [
      {
        "k": "stagger-dur",
        "v": "500ms"
      },
      {
        "k": "stagger-distance",
        "v": "12px"
      },
      {
        "k": "stagger-stagger",
        "v": "40ms"
      },
      {
        "k": "stagger-blur",
        "v": "3px"
      },
      {
        "k": "stagger-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Two lines rise with offset stagger",
    "specZh": "两行文字错峰上升",
    "source": "Transitions.dev › Texts › Texts reveal",
    "url": "https://transitions.dev/detail.html?t=texts-reveal",
    "code": "/* Transitions.dev — Texts reveal */\n\n/*\n  Usage:\n    <div class=\"t-stagger\">\n      <strong class=\"t-stagger-line t-stagger-line--1\">…</strong>\n      <span class=\"t-stagger-line t-stagger-line--2\">…</span>\n    </div>\n\n  State:\n    - Add `.is-shown` to play the staggered entrance.\n    - Add `.is-hiding` (and remove `.is-shown`) to fade\n      out in place over a short 200ms — independent of the\n      entrance timing so the exit doesn't replay the stagger.\n\n  Add more lines by adding `.t-stagger-line--N` with\n  `transition-delay: calc(var(--stagger-stagger) * (N - 1))`.\n*/\n\n:root {\n  --stagger-dur: 500ms;\n  --stagger-distance: 12px;\n  --stagger-stagger: 40ms;\n  --stagger-blur: 3px;\n  --stagger-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* Lines start translated down + blurred + invisible; .is-shown\n   on the parent flips them to their resting state. The second\n   line's transition-delay holds it back by --stagger-stagger\n   so the eye lands on the headline first. */\n.t-stagger-line {\n  display: block;\n  opacity: 0;\n  transform: translateY(var(--stagger-distance));\n  filter: blur(var(--stagger-blur));\n  transition:\n    opacity   var(--stagger-dur) var(--stagger-ease),\n    transform var(--stagger-dur) var(--stagger-ease),\n    filter    var(--stagger-dur) var(--stagger-ease);\n  will-change: transform, opacity, filter;\n}\n.t-stagger-line--2 { transition-delay: var(--stagger-stagger); }\n\n.t-stagger.is-shown .t-stagger-line {\n  opacity: 1;\n  transform: translateY(0);\n  filter: blur(0);\n}\n/* Exit decouples from the stagger: same fade for every line,\n   no Y return, no blur — so the disappearance reads as a\n   single quiet fade instead of a reverse reveal. */\n.t-stagger.is-hiding .t-stagger-line {\n  opacity: 0;\n  transform: translateY(0);\n  filter: blur(0);\n  transition:\n    opacity 200ms ease,\n    transform 0s linear,\n    filter 0s linear;\n  transition-delay: 0s;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-stagger-line { transition: none !important; }\n}",
    "video": null,
    "duration": 0.5,
    "block": "Texts",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 3
  },
  {
    "id": "l8-photo-deck",
    "origin": "dingtalk",
    "cat": "card",
    "en": "Photo Deck Deal",
    "zh": "照片卡片飞入",
    "goalEn": "photo cards flying in with spring and rotation after a battle",
    "goalZh": "结算时照片卡片带旋转弹入",
    "params": [
      {
        "k": "Background",
        "v": "X 0→1 · 700ms · default"
      },
      {
        "k": "Card",
        "v": "Y 40pt↓ + Angle -5→0 · spring Tension[150] Friction[12]"
      },
      {
        "k": "Card 1",
        "v": "Y 88pt↓ + X 84pt→ + Angle -17→-4 · spring(150,12)"
      },
      {
        "k": "Opacity",
        "v": "0→1 · 300ms · default"
      }
    ],
    "specEn": "cards spring in (T150/F12) with rotation · bg slide 700",
    "specZh": "卡片弹性飞入（T150/F12）+ 旋转 · 背景 700 横移",
    "source": "Love8 › 交互文档 › 控件 › 2、展示控件 › Love8-冒险结算页照片交互",
    "code": "card.animate([{opacity:0,transform:'translate(84px,88px) rotate(-17deg) scale(1.04)'},\n  {opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.34,1.3,.64,1)',fill:'both'});",
    "video": null,
    "frameOnly": true,
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "deck",
    "reuse": "mid",
    "anchor": "center",
    "number": 3
  },
  {
    "id": "f13",
    "cat": "card",
    "zh": "卡片原位展开与收起",
    "en": "In-place card expansion",
    "goalZh": "点击卡片，从原位置放大显示详情，背景轻微缩小。关闭时卡片缩回列表原位。",
    "goalEn": "Expand a card into its detail view as the background recedes. Collapse it back into its original position.",
    "specZh": "Scale X .529 / Y .435 → 1",
    "specEn": "Scale X .529 / Y .435 → 1",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F13 共享元素 卡片转场 卡片展开 容器变换 Figma 时间轴导出 点击卡片，从原位置放大显示详情，背景轻微缩小。关闭时卡片缩回列表原位。 页面转场 Transitions 页面进退 Page navigation",
    "origin": "figma",
    "video": "assets/famjoy/F13.mp4",
    "duration": 2.4,
    "block": "F13",
    "code": "/* Group 2147227681 · 1018:42707 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 1)); transform-origin: 50% 50%; animation: kf_1018_42707_scale_0 2.4s linear; animation-iteration-count: infinite; @keyframes kf_1018_42707_scale_0 { 0% { --scale-transform: 1; } 4.167% { animation-timing-function: ease; --scale-transform: 1; } 16.668% { --scale-transform: 0.95; } 50% { animation-timing-function: ease; --scale-transform: 0.95; } 66.667% { --scale-transform: 1; } 100% { --scale-transform: 1; } }\n\n/* 留言卡片 · 1018:40654 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 1)); transform-origin: 50% 50%; animation: kf_1018_40654_opacity_0 2.4s linear, kf_1018_40654_scale_0 2.4s linear, kf_1018_40654_translate_0 2.4s linear; animation-iteration-count: infinite; @keyframes kf_1018_40654_opacity_0 { 0% { opacity: 1; } 4.167% { animation-timing-function: ease-in-out; opacity: 1; } 8.333% { opacity: 0; } 54.181% { animation-timing-function: ease-in-out; opacity: 0; } 58.764% { opacity: 1; } 100% { opacity: 1; } } @keyframes kf_1018_40654_scale_0 { 0% { --scale-transform: 1; } 4.167% { --scale-transform: 1; } 5.556% { --scale-transform: 1.127641; } 6.944% { --scale-transform: 1.369271; } 8.333% { --scale-transform: 1.591712; } 9.722% { --scale-transform: 1.743963; } 11.111% { --scale-transform: 1.824027; } 12.5% { --scale-transform: 1.851203; } 13.889% { --scale-transform: 1.848415; } 15.278% { --scale-transform: 1.833725; } 16.667% { --scale-transform: 1.818098; } 18.055% { --scale-transform: 1.806435; } 19.444% { --scale-transform: 1.799704; } 20.833% { --scale-transform: 1.796938; } 22.222% { --scale-transform: 1.796622; } 23.611% { --scale-transform: 1.797431; } 25% { --scale-transform: 1.79849; } 26.389% { --scale-transform: 1.79936; } 27.778% { --scale-transform: 1.799906; } 29.166% { --scale-transform: 1.800164; } 50% { --scale-transform: 1.800227; } 51.388% { --scale-transform: 1.700906; } 52.777% { --scale-transform: 1.496858; } 54.166% { --scale-transform: 1.286429; } 55.555% { --scale-transform: 1.119497; } 56.944% { --scale-transform: 1.010943; } 58.333% { --scale-transform: 0.955148; } 59.722% { --scale-transform: 0.937656; } 61.111% { --scale-transform: 0.942872; } 62.499% { --scale-transform: 0.958097; } 63.888% { --scale-transform: 0.974868; } 65.277% { --scale-transform: 0.988683; } 66.666% { --scale-transform: 0.997983; } 66.667% { --scale-transform: 0.997987; } 68.055% { --scale-transform: 1.003003; } 69.444% { --scale-transform: 1.004805; } 70.833% { --scale-transform: 1.004626; } 72.222% { --scale-transform: 1.003513; } 73.61% { --scale-transform: 1.002187; } 74.999% { --scale-transform: 1.001051; } 76.388% { --scale-transform: 1.000259; } 77.777% { --scale-transform: 0.999812; } 79.166% { --scale-transform: 0.999634; } 80.555% { --scale-transform: 1; } 100% { --scale-transform: 1; } } @keyframes kf_1018_40654_translate_0 { 0% { translate: 0px 0px; } 4.167% { animation-timing-function: ease; translate: 0px 0px; } 12.501% { translate: 93px -106px; } 50% { animation-timing-function: ease; translate: 93px -106px; } 66.667% { translate: 0px 0px; } 100% { translate: 0px 0px; } }\n\n/* 蒙层 · 1018:40863 */\nanimation: kf_1018_40863_opacity_0 2.4s linear; animation-iteration-count: infinite; @keyframes kf_1018_40863_opacity_0 { 0% { animation-timing-function: ease; opacity: 0; } 12.501% { opacity: 1; } 50% { animation-timing-function: ease-in; opacity: 1; } 54.181% { opacity: 0; } 100% { opacity: 0; } }\n\n/* 关闭按钮 · 1018:40864 */\nanimation: kf_1018_40864_opacity_0 2.4s linear; animation-iteration-count: infinite; @keyframes kf_1018_40864_opacity_0 { 0% { opacity: 0; } 4.167% { animation-timing-function: ease; opacity: 0; } 12.501% { opacity: 1; } 50% { animation-timing-function: ease-in; opacity: 1; } 54.181% { opacity: 0; } 100% { opacity: 0; } }\n\n/* 卡片展开 · 1018:40866 */\n@property --scaleX-transform { syntax: '<number>'; initial-value: 1; inherits: false; } @property --scaleY-transform { syntax: '<number>'; initial-value: 1; inherits: false; } --scaleX-transform: 0.529412; --scaleY-transform: 0.434783; translate: -95px 106px; transform: var(--motion-layout-transform, translate(0px)) scaleX(var(--scaleX-transform, 0.529412)) scaleY(var(--scaleY-transform, 0.434783)); transform-origin: 50% 50%; animation: kf_1018_40866_opacity_0 2.4s linear, kf_1018_40866_scaleX_0 2.4s linear, kf_1018_40866_scaleY_0 2.4s linear, kf_1018_40866_translate_0 2.4s linear; animation-iteration-count: infinite; @keyframes kf_1018_40866_opacity_0 { 0% { opacity: 0; } 4.167% { animation-timing-function: ease-in-out; opacity: 0; } 8.333% { opacity: 1; } 54.181% { animation-timing-function: ease-in-out; opacity: 1; } 58.764% { opacity: 0; } 100% { opacity: 0; } } @keyframes kf_1018_40866_scaleX_0 { 0% { --scaleX-transform: 0.529412; } 4.167% { --scaleX-transform: 0.529412; } 5.556% { --scaleX-transform: 0.604494; } 6.944% { --scaleX-transform: 0.74663; } 8.333% { --scaleX-transform: 0.877478; } 9.722% { --scaleX-transform: 0.967037; } 11.111% { --scaleX-transform: 1.014134; } 12.5% { --scaleX-transform: 1.030119; } 13.889% { --scaleX-transform: 1.028479; } 15.278% { --scaleX-transform: 1.019838; } 16.667% { --scaleX-transform: 1.010646; } 18.055% { --scaleX-transform: 1.003785; } 19.444% { --scaleX-transform: 0.999826; } 20.833% { --scaleX-transform: 0.998199; } 22.222% { --scaleX-transform: 0.998013; } 23.611% { --scaleX-transform: 0.998489; } 25% { --scaleX-transform: 0.999112; } 26.389% { --scaleX-transform: 0.999623; } 27.778% { --scaleX-transform: 0.999945; } 50% { --scaleX-transform: 1.000096; } 51.388% { --scaleX-transform: 0.941709; } 52.777% { --scaleX-transform: 0.821681; } 54.166% { --scaleX-transform: 0.697899; } 55.555% { --scaleX-transform: 0.599704; } 56.944% { --scaleX-transform: 0.535849; } 58.333% { --scaleX-transform: 0.503028; } 59.722% { --scaleX-transform: 0.492739; } 61.111% { --scaleX-transform: 0.495807; } 62.499% { --scaleX-transform: 0.504763; } 63.888% { --scaleX-transform: 0.514628; } 65.277% { --scaleX-transform: 0.522755; } 66.666% { --scaleX-transform: 0.528226; } 66.667% { --scaleX-transform: 0.528228; } 68.055% { --scaleX-transform: 0.531178; } 69.444% { --scaleX-transform: 0.532238; } 70.833% { --scaleX-transform: 0.532133; } 72.222% { --scaleX-transform: 0.531478; } 73.61% { --scaleX-transform: 0.530698; } 74.999% { --scaleX-transform: 0.53003; } 76.388% { --scaleX-transform: 0.529564; } 77.777% { --scaleX-transform: 0.529302; } 100% { --scaleX-transform: 0.529197; } } @keyframes kf_1018_40866_scaleY_0 { 0% { --scaleY-transform: 0.434783; } 4.167% { --scaleY-transform: 0.434783; } 5.556% { --scaleY-transform: 0.524963; } 6.944% { --scaleY-transform: 0.69568; } 8.333% { --scaleY-transform: 0.85284; } 9.722% { --scaleY-transform: 0.960409; } 11.111% { --scaleY-transform: 1.016976; } 12.5% { --scaleY-transform: 1.036176; } 13.889% { --scaleY-transform: 1.034206; } 15.278% { --scaleY-transform: 1.023828; } 16.667% { --scaleY-transform: 1.012787; } 18.055% { --scaleY-transform: 1.004547; } 19.444% { --scaleY-transform: 0.999791; } 20.833% { --scaleY-transform: 0.997837; } 22.222% { --scaleY-transform: 0.997614; } 23.611% { --scaleY-transform: 0.998185; } 25% { --scaleY-transform: 0.998933; } 26.389% { --scaleY-transform: 0.999547; } 27.778% { --scaleY-transform: 0.999934; } 50% { --scaleY-transform: 1.000116; } 51.388% { --scaleY-transform: 0.929988; } 52.777% { --scaleY-transform: 0.785824; } 54.166% { --scaleY-transform: 0.637151; } 55.555% { --scaleY-transform: 0.51921; } 56.944% { --scaleY-transform: 0.442514; } 58.333% { --scaleY-transform: 0.403093; } 59.722% { --scaleY-transform: 0.390735; } 61.111% { --scaleY-transform: 0.394421; } 62.499% { --scaleY-transform: 0.405177; } 63.888% { --scaleY-transform: 0.417027; } 65.277% { --scaleY-transform: 0.426787; } 66.666% { --scaleY-transform: 0.433358; } 66.667% { --scaleY-transform: 0.43336; } 68.055% { --scaleY-transform: 0.436904; } 69.444% { --scaleY-transform: 0.438177; } 70.833% { --scaleY-transform: 0.438051; } 72.222% { --scaleY-transform: 0.437265; } 73.61% { --scaleY-transform: 0.436328; } 74.999% { --scaleY-transform: 0.435525; } 76.388% { --scaleY-transform: 0.434966; } 77.777% { --scaleY-transform: 0.43465; } 79.166% { --scaleY-transform: 0.434524; } 80.555% { --scaleY-transform: 0.434783; } 100% { --scaleY-transform: 0.434783; } } @keyframes kf_1018_40866_translate_0 { 0% { translate: -95px 106px; } 4.167% { animation-timing-function: ease; translate: -95px 106px; } 12.501% { translate: 0px 0px; } 50% { animation-timing-function: ease; translate: 0px 0px; } 66.667% { translate: -95px 106px; } 100% { translate: -95px 106px; } }",
    "params": [
      {
        "k": "展开",
        "v": "背景缩至 .95。约 100ms 开始交接，100ms 内完成新旧卡片的透明度切换。"
      },
      {
        "k": "收起",
        "v": "1200ms 起背景复位，约 1300ms 开始交还原卡片。横纵缩放分别跟随原轨道。"
      },
      {
        "k": "复用",
        "v": "根据卡片与详情的实际边界计算缩放。收起前重新获取卡片位置。"
      }
    ],
    "scene": "navigation",
    "number": 4,
    "poster": "assets/famjoy/F13.jpg"
  },
  {
    "id": "card-expand",
    "cat": "card",
    "en": "Gallery Zoom",
    "zh": "图库缩略图展开",
    "goalEn": "a thumbnail growing into a full detail card",
    "goalZh": "从图库缩略图原位放大到大图，再返回网格",
    "params": [
      {
        "k": "Move",
        "v": "scale .425→1 + x/y · 400ms · (.2,0,0,1)"
      },
      {
        "k": "Backdrop",
        "v": "opacity 0→1 · 600ms"
      },
      {
        "k": "Return",
        "v": "reverse 400ms"
      },
      {
        "k": "复用",
        "v": "按起止边界计算位移和缩放，保持图片比例，返回前重新获取原图位置。"
      }
    ],
    "specEn": "scale .425→1 + move 400ms (.2,0,0,1) · bg 600ms",
    "specZh": "缩略图原位放大 400ms · 背景淡入 600ms",
    "source": "ShopSpark › 模版详情页 › 点击模板进入详情",
    "code": "img.animate([\n  {transform:'translate('+dx+'px,'+dy+'px) scale(.425)',borderRadius:'10px'},\n  {transform:'translate(0,0) scale(1)',borderRadius:'14px'}\n],{duration:400,easing:'cubic-bezier(.2,0,0,1)',fill:'forwards'});",
    "video": "assets/v/card-expand.mp4",
    "poster": "assets/c/card-expand.jpg",
    "duration": 3,
    "block": "点击模版展开的过程",
    "aspect": 2.167259786476868,
    "focus": "center 40%",
    "anchor": "center",
    "number": 4,
    "aliases": "相册 缩略图 卡片展开 点击放大 图片放大 共享元素 全屏转场 页面转场 Transitions 页面进退 Page navigation 缩略图原位放大 Thumbnail expansion"
  },
  {
    "id": "blur",
    "cat": "switch",
    "en": "Blur In",
    "zh": "模糊过渡",
    "goalEn": "content arriving out of blur rather than from nothing",
    "goalZh": "从虚焦里浮出来的内容",
    "params": [
      {
        "k": "Blur",
        "v": "10px → 0 · 600ms"
      },
      {
        "k": "Opacity",
        "v": "0 → 1 · same frame"
      },
      {
        "k": "复用",
        "v": "只在内容出现时短暂使用模糊，正文稳定后保持清晰。"
      }
    ],
    "specEn": "blur 10px→0 600ms, same frame as the move",
    "specZh": "模糊 10→0 600ms，与位移同帧",
    "source": "Otter Sleep › 完整流程：页面之间的转场",
    "code": ".blur-in{animation:blur-in .6s cubic-bezier(0,0,0,1) both}\n@keyframes blur-in{from{filter:blur(10px);opacity:0}to{filter:blur(0);opacity:1}}",
    "video": "assets/v/blur.mp4",
    "poster": "assets/c/blur.jpg",
    "duration": 10.36,
    "block": "内容出现（文字+插画）",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "bottom",
    "number": 5,
    "aliases": "页面转场 Transitions 画面过渡 Scene changes 内容模糊渐显 Blur-to-focus reveal"
  },
  {
    "id": "progress",
    "cat": "data",
    "en": "Stepped Progress Ring",
    "zh": "分段环形进度",
    "goalEn": "Fill a circular progress indicator in three steps, pulsing on each milestone.",
    "goalZh": "横条改为圆环，逐段填充并点亮",
    "params": [
      {
        "k": "Progress",
        "v": "SVG pathLength=100 · stroke-dashoffset 100 → 75 → 45 → 15"
      },
      {
        "k": "Steps",
        "v": "600ms per step · 880ms apart"
      },
      {
        "k": "Pulse",
        "v": "scale 1 → 1.06 → 1 · 200ms"
      },
      {
        "k": "复用",
        "v": "用实际进度和步骤数量计算弧长，避免用定时器虚构完成状态。"
      }
    ],
    "specEn": "Three 600ms arcs · 200ms pulse on arrival",
    "specZh": "圆环分三次填充 · 每段 600ms · 到位点亮 200ms",
    "source": "Love8 › 已匹配引导页 › 进度条",
    "code": "// SVG circle with pathLength=100 and stroke-dasharray=100\n[100,75,45].forEach((from,i)=>{\n  const delay=i*880;\n  arc.animate({strokeDashoffset:[from,[75,45,15][i]]},{duration:600,delay,fill:'forwards'});\n  dial.animate({scale:[1,1.06,1]},{duration:200,delay:delay+600});\n});",
    "video": "assets/v/progress.mp4",
    "poster": "assets/c/progress.jpg",
    "duration": 7.033,
    "block": "已匹配引导页-deeptalk",
    "aspect": 2.174129353233831,
    "focus": "center 50%",
    "anchor": "center",
    "number": 6,
    "aliases": "反馈引导 Feedback 加载进度 Loading 环形进度分段填充 Segmented progress ring"
  },
  {
    "id": "coins",
    "cat": "data",
    "en": "Coin Fly-in",
    "zh": "金币飞入余额",
    "goalEn": "coins flying from a pile into the wallet in a wave",
    "goalZh": "奖励从领取入口分批飞向余额",
    "params": [
      {
        "k": "Stagger",
        "v": "100ms each"
      },
      {
        "k": "Pop",
        "v": "scale 0→.7 · 100ms"
      },
      {
        "k": "Fly",
        "v": "500ms"
      },
      {
        "k": "Settle",
        "v": ".7→.8 · 400ms"
      }
    ],
    "specEn": "each +100ms · scale 0→.7 100 · move 500 · settle 400",
    "specZh": "每个错 100ms · 缩放 100 · 位移 500 · 落位 400",
    "source": "Love8 › 瓜分金币 › 领取钻石",
    "code": "els.forEach((el,i)=>{const d=i*100;\n  el.animate([{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(.7)'}],{duration:100,delay:d,fill:'both'});\n  el.animate([{transform:'translate(0,0) scale(.7)'},{transform:'translate('+dx+'px,'+dy+'px) scale(.7)'}],{duration:500,delay:d,fill:'both'});\n});",
    "video": "assets/v/coins.mp4",
    "poster": "assets/c/coins.jpg",
    "duration": 1.5,
    "block": "领取钻石",
    "aspect": 2.174129353233831,
    "focus": "center 55%",
    "anchor": "center",
    "number": 7
  },
  {
    "id": "reward",
    "cat": "celebration",
    "en": "Chest Reward",
    "zh": "开箱领奖",
    "goalEn": "a chest reward flow: open, cascade of prizes, counter, CTA",
    "goalZh": "开箱领奖全流程：开箱、奖品级联、数字、按钮",
    "params": [
      {
        "k": "Container",
        "v": "opacity 167ms + y 833ms"
      },
      {
        "k": "Chest",
        "v": "268ms overshoot → 434ms settle"
      },
      {
        "k": "Items",
        "v": "83ms stagger"
      },
      {
        "k": "CTA",
        "v": "300ms spring"
      }
    ],
    "specEn": "chest 268→434 · items 83ms · cta spring",
    "specZh": "箱 268→434 · 奖品 83ms · CTA 弹性",
    "source": "Catzy › 宝箱打开_状态2 + 获得奖励弹窗",
    "code": "chest.animate([{transform:'scale(.7)',opacity:0},{transform:'scale(1.1)',opacity:1}],\n  {duration:268,easing:'cubic-bezier(.45,0,.44,1)',fill:'both'});\nchest.animate([{transform:'scale(1.1)'},{transform:'scale(1)'}],\n  {duration:434,delay:268,easing:'cubic-bezier(.17,0,.28,1)',fill:'both'});",
    "video": "assets/v/reward.mp4",
    "poster": "assets/c/reward.jpg",
    "duration": 2,
    "block": "宝箱打开_状态2",
    "aspect": 2.167259786476868,
    "focus": "center 45%",
    "anchor": "full",
    "number": 8
  },
  {
    "id": "l8-gift-open",
    "origin": "dingtalk",
    "cat": "celebration",
    "en": "Gift Box Open",
    "zh": "礼盒打开",
    "goalEn": "Fade in the backdrop and gift together, lift the lid, then spring the reward dialog into view.",
    "goalZh": "遮罩和礼盒同步出现，盒盖掀开后，奖励弹窗从礼盒中弹出",
    "params": [
      {
        "k": "Scrim",
        "v": "0–300ms · opacity 0 → .62"
      },
      {
        "k": "Box",
        "v": "0–300ms · opacity 0 → 1 · scale .75 → 1"
      },
      {
        "k": "Lid",
        "v": "940–1260ms · Y −54px · rotate −16°"
      },
      {
        "k": "Dialog",
        "v": "1400–1920ms · Y 48 → 0 · scale .65 → 1 · spring"
      }
    ],
    "specEn": "Box and scrim together · lid at 940ms · dialog at 1400ms",
    "specZh": "遮罩与礼盒同步入场 · 940ms 开盖 · 1400ms 弹窗",
    "source": "Love8 › 交互文档 › 功能页面 › 宠物 › Love8-礼盒打开",
    "code": "function openGift(mask, gift, lid, dialog) {\n  const run=(el,frames,duration,delay=0,easing='ease-out')=>\n    el.animate(frames,{duration,delay,easing,fill:'both'});\n  run(mask,{opacity:[0,.62]},300);\n  run(gift,{opacity:[0,1],transform:['scale(.75)','scale(1)']},300,0,'cubic-bezier(.2,.8,.3,1.3)');\n  run(gift,{scale:[1,.93,1.06,1]},300,700);\n  run(lid,{transform:['none','translate(-12px,-54px) rotate(-16deg)'],opacity:[1,1,0]},320,940);\n  gift.animate({transform:['none','translateY(74px) scale(.72)'],opacity:[1,0]},\n    {duration:300,delay:1280,fill:'forwards'});\n  run(dialog,{transform:['translateY(48px) scale(.65)','none'],opacity:[0,1]},520,1400,'cubic-bezier(.24,1.42,.48,1)');\n}",
    "video": "assets/v/l8-gift-open.mp4",
    "poster": null,
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "gift",
    "reuse": "high",
    "family": "popup",
    "anchor": "center",
    "number": 8
  },
  {
    "id": "transition",
    "cat": "page",
    "en": "Page Transition",
    "zh": "页面转场",
    "goalEn": "a two-stage page transition: old page out, then new page in",
    "goalZh": "两段式转场：旧页先走，新页再逐级铺",
    "params": [
      {
        "k": "Old out",
        "v": "y -120pt 600ms + 100ms stagger"
      },
      {
        "k": "Fade",
        "v": "300ms at 1500ms"
      },
      {
        "k": "New in",
        "v": "100ms apart from 1500ms"
      }
    ],
    "specEn": "old out 600+100ms · fade 300 · new 100ms apart",
    "specZh": "旧页 600+100 · 淡出 300 · 新页错 100",
    "source": "Catzy › 旅行 › 旅行转场改版",
    "code": "oldItems.forEach((el,i)=>el.animate(\n  [{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-16px)'}],\n  {duration:400,delay:i*100,easing:'cubic-bezier(0,0,0,1)',fill:'both'}));\nnewItems.forEach((el,i)=>el.animate(\n  [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],\n  {duration:600,delay:900+i*100,easing:'cubic-bezier(0,0,0,1)',fill:'both'}));",
    "video": "assets/v/transition.mp4",
    "poster": "assets/c/transition.jpg",
    "duration": 3,
    "block": "行程转场分2个阶段",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "full",
    "number": 9
  },
  {
    "id": "loading",
    "cat": "loading",
    "en": "Loading → Done",
    "zh": "加载完成",
    "goalEn": "a loading sweep that ends in a spring check",
    "goalZh": "扫光加载，最后弹出对勾",
    "params": [
      {
        "k": "Sweep",
        "v": "800ms linear loop"
      },
      {
        "k": "Done",
        "v": "check 300ms spring"
      },
      {
        "k": "复用",
        "v": "扫描范围跟随内容边界，加载完成、失败或取消时立即停止。"
      }
    ],
    "specEn": "sweep 800 loop · check 300 spring",
    "specZh": "扫光 800 循环 · 对勾 300 弹性",
    "source": "ShopSpark › loading › 扫描抠图loading",
    "code": ".sweep{animation:sweep .8s linear infinite}\n@keyframes sweep{to{transform:translateY(110px)}}\n.check{animation:pop .3s cubic-bezier(.34,1.56,.64,1) both}",
    "video": "assets/v/loading.mp4",
    "poster": "assets/c/loading.jpg",
    "duration": 4,
    "block": "抠图loading",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "full",
    "number": 10,
    "aliases": "反馈引导 Feedback 加载进度 Loading 加载扫描线循环 Scanning loader"
  },
  {
    "id": "lottery",
    "cat": "celebration",
    "en": "Lucky Wheel",
    "zh": "转盘抽奖与结果揭示",
    "goalEn": "a lucky wheel flow ending in a result card",
    "goalZh": "转盘减速，结果卡和领取入口接替转盘",
    "params": [
      {
        "k": "Spin",
        "v": "720° · 2000ms"
      },
      {
        "k": "Pointer",
        "v": "damped 200/160/120ms"
      },
      {
        "k": "Highlights",
        "v": "100ms × 6"
      },
      {
        "k": "Result",
        "v": "400ms rise"
      }
    ],
    "specEn": "720° 2000 · pointer damped · result 400",
    "specZh": "720° 2000 · 指针阻尼 · 结果 400",
    "source": "Catzy › 转盘 › 转盘：今日小事",
    "code": "result.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],\n  {duration:400,delay:3200,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'both'});",
    "video": "assets/v/lottery.mp4",
    "poster": "assets/c/lottery.jpg",
    "duration": 8,
    "block": "转盘",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "full",
    "number": 11
  },
  {
    "id": "match",
    "cat": "celebration",
    "en": "Match Success",
    "zh": "配对成功",
    "goalEn": "two avatars sliding together with a heart between them",
    "goalZh": "两个头像靠拢、中间弹出爱心",
    "params": [
      {
        "k": "Avatars",
        "v": "x ±170pt · 600ms spring"
      },
      {
        "k": "Hearts",
        "v": "scale 0→1 · 650ms · 200/300ms offset"
      },
      {
        "k": "Copy",
        "v": "450ms"
      }
    ],
    "specEn": "avatars 600 spring · hearts 650 offset 200/300",
    "specZh": "头像 600 弹性 · 爱心 650 错 200/300",
    "source": "Love8 › 增长组 › OB页面匹配成功交互",
    "code": "a.animate([{transform:'translateX(-170px)',opacity:0},{transform:'translateX(0)',opacity:1}],\n  {duration:600,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'both'});\nheart.animate([{transform:'scale(0)'},{transform:'scale(1)'}],\n  {duration:650,delay:200,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'both'});",
    "video": "assets/v/match.mp4",
    "poster": "assets/c/match.jpg",
    "duration": 6.6,
    "block": "OB页面 (全合成动效剧本)",
    "aspect": 2.174129353233831,
    "focus": "center 32%",
    "anchor": "full",
    "number": 12
  },
  {
    "id": "stash",
    "cat": "feedback",
    "en": "Jar collection",
    "zh": "满罐入柜与重置",
    "goalEn": "Store the full jar in the open shelf slot, then return to an empty jar.",
    "goalZh": "点击收藏，满罐缩入收藏柜顶层的空位，柜子收起后回到空罐",
    "params": [
      {
        "k": "Button",
        "v": "800ms · 1 → .95 → 1 · 200ms"
      },
      {
        "k": "Jar",
        "v": "1000ms · Y −60px · 300ms"
      },
      {
        "k": "Cabinet",
        "v": "1100ms · scale .4 → 1.02 → 1 · 400 + 200ms"
      },
      {
        "k": "Slot",
        "v": "1400ms · shrink into top right slot · 300ms"
      },
      {
        "k": "Return",
        "v": "4000ms · cabinet closes in 400ms · empty jar returns at 4400ms"
      }
    ],
    "specEn": "Lift jar · open cabinet · store jar · reset",
    "specZh": "满罐上移 · 柜子放大落位 · 小罐入柜 · 空罐回场",
    "source": "Catzy › 能量罐 › 罐子收进柜子",
    "code": "// The small jar is anchored to the final shelf slot.\nconst play=(node,frames,duration,delay)=>node.animate(frames,{duration,delay,fill:'both',easing:'ease-in-out'});\nplay(fullJar,{transform:['none','translateY(-60px)'],opacity:[1,0]},300,1000);\nplay(cabinet,{transform:['translate(90px,90px) scale(.4)','scale(1.02)','none'],offset:[0,2/3,1]},600,1100);\nplay(slotJar,{transform:['translate(-84px,142px) scale(2.7)','none'],opacity:[0,1]},300,1400);\ncabinet.animate({transform:['none','translate(90px,90px) scale(.4)'],opacity:[1,0]},{duration:400,delay:4000,fill:'forwards'});\nplay(emptyJar,{opacity:[0,1]},400,4400);",
    "video": "assets/v/stash.mp4",
    "poster": "assets/c/stash.jpg",
    "duration": 6,
    "block": "集齐6星罐子、打开空罐子",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "full",
    "number": 13
  },
  {
    "id": "dd-answer-feedback",
    "origin": "dingtalk",
    "cat": "feedback",
    "en": "Answer Feedback",
    "zh": "答题反馈",
    "goalEn": "answer options highlighting one by one, then giving way to the next question",
    "goalZh": "答题选项依次高亮，再让位给下一题",
    "params": [
      {
        "k": "Keyboard",
        "v": "0 → 1 · 300ms · default"
      },
      {
        "k": "Highlight",
        "v": "0 → 0.6 · 100–300ms · offset 300/400/600/1900ms"
      },
      {
        "k": "Next question",
        "v": "0.6 → 0 · 300ms · default"
      }
    ],
    "specEn": "keyboard 300 · highlight 100–300 (offset 300/400/600) · next 300",
    "specZh": "键盘 300 · 高亮 100–300（错开 300/400/600）· 切题 300",
    "source": "奶酪单词 › 动效标注 › 20251024-海外奶酪单词答题",
    "code": "options.forEach((o,i)=>o.animate([{opacity:1},{opacity:.6}],\n  {duration:200, delay:300+i*100, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'}));",
    "video": null,
    "duration": null,
    "block": null,
    "aspect": null,
    "focus": null,
    "demo": "answer",
    "reuse": "mid",
    "frameOnly": true,
    "anchor": "center",
    "number": 14,
    "videoDuration": null
  },
  {
    "id": "dd-badge-stagger",
    "origin": "dingtalk",
    "cat": "list",
    "en": "Badge Stagger",
    "zh": "徽章错落入场",
    "goalEn": "five badges landing one after another with growing duration",
    "goalZh": "五枚徽章按三加二排列，错开缩放落位",
    "params": [
      {
        "k": "Stagger",
        "v": "66ms between badges"
      },
      {
        "k": "Per badge",
        "v": "Scale 1.6→1 + Opacity 0→1 · 233ms · linear"
      },
      {
        "k": "Beats",
        "v": "166 / 333 / 500ms (start of each)"
      },
      {
        "k": "Glow",
        "v": "光 @1233ms · 500ms · 散射光 X-axis flip 0→1 @167ms"
      }
    ],
    "specEn": "stagger 66ms · scale 1.6→1 233ms linear · glow @1233",
    "specZh": "间隔 66ms · 缩放 1.6→1 233ms linear · 光 @1233",
    "source": "奶酪单词 › 动效标注 › 周边第二弹",
    "code": "badges.forEach((b,i)=>b.animate(\n  [{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],\n  {duration:[166,333,500,700,1233][i], delay:i*66, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'}));",
    "video": "assets/v/dd-badge-stagger.mp4",
    "poster": "assets/c/dd-badge-stagger.jpg",
    "duration": null,
    "block": null,
    "aspect": null,
    "focus": null,
    "demo": "badges",
    "reuse": "high",
    "frameOnly": true,
    "family": "stagger",
    "anchor": "center",
    "number": 15
  },
  {
    "id": "dd-scroll-up-turn",
    "origin": "dingtalk",
    "cat": "page",
    "en": "Full-page swipe up",
    "zh": "整页上划转场",
    "goalEn": "Crossfade the page backgrounds as the next page lifts in with staggered content.",
    "goalZh": "整页背景交替，下一页从下方接入，标题、数据、插画依次上浮",
    "params": [
      {
        "k": "Old content",
        "v": "Opacity 1→0 · 300ms · default"
      },
      {
        "k": "Old background",
        "v": "Opacity 1→0 · 1000ms · default"
      },
      {
        "k": "New scrim",
        "v": "Y 40pt↑ + Opacity 0→1 · 200→1200ms · default"
      },
      {
        "k": "Blocks",
        "v": "Y 20pt↑ + Opacity · offset 250/300/400/500/600/800ms"
      },
      {
        "k": "Duration",
        "v": "1000ms each · default [0.25,0.1][0.25,1]"
      },
      {
        "k": "复用",
        "v": "松手后确认是否翻页。滑动距离不足时恢复当前页。"
      }
    ],
    "specEn": "out 300 (bg 1000) · in 1000 · stagger 250→800",
    "specZh": "淡出 300（背景 1000）· 淡入 1000 · 错开 250→800",
    "source": "奶酪单词 › 动效标注 › 20251209-年终报告",
    "code": "blocks.forEach((el,i)=>el.animate(\n  [{opacity:0, transform:'translateY(20px)'},{opacity:1, transform:'none'}],\n  {duration:1000, delay:250+i*100, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'}));",
    "video": "assets/v/dd-scroll-up-turn.mp4",
    "poster": "assets/c/dd-scroll-up-turn.jpg",
    "duration": null,
    "block": "上划翻页",
    "aspect": null,
    "focus": null,
    "demo": "scrollup",
    "reuse": "high",
    "frameOnly": true,
    "family": "scrollturn",
    "anchor": "center",
    "number": 16,
    "aliases": "上划翻页 页面转场 Transitions 滑动翻页 Paging 上滑翻页与内容渐显 Upward page transition"
  },
  {
    "id": "dd-guide-bubbles",
    "origin": "dingtalk",
    "cat": "guide",
    "en": "Guide Bubbles",
    "zh": "引导气泡接替",
    "goalEn": "two tip bubbles rising in sequence, then a button",
    "goalZh": "两个对话气泡依次替换，最后出现下一步",
    "params": [
      {
        "k": "Bubble 1",
        "v": "Y 20pt↑ · 300ms start 300 · opacity in 300 / out 200 @1300"
      },
      {
        "k": "Bubble 2",
        "v": "Y 20pt↑ · 500ms · start 1700"
      },
      {
        "k": "Button",
        "v": "Opacity 0→1 · 300ms · start 2000"
      },
      {
        "k": "Curve",
        "v": "default [0.25,0.1][0.25,1]"
      },
      {
        "k": "复用",
        "v": "按阅读和操作进度切换提示，允许跳过或提前结束。"
      }
    ],
    "specEn": "bubble1 @300 (300) · out @1300 · bubble2 @1700 (500) · button @2000 (300)",
    "specZh": "气泡1 @300（300）· 淡出 @1300 · 气泡2 @1700（500）· 按钮 @2000（300）",
    "source": "奶酪单词 › 动效标注 › 20251020-奶酪单词海外新手引导",
    "code": "bubble.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],\n  {duration:300, delay:300, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'});",
    "video": "assets/v/dd-guide-bubbles.mp4",
    "poster": "assets/c/dd-guide-bubbles.jpg",
    "duration": null,
    "block": "新手引导",
    "aspect": null,
    "focus": null,
    "demo": "bubbles",
    "reuse": "mid",
    "frameOnly": true,
    "family": "toast",
    "anchor": "center",
    "number": 17,
    "aliases": "反馈引导 Feedback 提示引导 Hints and guides 引导气泡依次切换 Sequential guide bubbles"
  },
  {
    "id": "dd-share-pop",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Share Pop · Overshoot",
    "zh": "分享弹窗 · 过冲",
    "goalEn": "a share sheet overshooting upward over a black scrim, then a toast",
    "goalZh": "分享弹窗越过目标点上冲，随后吐司提示",
    "params": [
      {
        "k": "Scrim",
        "v": "Opacity 0→0.7 · 300ms · [0.25,0.1][0.5,1]"
      },
      {
        "k": "Dialog scale",
        "v": "0.7→1 · 500ms @100 · [0.14,0.39][-0.15,1.27]"
      },
      {
        "k": "Dialog Y",
        "v": "80pt↑ · 700ms @100 · [0.52,-0.02][0.06,1.51]"
      },
      {
        "k": "Opacity",
        "v": "0→1 · 300ms @100"
      },
      {
        "k": "Toast",
        "v": "Y 20pt↑ + fade · 500/300ms @800"
      }
    ],
    "specEn": "scrim 300 · dialog 500/700 overshoot · toast @800",
    "specZh": "蒙层 300 · 弹窗 500/700 过冲 · 吐司 @800",
    "source": "奶酪单词 › 动效标注 › 20250514-大声说出来520分享",
    "code": ".sheet{animation:sheet-in .7s cubic-bezier(.52,-.02,.06,1.51) both}\n@keyframes sheet-in{from{opacity:0;transform:translateY(80px) scale(.7)}to{opacity:1;transform:none}}",
    "video": "assets/v/dd-share-pop.mp4",
    "poster": "assets/c/dd-share-pop.jpg",
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "sharepop",
    "reuse": "high",
    "frameOnly": true,
    "family": "popup",
    "anchor": "center",
    "number": 18
  },
  {
    "id": "dd-finger-guide",
    "origin": "dingtalk",
    "cat": "guide",
    "en": "Finger Guide",
    "zh": "点击手势引导",
    "goalEn": "Move the pointer to Save and tap without dimming the UI.",
    "goalZh": "手指移动至保存按钮并轻点，背景保持明亮",
    "params": [
      {
        "k": "Finger",
        "v": "1500ms · @420ms"
      },
      {
        "k": "Button",
        "v": "1 → .94 → 1 · 260ms · @1010ms"
      },
      {
        "k": "复用",
        "v": "目标位置按当前布局测量，用户开始操作后停止演示并让出点击区域。"
      }
    ],
    "specEn": "Tap guide · 260ms rebound",
    "specZh": "手势移入并轻点 · 按钮回弹 260ms",
    "source": "奶酪单词 › 动效标注 › 20240527-手指引导",
    "code": "finger.animate({opacity:[0,1,1,0],transform:['translate(52px,38px)','none','scale(.88)','none']},{duration:1500,delay:420,fill:'both'});\nbutton.animate({scale:[1,.94,1]},{duration:260,delay:1010});",
    "video": "assets/v/dd-finger-guide.mp4",
    "poster": "assets/c/dd-finger-guide.jpg",
    "duration": null,
    "block": "手指引导",
    "aspect": null,
    "focus": null,
    "demo": "fingerguide",
    "reuse": "low",
    "frameOnly": true,
    "anchor": "center",
    "number": 19,
    "aliases": "手指示范 新手提示 反馈引导 Feedback 提示引导 Hints and guides 点击手势引导 Tap gesture hint"
  },
  {
    "id": "dd-dialog-stagger",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Dialog Content Stagger",
    "zh": "奖励弹窗分层上浮",
    "goalEn": "icon, title and card rising into a dialog one after another",
    "goalZh": "保留背景与遮罩，图标、标题、奖励和按钮依次上浮",
    "params": [
      {
        "k": "Per part",
        "v": "Y 30pt↑ + Opacity 0→1 · 600ms · Standard [0.2,0][0,1]"
      },
      {
        "k": "Icon",
        "v": "@1700ms"
      },
      {
        "k": "Title",
        "v": "@1800ms"
      },
      {
        "k": "Card",
        "v": "next, +100ms each"
      },
      {
        "k": "复用",
        "v": "按阅读顺序组织入场，关键按钮优先保证可操作性。"
      }
    ],
    "specEn": "30pt rise + fade 600ms · stagger 100ms · Standard curve",
    "specZh": "上浮 30pt + 淡入 600ms · 错开 100ms · Standard 曲线",
    "source": "奶酪单词 › 动效标注 › 20250509-R卡弹窗",
    "code": "parts.forEach((el,i)=>el.animate(\n  [{opacity:0, transform:'translateY(30px)'},{opacity:1, transform:'none'}],\n  {duration:600, delay:i*100, easing:'cubic-bezier(.2,0,0,1)', fill:'both'}));",
    "video": "assets/v/dd-dialog-stagger.mp4",
    "poster": "assets/c/dd-dialog-stagger.jpg",
    "frameOnly": true,
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "dialogstagger",
    "reuse": "high",
    "anchor": "center",
    "number": 20,
    "aliases": "弹层菜单 Overlays 居中弹窗 Dialogs 弹窗内容分层上浮 Staggered dialog content"
  },
  {
    "id": "l8-letter-turn",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Letter Page Turn",
    "zh": "信纸滑入与图文揭示",
    "goalEn": "a letter page sliding in while its lines rise one by one",
    "goalZh": "信纸从右推入，文字逐行上浮，照片回落",
    "params": [
      {
        "k": "Page",
        "v": "X 375pt← · 400ms · default"
      },
      {
        "k": "Title",
        "v": "Y 10pt↑ + Opacity · 500ms · @200"
      },
      {
        "k": "Body",
        "v": "Y 10pt↑ + Opacity · 500ms · @400 / @600"
      },
      {
        "k": "Image",
        "v": "Scale 1.3→1 · 500ms · @800 · [0.2,0.7][0.15,1.1]"
      }
    ],
    "specEn": "page 400 · lines +100 stagger · image 1.3→1 @800",
    "specZh": "整页 400 · 文字每段 +100 · 图片 1.3→1 @800",
    "source": "Love8 › 交互文档 › 功能页面 › 情书 › Love8-情书翻页",
    "code": "lines.forEach((l,i)=>l.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],\n  {duration:500, delay:200+i*100, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'}));",
    "video": "assets/v/l8-letter-turn.mp4",
    "poster": "assets/c/l8-letter-turn-preview.jpg",
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "letter",
    "reuse": "high",
    "family": "scrollturn",
    "anchor": "center",
    "number": 21
  },
  {
    "id": "l8-camera-enter",
    "origin": "dingtalk",
    "cat": "page",
    "en": "Camera Enter · Radius Morph",
    "zh": "相机页圆角转场",
    "goalEn": "the home card shrinking and rounding off while the camera page springs up",
    "goalZh": "首页缩小圆角化，相机从底部接入并返回",
    "params": [
      {
        "k": "Home",
        "v": "Y 20pt↓ + Scale 1→0.95 + Radius 0→40 · 300ms · default"
      },
      {
        "k": "Camera page",
        "v": "Y 812pt↑ · spring Tension[250] Friction[27]"
      },
      {
        "k": "Permission",
        "v": "Y 10pt↑ · spring Tension[380] Friction[16] · @1000"
      },
      {
        "k": "Opacity",
        "v": "0→1 · 200ms · @1000"
      },
      {
        "k": "复用",
        "v": "根据页面实际高度决定位移，背景缩放与圆角同步恢复。"
      }
    ],
    "specEn": "card 300 (Y/scale/radius) · page spring(250,27) · dialog spring(380,16)",
    "specZh": "卡片 300（位移/缩放/圆角）· 页面弹性(250,27) · 弹窗弹性(380,16)",
    "source": "Love8 › 交互文档 › 功能页面 › 相机 › Love8-相机_进入相机",
    "code": "home.animate([{transform:'translateY(-20px) scale(1)',borderRadius:'0px'},\n  {transform:'translateY(0) scale(.95)',borderRadius:'40px'}],\n  {duration:300, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'});",
    "video": "assets/v/l8-camera-enter.mp4",
    "poster": "assets/c/l8-camera-enter-preview.jpg",
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "morph",
    "reuse": "high",
    "anchor": "center",
    "number": 22,
    "aliases": "页面转场 Transitions 页面进退 Page navigation 页面上推与背景缩放 Page lift with background scale"
  },
  {
    "id": "l8-input-overflow",
    "origin": "dingtalk",
    "cat": "feedback",
    "en": "Input Overflow Alert",
    "zh": "输入超限提示",
    "goalEn": "the input bar growing, turning red, and a toast rising",
    "goalZh": "输入框撑开变红，弹吐司提示",
    "params": [
      {
        "k": "Bar width",
        "v": "Width 0→1 · 1000ms · linear"
      },
      {
        "k": "Text",
        "v": "Width 0→1 · 1000ms"
      },
      {
        "k": "Color",
        "v": "#F8FCFD → #FA5A5A · 300ms · @1000"
      },
      {
        "k": "Toast",
        "v": "Y 20pt↑ + Opacity · 300ms · @1000"
      },
      {
        "k": "复用",
        "v": "仅在跨过限制时触发提示，恢复有效输入后清除错误颜色。"
      }
    ],
    "specEn": "width 1000 linear · color 300 · toast 300",
    "specZh": "宽度 1000 linear · 变色 300 · 吐司 300",
    "source": "Love8 › 交互文档 › 功能页面 › 文字编辑 › Love8-文字输入过长提示",
    "code": "bar.animate([{width:'0%'},{width:'100%'}],{duration:1000,easing:'linear',fill:'both'});\nbar.animate([{backgroundColor:'#F8FCFD'},{backgroundColor:'#FA5A5A'}],{duration:300,delay:1000,fill:'both'});",
    "video": "assets/v/l8-input-overflow.mp4",
    "poster": "assets/c/l8-input-overflow-preview.jpg",
    "duration": null,
    "block": "输入文字",
    "aspect": null,
    "focus": null,
    "demo": "inputoverflow",
    "reuse": "mid",
    "anchor": "center",
    "number": 23,
    "aliases": "反馈引导 Feedback 输入校验 Validation 输入超限变色提示 Input limit warning"
  },
  {
    "id": "l8-disc-spin",
    "origin": "dingtalk",
    "cat": "loop",
    "en": "Disc Spin",
    "zh": "唱片面板上浮与旋转",
    "goalEn": "Slide up the record player, drop the arm and keep the vinyl turning.",
    "goalZh": "唱片面板从底部进入，唱针落下并持续旋转",
    "params": [
      {
        "k": "Disc",
        "v": "Angle 0→360° · 9000ms · linear · loop"
      },
      {
        "k": "Arm",
        "v": "Angle -24→0° · 500ms · default"
      }
    ],
    "specEn": "disc 9s per turn linear · arm -24→0 500",
    "specZh": "唱片 9s 一圈 linear · 唱针 -24→0 500",
    "source": "Love8 › 交互文档 › 功能页面 › 音乐 › Love8-弹窗大唱片",
    "code": ".disc{animation:spin 9s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}",
    "video": "assets/v/l8-disc-spin.mp4",
    "poster": "assets/c/l8-disc-spin-preview.jpg",
    "duration": null,
    "block": "自动",
    "aspect": null,
    "focus": null,
    "demo": "disc",
    "reuse": "mid",
    "family": "loop",
    "anchor": "center",
    "number": 24
  },
  {
    "id": "l8-loading-success",
    "origin": "dingtalk",
    "cat": "loading",
    "en": "Send, Load and Confirm",
    "zh": "圆形发送键加载与完成",
    "goalEn": "Press the circular send key, change its arrow into a spinner, then spring in a checkmark.",
    "goalZh": "圆形发送按钮保持位置，箭头切换加载和成功",
    "params": [
      {
        "k": "Button",
        "v": "Scale 1→0.85 · 100ms · then 0.85→1 · 300ms"
      },
      {
        "k": "Send icon",
        "v": "Opacity 1→0 · 200ms · @100"
      },
      {
        "k": "Loader",
        "v": "Opacity 0→1 · 200ms · @200"
      },
      {
        "k": "Success",
        "v": "Scale 0→1 · spring Tension[380] Friction[20]"
      },
      {
        "k": "复用",
        "v": "等待期间防止重复提交。只有收到成功结果才显示对勾，失败时允许重试。"
      }
    ],
    "specEn": "press 100 · loader 200 @200 · success spring(380,20)",
    "specZh": "按压 100 · 加载 200 @200 · 成功弹性(380,20)",
    "source": "Love8 › 交互文档 › 功能页面 › 相机 › Love8-相机_ 编辑功能加载中",
    "code": "btn.animate([{transform:'scale(1)'},{transform:'scale(.85)'}],{duration:100,fill:'both'});\ncheck.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.34,1.4,.64,1)',fill:'both'});",
    "video": "assets/v/l8-loading-success.mp4",
    "poster": "assets/c/l8-loading-success-preview.jpg",
    "duration": null,
    "block": "点击",
    "aspect": null,
    "focus": null,
    "demo": "loadstate",
    "reuse": "high",
    "anchor": "full",
    "number": 25,
    "aliases": "点击选择 Controls 按钮反馈 Button feedback 按钮加载与成功反馈 Button loading and success"
  },
  {
    "id": "ic-tab-cross-scale",
    "origin": "dingtalk",
    "cat": "switch",
    "en": "Tab Icon Cross-Scale",
    "zh": "底栏图标交叉缩放",
    "goalEn": "selected and unselected tab icons swapping by scaling to zero and back",
    "goalZh": "底栏图标交叉缩放，依次交接选中态",
    "params": [
      {
        "k": "Out",
        "v": "Scale 1→0 · 200ms · Standard decelerate [0,0][0,1]"
      },
      {
        "k": "In",
        "v": "Scale 0→1 · 200ms · same curve"
      },
      {
        "k": "Applies",
        "v": "selected → unselected, unselected → selected, in parallel"
      },
      {
        "k": "复用",
        "v": "保持图标容器和点击区域大小不变，避免相邻图标移位。"
      }
    ],
    "specEn": "cross scale 200ms · Standard decelerate",
    "specZh": "交叉缩放 200ms · Standard decelerate",
    "source": "交互组件库 › 1 交互库 › 1、导航控件 › tabbar",
    "code": "old.animate([{transform:'scale(1)'},{transform:'scale(0)'}],{duration:200,easing:'cubic-bezier(0,0,0,1)',fill:'both'});\nnext.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:200,easing:'cubic-bezier(0,0,0,1)',fill:'both'});",
    "video": "assets/v/ic-tab-cross-scale.mp4",
    "poster": "assets/c/ic-tab-cross-scale-preview.jpg",
    "duration": null,
    "block": "点击图标",
    "aspect": null,
    "focus": null,
    "demo": "tabswitch",
    "reuse": "high",
    "family": "stagger",
    "anchor": "bottom",
    "number": 26,
    "aliases": "点击选择 Controls 选中切换 Selection 底栏图标交叉缩放 Tab icon cross-scale"
  },
  {
    "id": "ic-skeleton",
    "origin": "dingtalk",
    "cat": "loading",
    "en": "Skeleton Reveal",
    "zh": "骨架屏内容揭示",
    "goalEn": "a pulsing skeleton that content fades into when loaded",
    "goalZh": "骨架微脉冲，加载完成后内容快速淡入",
    "params": [
      {
        "k": "Pulse",
        "v": "Opacity .55↔1 · 1400ms · loop"
      },
      {
        "k": "Content in",
        "v": "fade 200ms · staggered 60ms"
      },
      {
        "k": "复用",
        "v": "按真实内容预留空间。数据已就绪时直接显示，避免占位闪现。"
      }
    ],
    "specEn": "pulse 1.4s loop · content fade 200 (60ms stagger)",
    "specZh": "脉冲 1.4s 循环 · 内容淡入 200（错开 60）",
    "source": "交互组件库 › 1 交互库 › 转场动画 › Android-骨架装载机",
    "code": ".sk{animation:pulse 1.4s linear infinite}\n@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}",
    "video": "assets/famjoy/D28-3.mp4",
    "poster": "assets/famjoy/D28-3.jpg",
    "duration": 5.9667,
    "block": "加载",
    "aspect": 1.9115853658536586,
    "focus": null,
    "demo": "skeleton",
    "reuse": "high",
    "anchor": "center",
    "number": 27,
    "aliases": "骨架屏 占位屏 占位加载 skeleton 反馈引导 Feedback 加载进度 Loading 骨架屏渐隐与内容渐显 Skeleton to content fade"
  },
  {
    "id": "mg-card-spin",
    "origin": "dingtalk",
    "cat": "celebration",
    "en": "Card Spin-In (Y axis)",
    "zh": "奖励卡 3D 旋入",
    "goalEn": "a promo card spinning a full turn on its Y axis while it scales up",
    "goalZh": "翻转奖励卡搭配光芒和操作入口",
    "params": [
      {
        "k": "Card",
        "v": "Scale 0→1 · 500ms · 100–600ms"
      },
      {
        "k": "Y rotation",
        "v": "0→360° · 800ms · 100–900ms · default"
      },
      {
        "k": "Glow",
        "v": "Opacity 0→1 400ms then 1→0 · 500–900ms"
      },
      {
        "k": "Halo",
        "v": "Scale 1→15 · 500ms · 300–800ms + fade out"
      }
    ],
    "specEn": "scale 500 · rotateY 360° 800 · halo scale 1→15",
    "specZh": "缩放 500 · Y 轴转 360° 800 · 光环 1→15",
    "source": "MeGrow › 设计库 › 交互库 › 皮肤促销弹窗",
    "code": "card.animate([{opacity:0,transform:'perspective(600px) rotateY(0deg) scale(0)'},\n  {opacity:1,transform:'perspective(600px) rotateY(360deg) scale(1)'}],\n  {duration:800, delay:100, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'});",
    "video": "assets/v/mg-card-spin.mp4",
    "poster": "assets/c/mg-card-spin-preview.jpg",
    "duration": null,
    "block": "弹窗出现",
    "aspect": null,
    "focus": null,
    "demo": "cardspin",
    "reuse": "high",
    "family": "popup",
    "anchor": "center",
    "number": 28
  },
  {
    "id": "mg-task-expand",
    "origin": "dingtalk",
    "cat": "card",
    "en": "Bottom Task Panel",
    "zh": "底部任务卡展开",
    "goalEn": "a small task card growing taller with its content masked at the bottom",
    "goalZh": "底部任务卡增高，内容按蒙版切换",
    "params": [
      {
        "k": "Height",
        "v": "small → large · 300ms · default"
      },
      {
        "k": "Old content",
        "v": "Opacity 1→0 · 300ms"
      },
      {
        "k": "New content",
        "v": "Opacity 0→1 · 300ms"
      },
      {
        "k": "复用",
        "v": "按内容测量展开高度，卡片底边固定，超出可用空间时允许内部滚动。"
      }
    ],
    "specEn": "height 300 · content crossfade 300 · mask bottom",
    "specZh": "高度 300 · 内容交叉淡入 300 · 底部蒙版",
    "source": "MeGrow › 设计库 › 交互库 › 展开任务卡",
    "code": "card.animate([{height:'40px'},{height:'96px'}],{duration:300,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\ncard.style.overflow='hidden';",
    "video": "assets/v/mg-task-expand.mp4",
    "poster": "assets/c/mg-task-expand-preview.jpg",
    "duration": null,
    "block": "展开任务卡",
    "aspect": null,
    "focus": null,
    "demo": "taskexpand",
    "reuse": "high",
    "anchor": "center",
    "number": 29,
    "aliases": "内容呈现 Content 列表与卡片 Lists and cards 底部卡片拉伸展开 Bottom card expansion"
  },
  {
    "id": "mg-invite-bounce",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Invite Bounce",
    "zh": "按钮弹动招引",
    "goalEn": "a CTA bouncing 1 → .95 → 1.03 → .98 → 1 to invite a tap",
    "goalZh": "主按钮 1→.95→1.03→.98→1 弹动，吸引点击",
    "params": [
      {
        "k": "Down",
        "v": "1→0.95 · 200ms · easeInEaseOut"
      },
      {
        "k": "Up",
        "v": "0.95→1.03 · 200ms"
      },
      {
        "k": "Settle",
        "v": "1.03→0.98→1 · 200ms each"
      },
      {
        "k": "Rest",
        "v": "600ms hold, then loop"
      },
      {
        "k": "复用",
        "v": "降低重复频率，用户触摸或聚焦后立即停止，避免与按压动画冲突。"
      }
    ],
    "specEn": "bounce steps 200ms each · 1.4s loop",
    "specZh": "四段各 200ms · 1.4s 循环",
    "source": "MeGrow › 设计库 › 交互库 › 按钮点击欲强化",
    "code": "btn.animate([{transform:'scale(1)'},{transform:'scale(.95)'},{transform:'scale(1.03)'},\n  {transform:'scale(.98)'},{transform:'scale(1)'},{transform:'scale(1)'}],\n  {duration:1400, iterations:Infinity, easing:'cubic-bezier(.42,0,.58,1)'});",
    "video": "assets/v/mg-invite-bounce.mp4",
    "poster": null,
    "duration": null,
    "block": "自动",
    "aspect": null,
    "focus": null,
    "demo": "invite",
    "reuse": "mid",
    "anchor": "bottom",
    "number": 30,
    "aliases": "点击选择 Controls 按钮反馈 Button feedback 按钮回弹提示 Button attention bounce"
  },
  {
    "id": "l8-button-breathe",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Button Breathe",
    "zh": "按钮呼吸",
    "goalEn": "a primary button gently breathing to invite a tap",
    "goalZh": "主按钮轻微呼吸，提示可以点",
    "params": [
      {
        "k": "Shrink",
        "v": "Scale 1 → 0.95 · 600ms · linear"
      },
      {
        "k": "Back",
        "v": "Scale 0.95 → 1 · 600ms · linear"
      },
      {
        "k": "Loop",
        "v": "infinite"
      }
    ],
    "specEn": "scale 1↔.95 · 600ms linear each way · loop",
    "specZh": "缩放 1↔.95 · 各 600ms linear · 循环",
    "source": "Love8 › 交互文档 › 控件 › 2、展示控件 › 按钮 › Love8-按钮呼吸感",
    "code": ".btn{animation:breathe 1.2s linear infinite}\n@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(.95)}}",
    "video": null,
    "frameOnly": true,
    "duration": null,
    "block": "呼吸感按钮",
    "aspect": null,
    "focus": null,
    "demo": "breathe",
    "reuse": "high",
    "anchor": "bottom",
    "number": 30
  },
  {
    "id": "sp-coin-rain",
    "origin": "dingtalk",
    "cat": "celebration",
    "en": "Coin Rain Sale",
    "zh": "金币雨促销",
    "goalEn": "coins raining down the screen, a big coin stamping in, then the price dropping",
    "goalZh": "金币从上往下掉，中间大金币盖章式弹出，再把价格改低",
    "params": [
      {
        "k": "Rain",
        "v": "14 coins · 1000–1280ms · stagger 55ms"
      },
      {
        "k": "Drift",
        "v": "±14px 横向摆动 · rotate 0→340°"
      },
      {
        "k": "Big coin",
        "v": "scale .5→1.08→1 · 420ms spring"
      },
      {
        "k": "Price",
        "v": "y +10 → 0 · 300ms ease-out"
      },
      {
        "k": "CTA",
        "v": "y +14 → 0 · 320ms spring"
      }
    ],
    "specEn": "rain 14×1000 stagger 55 · big coin 420 spring · price 300 · cta 320",
    "specZh": "金币雨 14 个 1000 错 55 · 大金币 420 弹性 · 改价 300 · CTA 320",
    "source": "ShopSpark › 商业化 · 动效设计 › 金币促销：最后机会 / 全屏弹窗：周会员",
    "code": "coins.forEach((c,i)=>c.animate([\n  {opacity:0,transform:'translate(0,-46px) rotate(0deg) scale(.8)'},\n  {opacity:1,offset:.12,transform:'translate(12px,40px) rotate(80deg) scale(1)'},\n  {opacity:1,offset:.72,transform:'translate(-12px,'+(end-90)+'px) rotate(260deg)'},\n  {opacity:0,transform:'translate(0,'+end+'px) rotate(340deg)'}\n],{duration:1000+i%5*70,delay:240+i*55,easing:'cubic-bezier(.35,0,.65,1)'}));\nbig.animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.08)',offset:.7},{opacity:1,transform:'scale(1)'}],{duration:420,delay:620,easing:'cubic-bezier(.3,1.4,.5,1)'});",
    "video": null,
    "duration": null,
    "block": "金币促销：最后机会",
    "aspect": null,
    "focus": null,
    "demo": "sprain",
    "reuse": "high",
    "anchor": "center",
    "number": 31
  },
  {
    "id": "sp-crown-success",
    "origin": "dingtalk",
    "cat": "celebration",
    "en": "Crown Success",
    "zh": "皇冠购买成功",
    "goalEn": "a crown dropping in with a spark ring, then the success copy and OK button arriving",
    "goalZh": "皇冠掉下来、星光向外炸一圈，再上购买成功文案和按钮",
    "params": [
      {
        "k": "Crown",
        "v": "y -48 → 0 · scale .55→1.12→1 · 460ms spring"
      },
      {
        "k": "Sparks",
        "v": "8 dots · 640ms · stagger 28ms"
      },
      {
        "k": "Copy",
        "v": "y +12 → 0 · 380ms · 380/480ms"
      },
      {
        "k": "Button",
        "v": "scale .92 → 1 · 300ms spring"
      }
    ],
    "specEn": "crown 460 spring · 8 sparks 640 stagger 28 · copy 380 · button 300",
    "specZh": "皇冠 460 弹性 · 8 点星光 640 错 28 · 文案 380 · 按钮 300",
    "source": "ShopSpark › 商业化 · 动效设计 › vip 挽留弹窗（购买成功）",
    "code": "crown.animate([\n  {opacity:0,transform:'translateY(-48px) scale(.55)'},\n  {opacity:1,transform:'translateY(0) scale(1.12)',offset:.72},\n  {opacity:1,transform:'translateY(0) scale(1)'}\n],{duration:460,delay:180,easing:'cubic-bezier(.3,1.5,.5,1)'});\nsparks.forEach((s,i)=>s.animate([\n  {opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.2)'},\n  {opacity:1,offset:.45,transform:'translate('+dx*.3+'px,'+dy*.3+'px) scale(1.15)'},\n  {opacity:0,transform:'translate(0,0) scale(.5)'}\n],{duration:640,delay:260+i*28,easing:'cubic-bezier(.2,.6,.3,1)'}));",
    "video": null,
    "duration": null,
    "block": "vip 挽留弹窗 · 购买成功",
    "aspect": null,
    "focus": null,
    "demo": "spcrown",
    "reuse": "mid",
    "anchor": "center",
    "number": 32
  },
  {
    "id": "pm-map-transition",
    "origin": "dingtalk",
    "cat": "page",
    "en": "Map Enter / Exit",
    "zh": "地图进入转场",
    "goalEn": "a map squashing under the tap, a white flash, then the page content sliding in from the right 20pt at a time",
    "goalZh": "点一下地图先压扁、闪一道白，再让内容逐块从右边 20pt 推入",
    "params": [
      {
        "k": "Tap",
        "v": "map scale 1 → .9 · 100ms linear"
      },
      {
        "k": "Settle",
        "v": "scale .9 → 1 · 200ms default"
      },
      {
        "k": "Flash",
        "v": "white 0→1 200ms @200 · 1→0 200ms @400"
      },
      {
        "k": "Content",
        "v": "x +20pt → 0 · 400ms · start 400/420/440/460"
      },
      {
        "k": "Fade",
        "v": "opacity 0 → 1 · 200ms, same starts"
      },
      {
        "k": "Exit",
        "v": "flash 100ms → map scale 1.5→1 spring(100,16) → flash out 300ms"
      }
    ],
    "specEn": "map .9 100→1 200 · flash 200/200 · content x+20 400 stagger 20 · exit 1.5→1 spring(100,16)",
    "specZh": "地图 .9（100）→1（200）· 闪白 200/200 · 内容 x+20 400 错 20ms · 退出 1.5→1 弹性(100,16)",
    "source": "Popmaker › 交互库 › 转场动画 › 自定义-地图进入和退出",
    "code": "map.animate([{transform:'scale(1)'},{transform:'scale(.9)'}],{duration:100,easing:'linear',fill:'both'});\nmap.animate([{transform:'scale(.9)'},{transform:'scale(1)'}],{duration:200,delay:100,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\nflash.animate([{opacity:0},{opacity:1}],{duration:200,delay:200,fill:'both'});\nflash.animate([{opacity:1},{opacity:0}],{duration:200,delay:400,fill:'both'});\nblocks.forEach((el,i)=>{\n  const d=400+i*20;\n  el.animate([{opacity:0},{opacity:1}],{duration:200,delay:d,fill:'both'});\n  el.animate([{transform:'translateX(20px)'},{transform:'translateX(0)'}],{duration:400,delay:d,easing:'cubic-bezier(0,0,0,1)',fill:'both'});\n});\n/* exit: flash 100ms → map scale 1.5→1 spring(100,16) → flash out 300ms */",
    "video": null,
    "duration": null,
    "block": "自定义-地图进入和退出",
    "aspect": null,
    "focus": null,
    "demo": "mapmove",
    "reuse": "high",
    "anchor": "center",
    "number": 33
  },
  {
    "id": "tc-circle-intro",
    "origin": "dingtalk",
    "cat": "page",
    "en": "Circle Reveal Intro",
    "zh": "圆形展开开场",
    "goalEn": "a white circle wiping open from the centre, then logo and copy rising 20pt one after another",
    "goalZh": "白色圆从中间展开铺满屏，再让 logo、标题、四行文案每 100ms 上浮 20pt",
    "params": [
      {
        "k": "Circle",
        "v": "scale 0→1 · 300ms · (.3,0)(.8,.15)"
      },
      {
        "k": "Logo",
        "v": "y +20 → 0 · 200–500 · decelerate"
      },
      {
        "k": "Title",
        "v": "y +20 → 0 · 300–600"
      },
      {
        "k": "Lines",
        "v": "y +20 → 0 · 400/500/600/700 – 700/800/900/1000"
      },
      {
        "k": "Fade",
        "v": "opacity 300ms linear, same starts"
      }
    ],
    "specEn": "circle 0→1 300 (.3,0)(.8,.15) · rise 20pt 300 decel · stagger 100",
    "specZh": "白圆 0→1 300 · 上浮 20pt 300 decelerate · 错 100ms",
    "source": "Talk Chinese › 交互文档 › 旧版文档 › 动效标注 › 转场：启动页→新用户开始（2025-05-06）",
    "code": "circle.animate([{transform:'scale(0)'},{transform:'scale(1)'}],\n  {duration:300,easing:'cubic-bezier(.3,0,.8,.15)',fill:'both'});\nrise.forEach((el,i)=>{\n  const d=200+i*100;\n  el.animate([{opacity:0},{opacity:1}],{duration:300,delay:d,easing:'linear',fill:'both'});\n  el.animate([{transform:'translateY(20px)'},{transform:'translateY(0)'}],\n    {duration:300,delay:d,easing:'cubic-bezier(0,0,0,1)',fill:'both'});\n});",
    "video": null,
    "duration": null,
    "block": "转场：启动页→新用户开始",
    "aspect": null,
    "focus": null,
    "demo": "circleintro",
    "reuse": "high",
    "anchor": "center",
    "number": 34
  },
  {
    "id": "tc-course-carousel",
    "origin": "dingtalk",
    "cat": "card",
    "en": "Course Card + Line Carousel",
    "zh": "课程卡展开与文字轮播",
    "goalEn": "a course card opening by height, then three lines cycling up with the middle one growing and darkening",
    "goalZh": "课程卡先按高度展开，再三行文字整体上移、中间那行放大变深",
    "params": [
      {
        "k": "Open",
        "v": "body height 0→156 · 300ms default"
      },
      {
        "k": "Arrow",
        "v": "rotate 45°→135° · 200ms"
      },
      {
        "k": "Cycle",
        "v": "y -52 · 600ms · middle scale 1.2→1"
      },
      {
        "k": "Color",
        "v": "#0e0e10 ↔ #9a9a93 · 600ms linear"
      },
      {
        "k": "Hold",
        "v": "1500ms then repeat"
      },
      {
        "k": "Close",
        "v": "height→0 · 200ms"
      }
    ],
    "specEn": "open height 300 · arrow 90° 200 · cycle y-52 600 · hold 1.5s · close 200",
    "specZh": "展开高度 300 · 箭头 90° 200 · 轮播 y-52 600 · 停 1.5s · 收起 200",
    "source": "Talk Chinese › 交互文档 › 旧版文档 › 动效标注 › 首页：课程展开/轮播（2025-05-07）",
    "code": "body.animate([{height:'0px'},{height:'156px'}],{duration:300,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\narrow.animate([{transform:'rotate(45deg)'},{transform:'rotate(135deg)'}],{duration:200,fill:'both'});\n// 轮播一格：中间行 1.2→1 并变深，下一行 1→1.2 变浅，上一行上移 52px\nnext.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-52px) scale(1.2)'}],\n  {duration:600,delay:300,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});",
    "video": null,
    "duration": null,
    "block": "首页：课程展开/轮播",
    "aspect": null,
    "focus": null,
    "demo": "coursecarousel",
    "reuse": "high",
    "anchor": "center",
    "number": 35
  },
  {
    "id": "hs-gesture-guide",
    "origin": "dingtalk",
    "cat": "guide",
    "en": "Pinch → Drag Guide",
    "zh": "两步手势引导",
    "goalEn": "a dark scrim, a pinch gesture looping, then the guide swapping to a drag gesture",
    "goalZh": "压暗遮罩后先播放大手势，再换成拖拽手势",
    "params": [
      {
        "k": "Scrim",
        "v": "opacity 0→.7 · 0–300"
      },
      {
        "k": "Gesture",
        "v": "played 1500ms (pinch) / 2000ms (drag) · loop"
      },
      {
        "k": "Copy",
        "v": "opacity 0→1 · 100–400"
      },
      {
        "k": "Swap",
        "v": "out 300ms · next in 300ms @+100"
      },
      {
        "k": "Close",
        "v": ".7→0 · 300ms"
      }
    ],
    "specEn": "scrim .7 300 · gesture 1500/2000 loop · copy 300 · swap 300 · close 300",
    "specZh": "遮罩 .7 300 · 手势 1500/2000 循环 · 文案 300 · 换步 300 · 关闭 300",
    "source": "HeyStar › 交互库 › 功能 › 引导：拖拽和缩放",
    "code": "scrim.animate([{opacity:0},{opacity:.7}],{duration:300,fill:'both'});\ngesture.animate([{opacity:0},{opacity:1}],{duration:300,delay:100,fill:'both'});\ncopy.animate([{opacity:0},{opacity:1}],{duration:300,delay:100,fill:'both'});\n// 换下一步：旧引导 300ms 淡出，新引导 +100ms 淡入",
    "video": null,
    "duration": null,
    "block": "引导：拖拽和缩放",
    "aspect": null,
    "focus": null,
    "demo": "gestureguide",
    "reuse": "high",
    "anchor": "center",
    "number": 36
  },
  {
    "id": "sx-price-shine",
    "origin": "dingtalk",
    "cat": "data",
    "en": "Price Bounce + Shine",
    "zh": "价格弹动与扫光",
    "goalEn": "a promotional price doing a four-step squish on loop while a highlight sweeps across the card",
    "goalZh": "促销价四段弹动循环，同时一道高光每 1.5s 扫过卡片",
    "params": [
      {
        "k": "Price",
        "v": "scale 1→.9→1.1→.98→1 · 200/200/160/140"
      },
      {
        "k": "Rest",
        "v": "700–1000 static · loop 1000ms"
      },
      {
        "k": "Shine",
        "v": "x 480pt → 0–1000 · easeInOut"
      },
      {
        "k": "Shine rest",
        "v": "1000–1500 · loop 1500ms"
      }
    ],
    "specEn": "price 4 steps 200/200/160/140 +300 rest · shine sweep 1000 +500 rest",
    "specZh": "价格 200/200/160/140 + 停 300 · 高光扫 1000 + 停 500",
    "source": "手写输入法 › 交互库 › 功能 › 挽留活动弹窗（2024-11-04）",
    "code": "price.animate([\n  {transform:'scale(1)'},{transform:'scale(.9)',offset:.2},{transform:'scale(1.1)',offset:.4},\n  {transform:'scale(.98)',offset:.56},{transform:'scale(1)',offset:.7},{transform:'scale(1)'}\n],{duration:1000,iterations:Infinity,easing:'cubic-bezier(.42,0,.58,1)'});\nshine.animate([{transform:'translateX(-240px)'},{transform:'translateX(240px)'}],\n  {duration:1000,iterations:Infinity,easing:'cubic-bezier(.42,0,.58,1)'});",
    "video": null,
    "duration": null,
    "block": "挽留活动弹窗",
    "aspect": null,
    "focus": null,
    "demo": "priceshine",
    "reuse": "high",
    "anchor": "center",
    "number": 37
  },
  {
    "id": "rd-record-swap",
    "origin": "dingtalk",
    "cat": "data",
    "en": "Record Swap + Bars Redraw",
    "zh": "数据切换与柱状图重绘",
    "goalEn": "the old record sliding out while the bars collapse, then the new one sliding in and the bars rising one by one",
    "goalZh": "旧纪录左移消失、柱子塌下去，新纪录从左边进来、柱子错开依次升起",
    "params": [
      {
        "k": "Old out",
        "v": "x 0→-330pt + opacity · 700ms"
      },
      {
        "k": "Bars down",
        "v": "height→0 · 700ms"
      },
      {
        "k": "New in",
        "v": "x -330pt→0 + opacity · 700ms @+200"
      },
      {
        "k": "Bars up",
        "v": "height 0→h · 500ms · 错 100ms decelerate"
      }
    ],
    "specEn": "old x-330 700 · bars down 700 · new in 700 @200 · bars up 500 stagger 100 decel",
    "specZh": "旧 -330 700 · 柱子塌 700 · 新进 700 错 200 · 柱子升 500 错 100 decelerate",
    "source": "际刻骑行 › 交互库 › 功能 › 切换最佳纪录（2025-01-15）",
    "code": "oldVal.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-330px)',opacity:0}],\n  {duration:700,easing:'cubic-bezier(.25,.1,.25,1)',fill:'forwards'});\nbars.forEach(b=>b.animate([{height:'100%'},{height:'0%'}],{duration:700,fill:'forwards'}));\nnewVal.animate([{transform:'translateX(-330px)',opacity:0},{transform:'translateX(0)',opacity:1}],\n  {duration:700,delay:200,easing:'cubic-bezier(.25,.1,.25,1)',fill:'forwards'});\nbars.forEach((b,i)=>b.animate([{height:'0%'},{height:b.dataset.h}],\n  {duration:500,delay:200+i*100,easing:'cubic-bezier(0,0,0,1)',fill:'forwards'}));",
    "video": null,
    "duration": null,
    "block": "切换最佳纪录",
    "aspect": null,
    "focus": null,
    "demo": "recordswap",
    "reuse": "high",
    "anchor": "center",
    "number": 38
  },
  {
    "id": "sx-dialog-collapse",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Tutorial Dialog Collapse",
    "zh": "教程弹窗收回入口",
    "goalEn": "a tutorial card springing in, then on close shrinking back into the button that opened it, which pops",
    "goalZh": "教程卡弹性出现，关闭时缩回拉它出来的入口按钮，按钮再弹一下",
    "params": [
      {
        "k": "Scrim",
        "v": "opacity 0→.55 · 300ms"
      },
      {
        "k": "Dialog in",
        "v": "scale .8→1 · 340ms spring(300,18)"
      },
      {
        "k": "Collapse",
        "v": "scale→.2 + 位移到入口 · 200ms"
      },
      {
        "k": "Entry pop",
        "v": "scale 1→.9 · 100ms → 1 · 100ms"
      }
    ],
    "specEn": "scrim 300 · dialog spring(300,18) · collapse 200 · entry 1→.9→1 100/100",
    "specZh": "遮罩 300 · 弹窗 spring(300,18) · 收回 200 · 入口 1→.9→1 100/100",
    "source": "手写输入法 › 交互库 › 功能 › 教程弹窗收回（2025-07-10）",
    "code": "dialog.animate([{transform:'scale(.8)'},{transform:'scale(1)'}],\n  {duration:340,delay:100,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'both'});\n// 关闭：缩回入口\nconst r=dialog.getBoundingClientRect(), e=entry.getBoundingClientRect();\ndialog.animate([\n  {opacity:1,transform:'none'},\n  {opacity:0,transform:`translate(${e.left-r.left}px,${e.top-r.top}px) scale(.2)`}\n],{duration:200,easing:'cubic-bezier(.25,.1,.25,1)',fill:'forwards'});\nentry.animate([{transform:'scale(1)'},{transform:'scale(.9)'},{transform:'scale(1)'}],\n  {duration:200,delay:200,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "教程弹窗收回",
    "aspect": null,
    "focus": null,
    "demo": "dialogcollapse",
    "reuse": "high",
    "anchor": "center",
    "number": 39
  },
  {
    "id": "hn-text-carousel-blur",
    "origin": "dingtalk",
    "cat": "text",
    "en": "Text Carousel · Blur",
    "zh": "文字轮播与模糊过渡",
    "goalEn": "headline phrases crossfading out of blur: each one sharpens while scaling down, then blurs away scaling up",
    "goalZh": "标题一句句从虚焦里清晰、再化开：进场 blur 20→0 收小，退场放大变糊",
    "params": [
      {
        "k": "In",
        "v": "opacity 0→1 · 1000ms · (.25,.1)(.25,1)"
      },
      {
        "k": "In scale",
        "v": "1.1 → 1 · 1000ms · (.05,.7,.1,1)"
      },
      {
        "k": "In blur",
        "v": "20px → 0 · 1000ms"
      },
      {
        "k": "Out",
        "v": "opacity 1→0 · 1000ms · (.33,0)(.25,1)"
      },
      {
        "k": "Out scale",
        "v": "1 → 1.1 · 1000ms · (.3,0)(.8,.15)"
      },
      {
        "k": "Out blur",
        "v": "0 → 20px · 1000ms"
      },
      {
        "k": "Cycle",
        "v": "每条 3s（进 1s · 停 1s · 出 1s）"
      }
    ],
    "specEn": "in 1.1→1 + blur 20→0 1000 · out 1→1.1 + blur 0→20 1000 · 3s per line",
    "specZh": "进 1.1→1 + blur 20→0 1000 · 出 1→1.1 + blur 0→20 1000 · 每条 3s",
    "source": "HiNoter › Leona › 登录页：文字轮播",
    "code": "enter=[[scale 1.1->1 .05,.7,.1,1],[opacity 0->1 .25,.1,.25,1],[blur 20->0 .05,.7,.1,1]] 1000ms\nexit =[[scale 1->1.1 .3,0,.8,.15],[opacity 1->0 .33,0,.25,1],[blur 0->20 .3,0,.8,.15]] 1000ms\n// 每条 3000ms 一整拍：0-1000 进，1000-2000 停，2000-3000 出",
    "video": null,
    "duration": null,
    "block": "登录页：文字轮播",
    "aspect": null,
    "focus": null,
    "demo": "textcarousel",
    "reuse": "high",
    "anchor": "center",
    "number": 40
  },
  {
    "id": "gm-grid-unlock",
    "origin": "dingtalk",
    "cat": "list",
    "en": "Grid De-blur Stagger",
    "zh": "九宫格逐个清晰",
    "goalEn": "nine tiles coming into focus one after another out of a 30px blur",
    "goalZh": "九宫格从 30px 虚焦里一格一格变清楚",
    "params": [
      {
        "k": "Blur",
        "v": "30px → 0 · 400ms"
      },
      {
        "k": "Opacity",
        "v": ".35 → 1 · same 400ms"
      },
      {
        "k": "Stagger",
        "v": "100ms per tile · start 600ms"
      },
      {
        "k": "Curve",
        "v": "(.25,.03)(.25,1)"
      }
    ],
    "specEn": "blur 30→0 400 · opacity .35→1 · stagger 100 · curve (.25,.03)(.25,1)",
    "specZh": "blur 30→0 400 · 透明度 .35→1 · 错 100ms · 曲线 (.25,.03)(.25,1)",
    "source": "Guma › Leona › 九宫格解锁",
    "code": "tiles.forEach((t,i)=>t.animate(\n  [{filter:'blur(30px)',opacity:.35},{filter:'blur(0)',opacity:1}],\n  {duration:400,delay:600+i*100,easing:'cubic-bezier(.25,.03,.25,1)',fill:'both'}));",
    "video": null,
    "duration": null,
    "block": "九宫格解锁",
    "aspect": null,
    "focus": null,
    "demo": "gridunlock",
    "reuse": "high",
    "anchor": "center",
    "number": 41
  },
  {
    "id": "l8-ecg",
    "origin": "dingtalk",
    "cat": "data",
    "en": "Heartbeat Line",
    "zh": "心电图",
    "goalEn": "a heartbeat trace drawing itself across the screen, a dot riding the tip",
    "goalZh": "一条心电图从左画到右，光点跟着笔尖走",
    "params": [
      {
        "k": "Draw",
        "v": "dashoffset path长度 → 0 · 1300ms linear"
      },
      {
        "k": "Dot",
        "v": "x 0 → 300 · 1300ms linear"
      },
      {
        "k": "Asset",
        "v": "原为 Lottie（1300ms），现用 SVG 折线"
      }
    ],
    "specEn": "stroke draw 1300 linear + dot follows",
    "specZh": "描边揭示 1300 linear + 光点跟随",
    "source": "Love8 › Leona › OB页面匹配成功交互 › 心电图",
    "code": "const len=path.getTotalLength();\npath.style.strokeDasharray=len;\npath.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:1300,easing:'linear',fill:'both'});",
    "video": null,
    "duration": null,
    "block": "OB页面匹配成功交互",
    "aspect": null,
    "focus": null,
    "demo": "ecg",
    "reuse": "high",
    "anchor": "center",
    "number": 42
  },
  {
    "id": "l8-waveform",
    "origin": "dingtalk",
    "cat": "loading",
    "en": "Voice Waveform",
    "zh": "语音波形",
    "goalEn": "twenty bars breathing out of phase while a voice message plays",
    "goalZh": "二十根柱子错开起伏，像语音正在播放",
    "params": [
      {
        "k": "Bars",
        "v": "20 根 · scaleY .25↔1"
      },
      {
        "k": "Cycle",
        "v": "1333ms · 无限循环"
      },
      {
        "k": "Stagger",
        "v": "45ms 每根"
      },
      {
        "k": "Asset",
        "v": "原为 Lottie（1333ms），现用 20 个 div"
      }
    ],
    "specEn": "20 bars scaleY loop 1333 stagger 45",
    "specZh": "20 根柱子 scaleY 循环 1333 错 45",
    "source": "Love8 › Leona › 生日快乐_发送语音祝福 › 声音对话框",
    "code": "bars.forEach((b,i)=>b.animate([\n  {transform:'scaleY(.25)'},{transform:'scaleY(.85)'},\n  {transform:'scaleY(.35)'},{transform:'scaleY(1)'},{transform:'scaleY(.25)'}\n],{duration:1333,delay:i*45,iterations:Infinity,easing:'ease-in-out'}));",
    "video": null,
    "duration": null,
    "block": "生日快乐_发送语音祝福",
    "aspect": null,
    "focus": null,
    "demo": "waveform",
    "reuse": "high",
    "anchor": "center",
    "number": 43
  },
  {
    "id": "nu-send-morph",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Input Send Morph",
    "zh": "输入框发送键变身",
    "goalEn": "typing in a chat bar: placeholder fades, camera slides aside, the send disc scales in with its arrow",
    "goalZh": "输入框里：占位文字淡出、相机键右移、发送键带着箭头弹出来",
    "params": [
      {
        "k": "Placeholder",
        "v": "opacity 1→0 · 100ms"
      },
      {
        "k": "Camera",
        "v": "x 341→444 · 300ms @100"
      },
      {
        "k": "Send",
        "v": "scale 0→1 · 300ms @200"
      },
      {
        "k": "Arrow",
        "v": "x -86→0 · 300ms @200"
      },
      {
        "k": "Reverse",
        "v": "全部 @2000 反向 300ms"
      }
    ],
    "specEn": "placeholder 100 · camera x+103 300 · send scale 0→1 300 · arrow x 300",
    "specZh": "占位 100 · 相机 x+103 300 · 发送 scale 300 · 箭头 x 300",
    "source": "NoteeUp › Leona › 交互优化 › 文字输入交互",
    "code": "ph.animate([{opacity:1},{opacity:0}],{duration:100,fill:'both'});\ncam.animate([{transform:'translateX(0)'},{transform:'translateX(103px)'}],{duration:300,delay:100,fill:'both'});\nsend.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:300,delay:200,fill:'both'});\narrow.animate([{transform:'translateX(-86px)'},{transform:'translateX(0)'}],{duration:300,delay:200,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "交互优化",
    "aspect": null,
    "focus": null,
    "demo": "sendmorph",
    "reuse": "mid",
    "anchor": "center",
    "number": 44
  },
  {
    "id": "nu-btn-shine",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Button Shine Sweep",
    "zh": "按钮扫光",
    "goalEn": "a highlight band sweeping across a dark CTA button once every 1.2s",
    "goalZh": "一道高光每 1.2s 从左扫过深色按钮",
    "params": [
      {
        "k": "Sweep",
        "v": "x -252 → 1284 · 1200ms"
      },
      {
        "k": "Curve",
        "v": "(.4,.8)(.74,1)"
      },
      {
        "k": "Loop",
        "v": "无限循环"
      }
    ],
    "specEn": "x -252→1284 1200 (.4,.8)(.74,1) loop",
    "specZh": "x -252→1284 1200 · 曲线 (.4,.8)(.74,1) · 循环",
    "source": "NoteeUp › Leona › 会员套餐页面动画 / 首页录音动画和按钮扫光",
    "code": "shine.animate([{transform:'translateX(-252px)'},{transform:'translateX(1284px)'}],\n  {duration:1200,iterations:Infinity,easing:'cubic-bezier(.4,.8,.74,1)'});",
    "video": null,
    "duration": null,
    "block": "会员套餐页面动画",
    "aspect": null,
    "focus": null,
    "demo": "btnshine",
    "reuse": "high",
    "anchor": "center",
    "number": 45
  },
  {
    "id": "fj-anniversary",
    "origin": "dingtalk",
    "cat": "celebration",
    "en": "Anniversary Cards Fan",
    "zh": "纪念日卡片扇形展开",
    "goalEn": "four tags flying out from the centre one every 67ms while the page blurs out",
    "goalZh": "四张标签每 67ms 从中心弹出一张，背景页面同时虚掉",
    "params": [
      {
        "k": "Cards",
        "v": "scale .25→1 · 267ms · 起始错 67ms"
      },
      {
        "k": "Settle",
        "v": "scale 1→.94 + Y +8 · 267ms"
      },
      {
        "k": "Blur",
        "v": "页面 blur 0→90（手机折 32px）· 167ms · 回 @2400 167ms"
      },
      {
        "k": "Plus",
        "v": "Angle -45→15→0 · 167+167ms"
      },
      {
        "k": "Vignette",
        "v": "黑色遮罩 0→.07 · 167ms"
      }
    ],
    "specEn": "cards 267 stagger 67 · page blur 90 167 · plus -45→15→0",
    "specZh": "卡片 267 错 67 · 页面模糊 90 167ms · 十字 -45→15→0",
    "source": "FamJoy › Leona › 纪念日",
    "code": "page.animate([{filter:'blur(0)'},{filter:'blur(90px)'}],{duration:167,fill:'both'});\ncards.forEach((c,i)=>{\n  c.animate([{transform:'translate(-50%,-50%) scale(.25)'},{transform:'translate(-50%,-50%) scale(1)'}],\n    {duration:267,delay:i*67,easing:'cubic-bezier(.17,0,.83,1)',fill:'both'});\n});\nplus.animate([{transform:'rotate(-45deg)'},{transform:'rotate(15deg)'}],{duration:167,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "纪念日",
    "aspect": null,
    "focus": null,
    "demo": "anniversary",
    "reuse": "high",
    "anchor": "center",
    "number": 46
  },
  {
    "id": "fj-home-collapse",
    "origin": "dingtalk",
    "cat": "list",
    "en": "Home Card Collapse",
    "zh": "首页卡片收起",
    "goalEn": "the top card squashing flat and fading while the next card rises to take its place",
    "goalZh": "上面那张卡压扁消失，下面那张卡滑上来补位",
    "params": [
      {
        "k": "Card A",
        "v": "scaleY 1→.2 + Y -264 · 333ms · (.33,0)(.67,1)"
      },
      {
        "k": "Card A fade",
        "v": "opacity 1→0 · 100ms @233"
      },
      {
        "k": "Card B",
        "v": "Y +236 · 333ms"
      },
      {
        "k": "Hint",
        "v": "opacity 0→1 · 167ms"
      }
    ],
    "specEn": "top card scaleY .2 + y-264 333 · fade 100 · next card y-236 333",
    "specZh": "上卡 scaleY .2 + y-264 333 · 淡出 100 · 下卡 y-236 333",
    "source": "FamJoy › Leona › 首页",
    "code": "a.animate([{transform:'scaleY(1) translateY(0)'},{transform:'scaleY(.2) translateY(-264px)'}],\n  {duration:333,easing:'cubic-bezier(.33,0,.67,1)',fill:'both'});\na.animate([{opacity:1},{opacity:0}],{duration:100,delay:233,fill:'both'});\nb.animate([{transform:'translateY(0)'},{transform:'translateY(-236px)'}],\n  {duration:333,easing:'cubic-bezier(.33,0,.67,1)',fill:'both'});",
    "video": null,
    "duration": null,
    "block": "首页",
    "aspect": null,
    "focus": null,
    "demo": "homecollapse",
    "reuse": "high",
    "anchor": "center",
    "number": 47
  },
  {
    "id": "vd-first-guide",
    "origin": "dingtalk",
    "cat": "guide",
    "en": "First-Launch Guide",
    "zh": "首次进入引导",
    "goalEn": "the logo shrinking to the top corner, then title, body and CTA rising 40px one after another",
    "goalZh": "logo 缩到左上角，随后标题、正文、按钮每 100ms 上浮 40px",
    "params": [
      {
        "k": "Logo",
        "v": "scale .83→.34 · 700ms @1700 · Y -229 · (.48,.04)(.52,.96)"
      },
      {
        "k": "Title",
        "v": "opacity 400ms @3200 + Y -40 600ms"
      },
      {
        "k": "Body",
        "v": "opacity 400ms @3300 + Y -40 600ms"
      },
      {
        "k": "CTA",
        "v": "opacity 400ms @3400 + Y -40 600ms"
      }
    ],
    "specEn": "logo .83→.34 700 @1700 · title/body/cta 400 fade + y40 600 stagger 100",
    "specZh": "logo .83→.34 700 @1700 · 标题/正文/按钮 400 淡入 + y40 600 错 100",
    "source": "Voiceday › Leona › 新用户首次进入引导",
    "code": "logo.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-229px) scale(.42)'}],\n  {duration:700,delay:1700,easing:'cubic-bezier(.48,.04,.52,.96)',fill:'both'});\n[ttl,sub,cta].forEach((el,i)=>{\n  el.animate([{opacity:0},{opacity:1}],{duration:400,delay:3200+i*100,easing:'linear',fill:'both'});\n  el.animate([{transform:'translateY(40px)'},{transform:'translateY(0)'}],{duration:600,delay:3200+i*100,fill:'both'});\n});",
    "video": null,
    "duration": null,
    "block": "新用户首次进入引导",
    "aspect": null,
    "focus": null,
    "demo": "firstguide2",
    "reuse": "high",
    "anchor": "center",
    "number": 48
  },
  {
    "id": "vq-retention-popup",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Retention Popup",
    "zh": "挽留弹窗 · 过冲 + 光晕 + 光圈",
    "goalEn": "a card scales .8 → 1.03 → 1, while a halo expands 1 → 15×, a dashed ring spins for 4.3s and the CTA breathes .9↔1",
    "goalZh": "弹窗 .8→1.03→1 落定，光晕放大 15 倍、虚线光圈转 4.3 秒、按钮 .9↔1 呼吸",
    "params": [
      {
        "k": "Popup",
        "v": "Scale .8→1.03 · 0–300ms · (0,0)(.58,1)"
      },
      {
        "k": "Settle",
        "v": "Scale 1.03→1 · 300–500ms · (.42,0)(1,1) · Opacity 0–200 linear"
      },
      {
        "k": "Halo",
        "v": "Scale 1→15 · 0–1200ms · (0,0)(.58,1)"
      },
      {
        "k": "Ring",
        "v": "Angle 0→360° · 4300ms · 循环旋转 · Opacity 0–300"
      },
      {
        "k": "CTA",
        "v": "Scale 1→.9 800–1000 → 1 1000–1200 → 1→.9 1200–1400 → 1 1400–1600 · 停 300ms 循环"
      },
      {
        "k": "Copy",
        "v": "Center X 20pt→ / ← 0–300ms · 回 3pt 300–600ms"
      }
    ],
    "specEn": "scale .8→1.03 300 → 1 200 · halo 1→15 1200 · ring 4300 loop · CTA .9 pattern",
    "specZh": "缩放 .8→1.03 300 → 1 200 · 光晕 1200 · 光圈 4300 循环 · 按钮 .9 循环",
    "source": "元气伸展 › 交互文档 › 20240719-挽留弹窗",
    "code": "pop.animate([{transform:'scale(.8)'},{transform:'scale(1.03)'}],{duration:300,easing:'cubic-bezier(0,0,.58,1)',fill:'both'});\npop.animate([{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:200,delay:300,easing:'cubic-bezier(.42,0,1,1)',fill:'both'});\nhalo.animate([{transform:'scale(1)'},{transform:'scale(15)'}],{duration:1200,easing:'cubic-bezier(0,0,.58,1)',fill:'both'});\nring.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:4300,iterations:Infinity,easing:'linear'});",
    "video": null,
    "duration": null,
    "block": "20240719-挽留弹窗",
    "aspect": null,
    "focus": null,
    "demo": "retentionpop",
    "reuse": "high",
    "anchor": "center",
    "number": 49
  },
  {
    "id": "vq-chapter-intro",
    "origin": "dingtalk",
    "cat": "text",
    "en": "Chapter Intro Lines",
    "zh": "章节标题对向入场",
    "goalEn": "title line comes down 20pt through a mask while the subtitle rises 20pt into its own mask, 100ms apart",
    "goalZh": "标题从上方 20pt 落进遮罩，副标题从下方 20pt 升上来，错 100ms",
    "params": [
      {
        "k": "Line 1",
        "v": "Center Y 20pt ↓ · 100–700ms · 600ms · (.25,.1)(.25,1)"
      },
      {
        "k": "Line 2",
        "v": "Center Y 20pt ↑ · 200–800ms · 600ms · same"
      },
      {
        "k": "Mask",
        "v": "两段文字都带蒙版，到位才显示"
      },
      {
        "k": "Bg",
        "v": "背景动画 0–3000ms · linear"
      }
    ],
    "specEn": "line1 y -20 100–700 · line2 y +20 200–800 · masks · bg 3000 linear",
    "specZh": "行1 下 20pt 100–700 · 行2 上 20pt 200–800 · 蒙版 · 背景 3000",
    "source": "元气伸展 › 交互文档 › 新用户引导（2025-12-17）",
    "code": "l1.animate([{transform:'translateY(-20px)'},{transform:'translateY(0)'}],\n  {duration:600,delay:100,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\nl2.animate([{transform:'translateY(20px)'},{transform:'translateY(0)'}],\n  {duration:600,delay:200,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});",
    "video": null,
    "duration": null,
    "block": "新用户引导（2025-12-17）",
    "aspect": null,
    "focus": null,
    "demo": "chapterintro",
    "reuse": "high",
    "anchor": "center",
    "number": 50
  },
  {
    "id": "hc-logo-swing",
    "origin": "dingtalk",
    "cat": "loading",
    "en": "Logo Swing-In",
    "zh": "logo 摆入",
    "goalEn": "the logo scales in from 0 while swinging from −120° through 5° and −3° to rest at 0°",
    "goalZh": "logo 从 0 放大进来，同时从 -120° 摆到 5°、回 -3°、落 0°",
    "params": [
      {
        "k": "Scale",
        "v": "0→1 · 0–400ms · (.25,.1)(.25,1)"
      },
      {
        "k": "Angle",
        "v": "−120→5° · 0–400ms · (.42,0)(.58,1)"
      },
      {
        "k": "Settle",
        "v": "5→−3° · 400–600ms · 200ms；−3→0° · 600–800ms · 200ms"
      },
      {
        "k": "Text",
        "v": "Scale .4→1 + Opacity 0→1 · 300–700ms"
      }
    ],
    "specEn": "scale 400 · angle −120→5 400 → −3 200 → 0 200 · text 300–700",
    "specZh": "缩放 400 · 角度 −120→5 400 → −3 200 → 0 200 · 文字 300–700",
    "source": "HyCleaner › 交互文档 › 功能页面 › HyCleaner-首页启动 / 雷达扫描",
    "code": "logo.animate([{transform:'scale(0) rotate(-120deg)'},{transform:'scale(1) rotate(5deg)'}],\n  {duration:400,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\nlogo.animate([{transform:'rotate(5deg)'},{transform:'rotate(-3deg)'}],{duration:200,delay:400,fill:'both'});\nlogo.animate([{transform:'rotate(-3deg)'},{transform:'rotate(0deg)'}],{duration:200,delay:600,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "HyCleaner-首页启动",
    "aspect": null,
    "focus": null,
    "demo": "swinglogo",
    "reuse": "high",
    "anchor": "center",
    "number": 51
  },
  {
    "id": "hc-number-roll",
    "origin": "dingtalk",
    "cat": "data",
    "en": "Scan Counter Roll",
    "zh": "扫描数字滚动 30.45→0",
    "goalEn": "a counter falling from 30.45 to 0 in 700ms while the caption fades in",
    "goalZh": "数字 700ms 从 30.45 滚到 0，说明文字同时淡入",
    "params": [
      {
        "k": "Number",
        "v": "30.45→0 · 1100–1800ms · 700ms · (.25,.1)(.25,1)"
      },
      {
        "k": "Guide variant",
        "v": "30.45→0 · 800–1300ms · 500ms"
      },
      {
        "k": "Copy",
        "v": "文字和按钮 Opacity 0→1 · 0–400ms · 400ms"
      }
    ],
    "specEn": "30.45→0 700 (.25,.1)(.25,1) · copy 400",
    "specZh": "30.45→0 700 · 文案 400",
    "source": "HyCleaner › 交互文档 › 功能页面 › HyCleaner-扫描完成 / 引导页",
    "code": "// 700ms，ease (.25,.1)(.25,1) 近似\nt=performance.now();\nrequestAnimationFrame(function tick(now){\n  const p=Math.min(1,(now-t)/700), e=1-Math.pow(1-p,2);\n  num.textContent=(30.45*(1-e)).toFixed(2);\n  if(p<1) requestAnimationFrame(tick);\n});",
    "video": "assets/v/counter.mp4",
    "poster": "assets/c/counter.jpg",
    "duration": null,
    "block": "HyCleaner-扫描完成",
    "aspect": 2.174129353233831,
    "focus": "center 32%",
    "demo": "numroll",
    "reuse": "high",
    "anchor": "center",
    "number": 52,
    "videoDuration": 5
  },
  {
    "id": "nm-guide-cards",
    "origin": "dingtalk",
    "cat": "guide",
    "en": "Guide Cards Fly-In",
    "zh": "新手引导 · 卡片对向飞入",
    "goalEn": "the page slides 375pt, then two cards fly in from opposite sides tilted ±10°, with a star, a phone and a country label",
    "goalZh": "页面滑动 375pt，两张卡片从左右带 ±10° 倾斜飞入，再接星星、手机、国家",
    "params": [
      {
        "k": "Page",
        "v": "Center X 375pt ← · 0–500ms · 500ms · (.25,.1)(.25,1)"
      },
      {
        "k": "Card top",
        "v": "X 128pt → · 300–1000ms · 700ms · Angle −10°→0° · Opacity 0→1"
      },
      {
        "k": "Card bottom",
        "v": "X 138pt ← · 500–1200ms · 700ms · Angle 10°→0°"
      },
      {
        "k": "Star",
        "v": "Opacity 0→1 · 500–1200ms · 700ms · Y 10pt ↑"
      },
      {
        "k": "Phone",
        "v": "Opacity 0→1 · 300–1000ms · 700ms · Y 46pt ↑"
      },
      {
        "k": "Country",
        "v": "Opacity 0→1 · 500–1400ms · 900ms"
      }
    ],
    "specEn": "page x375 500 · cards x128/138 700 @300/500 ±10° · star/phone/country",
    "specZh": "页面 x375 500 · 卡片 x128/138 700 @300/500 ±10° · 星星/手机/国家",
    "source": "Nomeet › 交互文档 › 功能页面 › 新手引导",
    "code": "page.animate([{transform:'translateX(375px)'},{transform:'translateX(0)'}],{duration:500,fill:'both'});\ntop.animate([{transform:'translateX(128px) rotate(-10deg)',opacity:0},{transform:'translateX(0) rotate(0)',opacity:1}],\n  {duration:700,delay:300,fill:'both'});\nbottom.animate([{transform:'translateX(-138px) rotate(10deg)',opacity:0},{transform:'translateX(0) rotate(0)',opacity:1}],\n  {duration:700,delay:500,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "新手引导",
    "aspect": null,
    "focus": null,
    "demo": "guidecards",
    "reuse": "high",
    "anchor": "center",
    "number": 53
  },
  {
    "id": "td-card-resize",
    "origin": "transitions",
    "cat": "card",
    "en": "Card resize",
    "zh": "卡片尺寸变化",
    "goalEn": "Smooth card resize transition",
    "goalZh": "卡片尺寸平滑过渡",
    "params": [
      {
        "k": "resize-dur",
        "v": "300ms"
      },
      {
        "k": "resize-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Smooth card resize transition",
    "specZh": "卡片尺寸平滑过渡",
    "source": "Transitions.dev › Essential › Card resize",
    "url": "https://transitions.dev/detail.html?t=card-resize",
    "code": "/* Transitions.dev — Card resize */\n\n/*\n  Usage:\n    <div class=\"t-resize\">…</div>\n\n  Put `.t-resize` on any element and change its width/height\n  (directly, or via a state class such as `.is-small`). The\n  transition will tween the two sizes.\n*/\n\n:root {\n  --resize-dur: 300ms;\n  --resize-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-resize {\n  transition:\n    width  var(--resize-dur) var(--resize-ease),\n    height var(--resize-dur) var(--resize-ease);\n  will-change: width, height;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-resize { transition: none !important; }\n}",
    "video": null,
    "duration": 0.3,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 54
  },
  {
    "id": "td-notification-badge",
    "origin": "transitions",
    "cat": "feedback",
    "en": "Notification badge",
    "zh": "通知角标弹入",
    "goalEn": "Diagonal slide with spring pop-in",
    "goalZh": "沿对角滑入并弹性放大",
    "params": [
      {
        "k": "badge-slide-dur",
        "v": "260ms"
      },
      {
        "k": "badge-pop-dur",
        "v": "500ms"
      },
      {
        "k": "badge-pop-close-dur",
        "v": "180ms"
      },
      {
        "k": "badge-fade-dur",
        "v": "400ms"
      },
      {
        "k": "badge-fade-close-dur",
        "v": "180ms"
      },
      {
        "k": "badge-blur",
        "v": "2px"
      },
      {
        "k": "badge-offset-x",
        "v": "-8.2px"
      },
      {
        "k": "badge-offset-y",
        "v": "12.4px"
      },
      {
        "k": "badge-slide-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "badge-pop-ease",
        "v": "cubic-bezier(0.34, 1.36, 0.64, 1)"
      },
      {
        "k": "badge-close-ease",
        "v": "cubic-bezier(0.4, 0, 0.2, 1)"
      }
    ],
    "specEn": "Diagonal slide with spring pop-in",
    "specZh": "沿对角滑入并弹性放大",
    "source": "Transitions.dev › Essential › Notification badge",
    "url": "https://transitions.dev/detail.html?t=notification-badge",
    "code": "/* Transitions.dev — Notification badge */\n\n/*\n  Usage:\n    <!-- Place .t-badge inside your trigger (bell icon, button, etc.). -->\n    <!-- The trigger must be position: relative so .t-badge can anchor to it. -->\n    <button class=\"your-trigger\" style=\"position: relative\">\n      <!-- your icon / trigger contents -->\n      <span class=\"t-badge\" data-open=\"false\">\n        <span class=\"t-badge-dot\">1</span>\n      </span>\n    </button>\n\n  State: toggle data-open=\"true\" / \"false\" on .t-badge.\n  Only the badge slides + pops — the trigger itself stays put.\n*/\n\n:root {\n  --badge-slide-dur: 260ms;\n  --badge-pop-dur: 500ms;\n  --badge-pop-close-dur: 180ms;\n  --badge-fade-dur: 400ms;\n  --badge-fade-close-dur: 180ms;\n  --badge-blur: 2px;\n  --badge-offset-x: -8.2px;\n  --badge-offset-y: 12.4px;\n  --badge-slide-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --badge-pop-ease: cubic-bezier(0.34, 1.36, 0.64, 1);\n  --badge-close-ease: cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n@keyframes t-badge-slide-in {\n  from { transform: translate(var(--badge-offset-x), var(--badge-offset-y)); }\n  to   { transform: translate(0, 0); }\n}\n\n/* .t-badge is the absolutely-positioned wrapper for the dot.\n   Adjust top/right (or left/bottom) to anchor it on your trigger. */\n.t-badge {\n  position: absolute;\n  top: -6px;\n  right: -8px;\n  pointer-events: none;\n  will-change: transform;\n}\n.t-badge[data-open=\"true\"] {\n  animation: t-badge-slide-in var(--badge-slide-dur) var(--badge-slide-ease);\n}\n\n.t-badge-dot {\n  display: block;\n  transform-origin: center;\n  transform: scale(1);\n  opacity: 1;\n  filter: blur(0);\n  transition:\n    transform var(--badge-pop-dur)  var(--badge-pop-ease),\n    opacity   var(--badge-fade-dur) var(--badge-pop-ease),\n    filter    var(--badge-pop-dur)  var(--badge-pop-ease);\n  will-change: transform, opacity, filter;\n}\n.t-badge[data-open=\"false\"] .t-badge-dot {\n  transform: scale(0);\n  opacity: 0;\n  filter: blur(var(--badge-blur));\n  transition:\n    transform var(--badge-pop-close-dur)  var(--badge-close-ease),\n    opacity   var(--badge-fade-close-dur) var(--badge-close-ease),\n    filter    var(--badge-pop-close-dur)  var(--badge-close-ease);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-badge, .t-badge-dot { animation: none !important; transition: none !important; }\n}",
    "video": null,
    "duration": 0.5,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 55
  },
  {
    "id": "td-organic-shimmer",
    "origin": "transitions",
    "cat": "loop",
    "en": "Organic shimmer",
    "zh": "有机扫光（Pro）",
    "goalEn": "Wavy shimmer with phase-locked edge glow",
    "goalZh": "波浪扫光，边缘辉光锁相",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Wavy shimmer with phase-locked edge glow",
    "specZh": "波浪扫光，边缘辉光锁相",
    "source": "Transitions.dev › Essential › Organic shimmer",
    "url": "https://transitions.dev/detail.html?t=organic-shimmer",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=organic-shimmer */\n",
    "video": null,
    "duration": null,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 56
  },
  {
    "id": "td-shimmer-text",
    "origin": "transitions",
    "cat": "text",
    "en": "Shimmer text",
    "zh": "文字扫光",
    "goalEn": "Masked gradient sweep across text",
    "goalZh": "遮罩渐变扫过文字",
    "params": [
      {
        "k": "shimmer-dur",
        "v": "2000ms"
      },
      {
        "k": "shimmer-base",
        "v": "#7c7c7c"
      },
      {
        "k": "shimmer-highlight",
        "v": "#0d0d0d"
      },
      {
        "k": "shimmer-band",
        "v": "400%"
      },
      {
        "k": "shimmer-ease",
        "v": "linear"
      }
    ],
    "specEn": "Masked gradient sweep across text",
    "specZh": "遮罩渐变扫过文字",
    "source": "Transitions.dev › Essential › Shimmer text",
    "url": "https://transitions.dev/detail.html?t=shimmer-text",
    "code": "/* Transitions.dev — Shimmer text */\n\n/*\n  Usage:\n    <!-- Duplicate the visible string into data-text so the\n         ::before layer can mask the gradient onto the same\n         glyphs. Keep them in sync if the text changes. -->\n    <span class=\"t-shimmer\" data-text=\"Planning next moves\">\n      Planning next moves\n    </span>\n\n  Pure CSS — no JS, no class toggling. Tune --shimmer-base /\n  --shimmer-highlight in your own theme rules so the colors\n  follow light / dark mode.\n*/\n\n:root {\n  --shimmer-dur: 2000ms;\n  --shimmer-base: #7c7c7c;\n  --shimmer-highlight: #0d0d0d;\n  --shimmer-band: 400%;\n  --shimmer-ease: linear;\n}\n\n/* Two-layer construction:\n   1. The base text renders normally in --shimmer-base.\n   2. ::before duplicates it via content: attr(data-text),\n      paints a transparent → highlight → transparent gradient\n      onto it, and clips that gradient to the glyphs via\n      background-clip: text. Animating background-position\n      sweeps the band across the text. */\n.t-shimmer {\n  position: relative;\n  display: inline-block;\n  color: var(--shimmer-base);\n}\n.t-shimmer::before {\n  content: attr(data-text);\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background-image: linear-gradient(\n    90deg,\n    transparent          0%,\n    transparent         40%,\n    var(--shimmer-highlight) 50%,\n    transparent         60%,\n    transparent        100%\n  );\n  background-size: var(--shimmer-band) 100%;\n  background-repeat: no-repeat;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  animation: t-shimmer var(--shimmer-dur) var(--shimmer-ease) infinite;\n}\n@keyframes t-shimmer {\n  0%   { background-position: 100% 0; }\n  100% { background-position: 0% 0; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-shimmer::before { animation: none !important; }\n}",
    "video": null,
    "duration": 2,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 57
  },
  {
    "id": "td-accordion",
    "origin": "transitions",
    "cat": "list",
    "en": "Accordion",
    "zh": "手风琴展开",
    "goalEn": "Grid-rows height with chevron morph",
    "goalZh": "行高展开同时箭头变形",
    "params": [
      {
        "k": "acc-expand",
        "v": "250ms"
      },
      {
        "k": "acc-collapse",
        "v": "250ms"
      },
      {
        "k": "acc-chevron",
        "v": "250ms"
      },
      {
        "k": "acc-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Grid-rows height with chevron morph",
    "specZh": "行高展开同时箭头变形",
    "source": "Transitions.dev › Essential › Accordion",
    "url": "https://transitions.dev/detail.html?t=accordion",
    "code": "/* Transitions.dev — Accordion expand */\n\n/*\n  Usage:\n    <div class=\"t-acc\" data-open=\"false\">\n      <button class=\"t-acc-head\" aria-expanded=\"false\">\n        Title\n        <span class=\"t-acc-chevron\">\n          <svg viewBox=\"0 0 16 16\"><path d=\"M4 6.5L8 10.5L12 6.5\"/></svg>\n        </span>\n      </button>\n      <div class=\"t-acc-panel\"><div class=\"t-acc-panel-inner\"> … </div></div>\n    </div>\n\n  Toggle `data-open` on the item. The panel animates via\n  grid-template-rows 0fr ↔ 1fr (no JS height measuring) and\n  the chevron flips vertically (scaleY) from a \"v\" to a \"^\".\n*/\n\n:root {\n  --acc-expand: 250ms;\n  --acc-collapse: 250ms;\n  --acc-chevron: 250ms;\n  --acc-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* grid-template-rows 0fr → 1fr gives a clean height animation\n   with no JS measurement; the inner element clips overflow. */\n.t-acc-panel {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows var(--acc-collapse) var(--acc-ease);\n}\n.t-acc[data-open=\"true\"] .t-acc-panel {\n  grid-template-rows: 1fr;\n  transition: grid-template-rows var(--acc-expand) var(--acc-ease);\n}\n.t-acc-panel-inner {\n  overflow: hidden;\n  opacity: 0;\n  filter: blur(2px);\n  transition:\n    opacity var(--acc-collapse) var(--acc-ease),\n    filter var(--acc-collapse) var(--acc-ease);\n}\n.t-acc[data-open=\"true\"] .t-acc-panel-inner {\n  opacity: 1;\n  filter: blur(0);\n  transition:\n    opacity var(--acc-expand) var(--acc-ease),\n    filter var(--acc-expand) var(--acc-ease);\n}\n/* Flip the chevron vertically to turn the \"v\" into a \"^\".\n   scaleY(-1) about the centre passes through a flat line at\n   the midpoint (same look as a `d:` path morph) but animates\n   in every browser, unlike CSS `d:` morphing (Chromium only).\n   The chevron path is symmetric about the 16x16 viewBox\n   centre, so the flip lands exactly on the \"^\"; non-scaling\n   -stroke keeps the stroke width constant through the flip. */\n.t-acc-chevron {\n  display: inline-flex;\n  transform: scaleY(1);\n  transform-origin: center;\n  transition: transform var(--acc-chevron) var(--acc-ease);\n}\n.t-acc-chevron path { vector-effect: non-scaling-stroke; }\n.t-acc[data-open=\"true\"] .t-acc-chevron {\n  transform: scaleY(-1);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-acc-panel, .t-acc-panel-inner, .t-acc-chevron {\n    transition: none !important;\n  }\n}",
    "video": null,
    "duration": 0.25,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 58
  },
  {
    "id": "td-learn-more-hover",
    "origin": "transitions",
    "cat": "button",
    "en": "Learn more hover",
    "zh": "了解更多悬停",
    "goalEn": "Chevron shifts and opens on hover",
    "goalZh": "箭头在悬停时移动并展开",
    "params": [
      {
        "k": "learn-shift",
        "v": "2px"
      },
      {
        "k": "learn-spread",
        "v": "8deg"
      },
      {
        "k": "learn-in",
        "v": "350ms"
      },
      {
        "k": "learn-out",
        "v": "350ms"
      },
      {
        "k": "learn-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Chevron shifts and opens on hover",
    "specZh": "箭头在悬停时移动并展开",
    "source": "Transitions.dev › Essential › Learn more hover",
    "url": "https://transitions.dev/detail.html?t=learn-more-hover",
    "code": "/* Transitions.dev — Learn more hover */\n\n/*\n  Usage:\n    <button class=\"t-learn\">Learn more\n      <span class=\"t-learn-chevron\"><svg>\n        <path class=\"t-learn-arm t-learn-arm-top\" d=\"M6 4L10 8\"/>\n        <path class=\"t-learn-arm t-learn-arm-bot\" d=\"M10 8L6 12\"/>\n      </svg></span>\n    </button>\n\n  On hover the chevron shifts right and its two arms rotate\n  apart about the apex (10, 8) so the angle opens; hover-out\n  returns. Pure CSS.\n*/\n\n:root {\n  --learn-shift: 2px;\n  --learn-spread: 8deg;\n  --learn-in: 350ms;\n  --learn-out: 350ms;\n  --learn-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-learn-chevron {\n  display: inline-flex;\n  transform: translateX(0);\n  transition: transform var(--learn-out) var(--learn-ease);\n}\n.t-learn-arm {\n  transform-box: view-box;\n  transform-origin: 10px 8px;\n  vector-effect: non-scaling-stroke;\n  transition: transform var(--learn-out) var(--learn-ease);\n}\n.t-learn:hover .t-learn-chevron { transform: translateX(var(--learn-shift)); transition-duration: var(--learn-in); }\n.t-learn:hover .t-learn-arm { transition-duration: var(--learn-in); }\n.t-learn:hover .t-learn-arm-top { transform: rotate(var(--learn-spread)); }\n.t-learn:hover .t-learn-arm-bot { transform: rotate(calc(var(--learn-spread) * -1)); }\n\n@media (prefers-reduced-motion: reduce) {\n  .t-learn-chevron, .t-learn-arm { transition: none !important; }\n}",
    "video": null,
    "duration": 0.35,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 59
  },
  {
    "id": "td-pro-gradient-text",
    "origin": "transitions",
    "cat": "text",
    "en": "Pro gradient text",
    "zh": "渐变文字（Pro）",
    "goalEn": "Colour washes orbit the letters on a loop",
    "goalZh": "彩色光带循环绕过字母",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Colour washes orbit the letters on a loop",
    "specZh": "彩色光带循环绕过字母",
    "source": "Transitions.dev › Essential › Pro gradient text",
    "url": "https://transitions.dev/detail.html?t=pro-gradient-text",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=pro-gradient-text */\n",
    "video": null,
    "duration": null,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 60
  },
  {
    "id": "td-banner-stacking",
    "origin": "transitions",
    "cat": "list",
    "en": "Banner stacking",
    "zh": "横幅堆叠",
    "goalEn": "Banners stack like toasts, three deep",
    "goalZh": "像 toast 一样堆叠三层",
    "params": [
      {
        "k": "stack-open",
        "v": "350ms"
      },
      {
        "k": "stack-close",
        "v": "250ms"
      },
      {
        "k": "stack-rise",
        "v": "60px"
      },
      {
        "k": "stack-blur",
        "v": "2px"
      },
      {
        "k": "stack-scale",
        "v": "0.97"
      },
      {
        "k": "stack-peek",
        "v": "12px"
      },
      {
        "k": "stack-spread-gap",
        "v": "8px"
      },
      {
        "k": "stack-depth-scale",
        "v": "0.06"
      },
      {
        "k": "stack-depth-fade",
        "v": "0.4"
      },
      {
        "k": "stack-depth1-blur",
        "v": "1px"
      },
      {
        "k": "stack-depth2-blur",
        "v": "2px"
      },
      {
        "k": "stack-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Banners stack like toasts, three deep",
    "specZh": "像 toast 一样堆叠三层",
    "source": "Transitions.dev › Essential › Banner stacking",
    "url": "https://transitions.dev/detail.html?t=banner-stacking",
    "code": "/* Transitions.dev — Banner stacking */\n\n/*\n  Usage:\n    <div class=\"t-stack\">\n      <div class=\"t-stack-banner\" data-depth=\"0\">…</div>\n    </div>\n\n  Sonner-style. Append a new banner with .is-enter + data-depth\n  0, step every older banner's data-depth one back, force one\n  reflow, then remove .is-enter in the same task (a rAF hop is\n  skipped when the frame clock is throttled). A fourth banner\n  gets .is-leaving; remove it after --stack-close. Hover spread\n  is geometry in JS: pointer inside the collapsed stack box adds\n  .is-spread, and it holds until the pointer leaves the taller\n  spread column ((stack height + gap) * 2 above).\n*/\n\n:root {\n  --stack-open: 350ms;\n  --stack-close: 250ms;\n  --stack-rise: 60px;\n  --stack-blur: 2px;\n  --stack-scale: 0.97;\n  --stack-peek: 12px;\n  --stack-spread-gap: 8px;\n  --stack-depth-scale: 0.06;\n  --stack-depth-fade: 0.4;\n  --stack-depth1-blur: 1px;\n  --stack-depth2-blur: 2px;\n  --stack-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-stack { position: relative; }\n.t-stack-banner {\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  /* Centre origin so an arriving banner scales like a toast; the\n     push-back depths switch to the bottom edge, which they can do\n     freely because the swap happens at identity. */\n  transform-origin: 50% 50%;\n  /* Explicit blur(0) rather than an unset filter — blur → none is\n     not reliably interpolated, and the cross-blur would snap. */\n  filter: blur(0);\n  will-change: transform, opacity, filter;\n  transition:\n    transform var(--stack-open) var(--stack-ease),\n    opacity var(--stack-open) var(--stack-ease),\n    filter var(--stack-open) var(--stack-ease);\n}\n.t-stack-banner[data-depth=\"0\"] {\n  z-index: 3;\n  transform: translateY(0) scale(1);\n  opacity: 1;\n}\n.t-stack-banner[data-depth=\"1\"] {\n  z-index: 2;\n  transform-origin: 50% 100%;\n  transform: translateY(calc(var(--stack-peek) * -1))\n             scale(calc(1 - var(--stack-depth-scale)));\n  opacity: calc(1 - var(--stack-depth-fade));\n  filter: blur(var(--stack-depth1-blur));\n}\n.t-stack-banner[data-depth=\"2\"] {\n  z-index: 1;\n  transform-origin: 50% 100%;\n  transform: translateY(calc(var(--stack-peek) * -2))\n             scale(calc(1 - var(--stack-depth-scale) * 2));\n  opacity: calc(1 - var(--stack-depth-fade) * 1.6);\n  filter: blur(var(--stack-depth2-blur));\n}\n/* Spread: newest stays put, older ones climb one banner height\n   each (100% = the banner's own height). Driven by a class, not\n   :hover — the gaps between spread banners belong to no element. */\n.t-stack.is-spread .t-stack-banner[data-depth=\"1\"],\n.t-stack.is-spread .t-stack-banner[data-depth=\"2\"] { opacity: 1; filter: blur(0); }\n.t-stack.is-spread .t-stack-banner[data-depth=\"1\"] {\n  transform: translateY(calc((100% + var(--stack-spread-gap)) * -1)) scale(1);\n}\n.t-stack.is-spread .t-stack-banner[data-depth=\"2\"] {\n  transform: translateY(calc((100% + var(--stack-spread-gap)) * -2)) scale(1);\n}\n.t-stack-banner.is-enter {\n  transition: none;\n  transform: translateY(var(--stack-rise)) scale(var(--stack-scale));\n  opacity: 0;\n  filter: blur(var(--stack-blur));\n}\n.t-stack-banner.is-leaving {\n  z-index: 0;\n  transform-origin: 50% 100%;\n  transform: translateY(calc(var(--stack-peek) * -3))\n             scale(calc(1 - var(--stack-depth-scale) * 3));\n  opacity: 0;\n  filter: blur(var(--stack-blur));\n  transition:\n    transform var(--stack-close) var(--stack-ease),\n    opacity var(--stack-close) var(--stack-ease),\n    filter var(--stack-close) var(--stack-ease);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-stack-banner { transition: none !important; transform: none !important; filter: none !important; }\n}",
    "video": null,
    "duration": 0.35,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 61
  },
  {
    "id": "td-image-generation-placeholder",
    "origin": "transitions",
    "cat": "loading",
    "en": "Image generation placeholder",
    "zh": "图像生成占位（Pro）",
    "goalEn": "Dot noise wakes, then resolves into the image",
    "goalZh": "点状噪声唤醒，然后解析成图",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Dot noise wakes, then resolves into the image",
    "specZh": "点状噪声唤醒，然后解析成图",
    "source": "Transitions.dev › Essential › Image generation placeholder",
    "url": "https://transitions.dev/detail.html?t=image-generation-placeholder",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=image-generation-placeholder */\n",
    "video": null,
    "duration": null,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 62
  },
  {
    "id": "td-to-do-reorder",
    "origin": "transitions",
    "cat": "list",
    "en": "To-do reorder",
    "zh": "待办排序",
    "goalEn": "Drag a row and the list opens a slot",
    "goalZh": "拖动一行，列表让出位置",
    "params": [
      {
        "k": "reorder-shift",
        "v": "220ms"
      },
      {
        "k": "reorder-lift-dur",
        "v": "180ms"
      },
      {
        "k": "reorder-drop",
        "v": "260ms"
      },
      {
        "k": "reorder-lift",
        "v": "1.02"
      },
      {
        "k": "reorder-tilt",
        "v": "0.6deg"
      },
      {
        "k": "reorder-gap",
        "v": "6px"
      },
      {
        "k": "reorder-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "reorder-drop-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Drag a row and the list opens a slot",
    "specZh": "拖动一行，列表让出位置",
    "source": "Transitions.dev › Essential › To-do reorder",
    "url": "https://transitions.dev/detail.html?t=to-do-reorder",
    "code": "/* Transitions.dev — To-do reorder */\n\n/*\n  Usage:\n    <ul class=\"t-reorder\">\n      <li class=\"t-reorder-item\">…</li>\n      <li class=\"t-reorder-item\">…</li>\n    </ul>\n\n  Driven by pointer events (script below). While a row is held it\n  carries `.is-dragging` and a --dy of the pointer's travel; the rows\n  it passes take a transform of exactly one slot. On release the row\n  gets `.is-settling` and a --rest of the distance to its new slot.\n\n  The DOM order only changes when the settle ends, and the inline\n  transforms are cleared in the same frame, so the reorder itself is\n  never visible.\n\n  Rows must be positioned (`position: relative`), or the z-index on\n  the dragged row is ignored and a row dragged downwards passes\n  behind its later siblings.\n*/\n\n:root {\n  --reorder-shift: 220ms;\n  --reorder-lift-dur: 180ms;\n  --reorder-drop: 260ms;\n  --reorder-lift: 1.02;\n  --reorder-tilt: 0.6deg;\n  --reorder-gap: 6px;\n  --reorder-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --reorder-drop-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-reorder {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: var(--reorder-gap);\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n/* Positioned, or the z-index below is ignored and a row dragged\n   downwards passes behind its later siblings. */\n.t-reorder-item {\n  position: relative;\n  z-index: 0;\n  cursor: grab;\n  touch-action: none;\n  user-select: none;\n  -webkit-user-select: none;\n  transform: translateY(0) scale(1) rotate(0deg);\n  transition:\n    transform var(--reorder-shift) var(--reorder-ease),\n    box-shadow var(--reorder-lift-dur) var(--reorder-ease);\n  will-change: transform;\n}\n/* The row under the pointer is off the flow's clock entirely, so it\n   tracks the finger 1:1 instead of easing behind it. */\n.t-reorder-item.is-dragging {\n  z-index: 2;\n  cursor: grabbing;\n  transform:\n    translateY(var(--dy, 0px))\n    scale(var(--reorder-lift))\n    rotate(var(--reorder-tilt));\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  transition: box-shadow var(--reorder-lift-dur) var(--reorder-ease);\n}\n.t-reorder-item.is-settling {\n  z-index: 2;\n  animation: t-reorder-land var(--reorder-drop) var(--reorder-drop-ease) forwards;\n}\n@keyframes t-reorder-land {\n  from {\n    transform:\n      translateY(var(--dy, 0px))\n      scale(var(--reorder-lift))\n      rotate(var(--reorder-tilt));\n  }\n  to { transform: translateY(var(--rest, 0px)) scale(1) rotate(0deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-reorder-item { transition: none !important; animation: none !important; }\n}",
    "video": null,
    "duration": 0.26,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 63
  },
  {
    "id": "td-magnetic-slider",
    "origin": "transitions",
    "cat": "switch",
    "en": "Magnetic slider",
    "zh": "磁吸滑块",
    "goalEn": "Release and the thumb flies to the nearest stop",
    "goalZh": "松手后滑块飞向最近的刻度",
    "params": [
      {
        "k": "mslider-snap",
        "v": "380ms"
      },
      {
        "k": "mslider-grab",
        "v": "180ms"
      },
      {
        "k": "mslider-grab-scale",
        "v": "1.06"
      },
      {
        "k": "mslider-h",
        "v": "32px"
      },
      {
        "k": "mslider-thumb",
        "v": "32px"
      },
      {
        "k": "mslider-inset",
        "v": "0px"
      },
      {
        "k": "mslider-track",
        "v": "#e8e8ea"
      },
      {
        "k": "mslider-fill",
        "v": "#17181c"
      },
      {
        "k": "mslider-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "mslider-snap-ease",
        "v": "cubic-bezier(0.34, 1.45, 0.64, 1)"
      }
    ],
    "specEn": "Release and the thumb flies to the nearest stop",
    "specZh": "松手后滑块飞向最近的刻度",
    "source": "Transitions.dev › Essential › Magnetic slider",
    "url": "https://transitions.dev/detail.html?t=magnetic-slider",
    "code": "/* Transitions.dev — Magnetic slider */\n\n/*\n  Usage:\n    <div class=\"t-mslider\" role=\"slider\" tabindex=\"0\"\n         aria-valuemin=\"1\" aria-valuemax=\"5\" aria-valuenow=\"3\">\n      <div class=\"t-mslider-track\">\n        <span class=\"t-mslider-dots\"></span>\n        <span class=\"t-mslider-fill\"></span>\n        <span class=\"t-mslider-dots t-mslider-dots--on\"></span>\n      </div>\n      <span class=\"t-mslider-thumb\"></span>\n    </div>\n\n  Two layers move together: the thumb on a translate (--x) and the\n  fill on a clip-path inset (--cut), both written from the same\n  position, so they cannot drift apart.\n\n  While held the slider carries `.is-grabbed`, which drops every\n  transition so the thumb tracks the pointer exactly. On release it\n  carries `.is-snapping` and one spring takes thumb and fill to the\n  nearest stop, overshooting slightly: that overshoot is what makes\n  the stops feel magnetic rather than merely marked.\n\n  `.is-min` collapses the fill at the first stop, otherwise its\n  rounded cap shows to the left of the thumb on an empty track.\n*/\n\n:root {\n  --mslider-snap: 380ms;\n  --mslider-grab: 180ms;\n  --mslider-grab-scale: 1.06;\n  --mslider-h: 32px;\n  --mslider-thumb: 32px;\n  --mslider-inset: 0px;\n  --mslider-track: #e8e8ea;\n  --mslider-fill: #17181c;\n  --mslider-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --mslider-snap-ease: cubic-bezier(0.34, 1.45, 0.64, 1);\n}\n\n.t-mslider {\n  position: relative;\n  height: var(--mslider-h);\n  touch-action: none;\n  cursor: grab;\n}\n.t-mslider:active { cursor: grabbing; }\n.t-mslider-track {\n  position: absolute;\n  inset: 0;\n  border-radius: 999px;\n  background: var(--mslider-track);\n  overflow: hidden;\n}\n/* The fill is a full-width layer the clip path eats into, so the\n   rounded cap survives: animating width would squash it. Only the\n   outer end is rounded, because the cut end sits under the thumb and\n   a radius there shows as a notch when the thumb moves off it. */\n.t-mslider-fill,\n.t-mslider-dots--on {\n  position: absolute;\n  inset: 0;\n  clip-path: inset(0 var(--cut, 50%) 0 0 round 999px 0 0 999px);\n}\n.t-mslider-fill { background: var(--mslider-fill); }\n.t-mslider-thumb {\n  position: absolute;\n  top: 50%;\n  left: var(--mslider-inset);\n  width: var(--mslider-thumb);\n  height: var(--mslider-thumb);\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12), 0 3px 8px rgba(0, 0, 0, 0.13);\n  transform: translate(var(--x, 0px), -50%) scale(1);\n  transition: transform var(--mslider-grab) var(--mslider-ease);\n}\n/* Held: no transition anywhere, or the thumb lags the finger. */\n.t-mslider.is-grabbed .t-mslider-thumb {\n  transform: translate(var(--x, 0px), -50%) scale(var(--mslider-grab-scale));\n  transition: none;\n}\n.t-mslider.is-grabbed .t-mslider-fill,\n.t-mslider.is-grabbed .t-mslider-dots--on { transition: none; }\n/* Released: thumb and fill run the same spring to the stop. */\n.t-mslider.is-snapping .t-mslider-thumb {\n  transition: transform var(--mslider-snap) var(--mslider-snap-ease);\n}\n.t-mslider.is-snapping .t-mslider-fill,\n.t-mslider.is-snapping .t-mslider-dots--on {\n  transition: clip-path var(--mslider-snap) var(--mslider-snap-ease);\n}\n.t-mslider.is-min .t-mslider-fill,\n.t-mslider.is-min .t-mslider-dots--on {\n  clip-path: inset(0 100% 0 0 round 999px 0 0 999px);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-mslider-thumb,\n  .t-mslider-fill,\n  .t-mslider-dots--on { transition: none !important; }\n}",
    "video": null,
    "duration": 0.38,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 64
  },
  {
    "id": "td-floating-label",
    "origin": "transitions",
    "cat": "text",
    "en": "Floating label",
    "zh": "浮动标签",
    "goalEn": "Label lifts, border firms, helper swaps",
    "goalZh": "标签上浮、描边变实、辅助文案切换",
    "params": [
      {
        "k": "float-dur",
        "v": "200ms"
      },
      {
        "k": "float-lift",
        "v": "-8px"
      },
      {
        "k": "float-scale",
        "v": "0.8"
      },
      {
        "k": "float-help-dur",
        "v": "150ms"
      },
      {
        "k": "float-help-distance",
        "v": "4px"
      },
      {
        "k": "float-help-blur",
        "v": "2px"
      },
      {
        "k": "float-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Label lifts, border firms, helper swaps",
    "specZh": "标签上浮、描边变实、辅助文案切换",
    "source": "Transitions.dev › Essential › Floating label",
    "url": "https://transitions.dev/detail.html?t=floating-label",
    "code": "/* Transitions.dev — Floating label */\n\n/*\n  Usage:\n    <div class=\"t-float-field\">\n      <input class=\"t-float-input\" id=\"email\" type=\"email\" placeholder=\" \" />\n      <label class=\"t-float-label\" for=\"email\">Email</label>\n      <div class=\"t-float-help\">\n        <span class=\"t-float-hint\">We never share it</span>\n        <span class=\"t-float-ok\">Looks good</span>\n      </div>\n    </div>\n\n  The label rests inside the field and lifts and shrinks on focus or\n  once there is a value. Keep placeholder=\" \" (a single space) and the\n  label right after the input: :placeholder-shown is how the CSS tells\n  an empty field from a filled one. Give the input enough top padding\n  for the lifted label (the demo uses 20px on a 48px field).\n\n  Change the input border on :focus with no transition, so it firms up\n  at once while the label is still moving.\n\n  Toggle data-valid on .t-float-field when the value is valid: the hint\n  leaves up and the confirmation rises in, both through a small blur.\n*/\n\n:root {\n  --float-dur: 200ms;\n  --float-lift: -8px;\n  --float-scale: 0.8;\n  --float-help-dur: 150ms;\n  --float-help-distance: 4px;\n  --float-help-blur: 2px;\n  --float-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-float-field { position: relative; }\n.t-float-label {\n  position: absolute;\n  left: 16px;\n  top: 16px;\n  pointer-events: none;\n  transform-origin: left top;\n  transition:\n    translate var(--float-dur) var(--float-ease),\n    scale var(--float-dur) var(--float-ease),\n    color var(--float-dur) var(--float-ease);\n}\n.t-float-field:focus-within .t-float-label,\n.t-float-input:not(:placeholder-shown) + .t-float-label {\n  /* your lifted label colour here */\n  translate: 0 var(--float-lift);\n  scale: var(--float-scale);\n}\n\n.t-float-help { position: relative; height: 16px; }\n.t-float-help > span {\n  position: absolute;\n  left: 0;\n  top: 0;\n  white-space: nowrap;\n  transition:\n    opacity var(--float-help-dur) ease-in-out,\n    translate var(--float-help-dur) ease-in-out,\n    filter var(--float-help-dur) ease-in-out;\n}\n.t-float-ok {\n  opacity: 0;\n  translate: 0 var(--float-help-distance);\n  filter: blur(var(--float-help-blur));\n}\n.t-float-field[data-valid] .t-float-hint {\n  opacity: 0;\n  translate: 0 calc(var(--float-help-distance) * -1);\n  filter: blur(var(--float-help-blur));\n}\n.t-float-field[data-valid] .t-float-ok {\n  opacity: 1;\n  translate: 0 0;\n  filter: blur(0);\n}\n\n/* Reduced motion: the label still moves out of the way, but at once;\n   the helper lines only cross-fade in place. */\n@media (prefers-reduced-motion: reduce) {\n  .t-float-label { transition-property: color; }\n  .t-float-help > span { translate: 0 0 !important; filter: none !important; }\n}",
    "video": null,
    "duration": 0.2,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 65
  },
  {
    "id": "td-chip-add-and-remove",
    "origin": "transitions",
    "cat": "switch",
    "en": "Chip add and remove",
    "zh": "标签添加与移除",
    "goalEn": "Blurs in and out, the gap follows",
    "goalZh": "模糊进出，间隙跟随",
    "params": [
      {
        "k": "chips-enter",
        "v": "200ms"
      },
      {
        "k": "chips-enter-delay",
        "v": "40ms"
      },
      {
        "k": "chips-exit",
        "v": "100ms"
      },
      {
        "k": "chips-collapse",
        "v": "180ms"
      },
      {
        "k": "chips-scale",
        "v": "0.9"
      },
      {
        "k": "chips-blur",
        "v": "3px"
      },
      {
        "k": "chips-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Blurs in and out, the gap follows",
    "specZh": "模糊进出，间隙跟随",
    "source": "Transitions.dev › Essential › Chip add and remove",
    "url": "https://transitions.dev/detail.html?t=chip-add-and-remove",
    "code": "/* Transitions.dev — Chip add and remove */\n\n/*\n  Usage:\n    <div class=\"t-chips\">\n      <div class=\"t-chip-wrap\" data-state=\"open\">\n        <div class=\"t-chip-clip\">\n          <span class=\"t-chip\">Design\n            <button class=\"t-chip-x\" aria-label=\"Remove Design\">&times;</button>\n          </span>\n        </div>\n      </div>\n      <button class=\"t-chip-add\">Add</button>\n    </div>\n\n  Each chip sits in .t-chip-wrap, whose width JS sets in px from a\n  measure of .t-chip-clip (max-content). The gap then opens and\n  closes on a plain width transition, with no wrapping mid-way.\n\n  Add: insert the wrapper with data-state=\"closed\" and width 0px,\n  measure the clip, force a reflow, then set data-state=\"open\" and\n  the measured width. The chip fades, scales and unblurs in after\n  a short delay, so the gap leads.\n\n  Remove: pin the current width in px, reflow, then set\n  data-state=\"closed\" and width 0px. The chip fades out first and\n  the gap folds after it. Drop the wrapper once\n  --chips-exit + --chips-collapse has passed.\n*/\n\n:root {\n  --chips-enter: 200ms;\n  --chips-enter-delay: 40ms;\n  --chips-exit: 100ms;\n  --chips-collapse: 180ms;\n  --chips-scale: 0.9;\n  --chips-blur: 3px;\n  --chips-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* One line that never wraps, so only the gap moves. */\n.t-chips {\n  display: flex;\n  align-items: center;\n  flex-wrap: nowrap;\n}\n/* JS sets the width in px; the transition does the rest. */\n.t-chip-wrap {\n  flex: none;\n  overflow: hidden;\n  transition: width var(--chips-enter) var(--chips-ease);\n}\n/* Closing: the chip fades first, then the gap folds after it. */\n.t-chip-wrap[data-state=\"closed\"] {\n  transition: width var(--chips-collapse) var(--chips-ease) var(--chips-exit);\n}\n/* The right padding is the gap between chips. */\n.t-chip-clip {\n  width: max-content;\n  padding: 2px 5px 2px 1px;\n}\n.t-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 28px;\n  padding: 0 4px 0 10px;\n  border-radius: 14px;\n  background: #fff;\n  box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.06), 0 2px 3px 0 rgba(0, 0, 0, 0.04);\n  white-space: nowrap;\n  transition:\n    opacity var(--chips-enter) var(--chips-ease) var(--chips-enter-delay),\n    scale var(--chips-enter) var(--chips-ease) var(--chips-enter-delay),\n    filter var(--chips-enter) var(--chips-ease) var(--chips-enter-delay);\n}\n.t-chip-wrap[data-state=\"closed\"] .t-chip {\n  opacity: 0;\n  scale: var(--chips-scale);\n  filter: blur(var(--chips-blur));\n  transition:\n    opacity var(--chips-exit) ease-out,\n    scale var(--chips-exit) ease-out,\n    filter var(--chips-exit) ease-out;\n}\n.t-chip-x {\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  padding: 0;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  cursor: pointer;\n  transition: background-color 120ms ease;\n}\n.t-chip-x:hover { background: rgba(0, 0, 0, 0.04); }\n.t-chip-add { flex: none; }\n\n@media (prefers-reduced-motion: reduce) {\n  .t-chip-wrap,\n  .t-chip { transition: none !important; }\n}",
    "video": null,
    "duration": 0.2,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 66
  },
  {
    "id": "td-list-row-enter-and-exit",
    "origin": "transitions",
    "cat": "list",
    "en": "List row enter and exit",
    "zh": "列表行进入与退出",
    "goalEn": "New rows open from the top, removed rows fold",
    "goalZh": "新行从顶部展开，删除行折叠",
    "params": [
      {
        "k": "rows-enter",
        "v": "250ms"
      },
      {
        "k": "rows-exit",
        "v": "150ms"
      },
      {
        "k": "rows-collapse",
        "v": "200ms"
      },
      {
        "k": "rows-distance",
        "v": "4px"
      },
      {
        "k": "rows-flash-dur",
        "v": "1200ms"
      },
      {
        "k": "rows-flash",
        "v": "rgba(23, 24, 28, 0.06)"
      },
      {
        "k": "rows-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "New rows open from the top, removed rows fold",
    "specZh": "新行从顶部展开，删除行折叠",
    "source": "Transitions.dev › Essential › List row enter and exit",
    "url": "https://transitions.dev/detail.html?t=list-row-enter-and-exit",
    "code": "/* Transitions.dev — List row enter and exit */\n\n/*\n  Usage:\n    <div class=\"t-rows\">\n      <div class=\"t-row\" data-state=\"open\">\n        <div class=\"t-row-clip\">\n          <div class=\"t-row-inner\">Ada Park <span>$1,240</span></div>\n        </div>\n      </div>\n    </div>\n\n  Rows open and fold on grid-template-rows (0fr to 1fr), so nothing\n  is measured. .t-row-clip must keep min-height: 0 and overflow:\n  hidden, and padding belongs on .t-row-inner, never on .t-row.\n\n  Add: insert the row with data-state=\"closed\" (plus data-new for\n  the flash), then set data-state=\"open\" two frames later so the\n  closed frame paints first. Remove data-new after --rows-flash-dur.\n\n  Remove: set data-state=\"closed\". The content fades and lifts by\n  --rows-distance first, then the slot folds. Drop the row once\n  --rows-exit + --rows-collapse has passed.\n*/\n\n:root {\n  --rows-enter: 250ms;\n  --rows-exit: 150ms;\n  --rows-collapse: 200ms;\n  --rows-distance: 4px;\n  --rows-flash-dur: 1200ms;\n  --rows-flash: rgba(23, 24, 28, 0.06);\n  --rows-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-row {\n  display: grid;\n  grid-template-rows: 1fr;\n  transition: grid-template-rows var(--rows-enter) var(--rows-ease);\n}\n/* Closing: the content fades first, then the slot folds after it. */\n.t-row[data-state=\"closed\"] {\n  grid-template-rows: 0fr;\n  transition: grid-template-rows var(--rows-collapse) var(--rows-ease) var(--rows-exit);\n}\n/* The 0fr track can only collapse a child that clips itself. */\n.t-row-clip {\n  min-height: 0;\n  overflow: hidden;\n}\n.t-row-inner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 34px;\n  padding: 0 6px 0 8px;\n  border-radius: 8px;\n  transition:\n    opacity var(--rows-enter) var(--rows-ease),\n    translate var(--rows-enter) var(--rows-ease);\n}\n.t-row[data-state=\"closed\"] .t-row-inner {\n  opacity: 0;\n  translate: 0 calc(var(--rows-distance) * -1);\n  transition:\n    opacity var(--rows-exit) ease-out,\n    translate var(--rows-exit) ease-out;\n}\n/* A new row flashes once so the eye finds it. */\n.t-row[data-new] .t-row-inner {\n  animation: t-row-flash var(--rows-flash-dur) ease-out;\n}\n@keyframes t-row-flash {\n  from { background-color: var(--rows-flash); }\n  to   { background-color: transparent; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-row,\n  .t-row-inner { transition: none !important; }\n  .t-row[data-state=\"closed\"] .t-row-inner { translate: none; }\n}",
    "video": null,
    "duration": 1.2,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 67
  },
  {
    "id": "td-file-dropzone",
    "origin": "transitions",
    "cat": "feedback",
    "en": "File dropzone",
    "zh": "文件拖放上传",
    "goalEn": "Drag over, upload, then a quiet check",
    "goalZh": "拖入、上传，然后安静地打勾",
    "params": [
      {
        "k": "dropzone-dur",
        "v": "150ms"
      },
      {
        "k": "dropzone-scale",
        "v": "1.01"
      },
      {
        "k": "dropzone-lift",
        "v": "3px"
      },
      {
        "k": "dropzone-upload",
        "v": "1200ms"
      },
      {
        "k": "dropzone-swap",
        "v": "200ms"
      },
      {
        "k": "dropzone-row-in",
        "v": "250ms"
      },
      {
        "k": "dropzone-row-out",
        "v": "150ms"
      },
      {
        "k": "dropzone-row-distance",
        "v": "4px"
      },
      {
        "k": "dropzone-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Drag over, upload, then a quiet check",
    "specZh": "拖入、上传，然后安静地打勾",
    "source": "Transitions.dev › Essential › File dropzone",
    "url": "https://transitions.dev/detail.html?t=file-dropzone",
    "code": "/* Transitions.dev — File dropzone */\n\n/*\n  Usage:\n    <div class=\"t-dropzone\" role=\"button\" tabindex=\"0\">\n      <span class=\"t-dropzone-icon\"><svg><!-- upload --></svg></span>\n      <span>Drop files to upload</span>\n    </div>\n    <div class=\"t-dropzone-files\">\n      <div class=\"t-dropzone-file\" data-state=\"open\">\n        <div class=\"t-dropzone-row\">\n          <svg><!-- file --></svg>\n          <div class=\"t-dropzone-meta\">\n            <div class=\"t-dropzone-name\">brand-guide.pdf</div>\n            <div class=\"t-dropzone-bar\"><i></i></div>\n          </div>\n          <div class=\"t-dropzone-status\">\n            <span class=\"t-dropzone-pct\">0%</span>\n            <span class=\"t-dropzone-check\"><svg><!-- check --></svg></span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n  Set `data-drag-over` on the zone while a file is over it (dragenter\n  on, dragleave off): the border darkens, the zone grows a hair and the\n  icon lifts.\n\n  Each upload appends a `.t-dropzone-file` with data-state=\"closed\" and\n  flips it to \"open\" two frames later, so it fades and nudges down into\n  the slot. The previous file goes to \"closed\" at the same time and is\n  removed once it has faded. The slot has a fixed height and files stack\n  in it, so the zone and the row never shift.\n\n  JS writes the bar's `scale` every frame for --dropzone-upload. When it\n  reaches 100% set `data-done` on the file: the bar folds away so the\n  name settles to the centre, and the percentage cross-blurs into the\n  check.\n*/\n\n:root {\n  --dropzone-dur: 150ms;\n  --dropzone-scale: 1.01;\n  --dropzone-lift: 3px;\n  --dropzone-upload: 1200ms;\n  --dropzone-swap: 200ms;\n  --dropzone-row-in: 250ms;\n  --dropzone-row-out: 150ms;\n  --dropzone-row-distance: 4px;\n  --dropzone-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-dropzone {\n  height: 132px;\n  border-radius: 16px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  border: 1.5px dashed rgba(0, 0, 0, 0.14);\n  cursor: pointer;\n  transition:\n    border-color var(--dropzone-dur) ease,\n    background-color var(--dropzone-dur) ease,\n    scale var(--dropzone-dur) var(--dropzone-ease);\n}\n/* A file is over the zone: border darkens, zone grows a hair. */\n.t-dropzone[data-drag-over] {\n  border-color: #17181c;\n  background: rgba(0, 0, 0, 0.04);\n  scale: var(--dropzone-scale);\n}\n.t-dropzone-icon {\n  display: grid;\n  place-items: center;\n  transition: translate var(--dropzone-dur) var(--dropzone-ease);\n}\n.t-dropzone[data-drag-over] .t-dropzone-icon {\n  translate: 0 calc(var(--dropzone-lift) * -1);\n}\n\n/* A fixed slot the file rows stack in, so nothing around them moves.\n   The negative margin cancels the file padding kept for the shadow. */\n.t-dropzone-files {\n  position: relative;\n  height: 50px;\n  margin: -3px;\n}\n.t-dropzone-file {\n  position: absolute;\n  inset: 0;\n  padding: 3px;\n  overflow: hidden;\n}\n.t-dropzone-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 44px;\n  padding: 0 14px;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 2px 3px rgba(0, 0, 0, 0.04);\n  transition:\n    opacity var(--dropzone-row-in) var(--dropzone-ease),\n    translate var(--dropzone-row-in) var(--dropzone-ease);\n}\n/* New rows start here and open a frame later; old rows leave from here. */\n.t-dropzone-file[data-state=\"closed\"] .t-dropzone-row {\n  opacity: 0;\n  translate: 0 calc(var(--dropzone-row-distance) * -1);\n  transition:\n    opacity var(--dropzone-row-out) ease-out,\n    translate var(--dropzone-row-out) ease-out;\n}\n.t-dropzone-meta {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.t-dropzone-bar {\n  height: 3px;\n  border-radius: 3px;\n  background: #e8e8ea;\n  overflow: hidden;\n  transition:\n    opacity var(--dropzone-swap) ease,\n    height var(--dropzone-swap) var(--dropzone-ease),\n    margin-top var(--dropzone-swap) var(--dropzone-ease);\n}\n.t-dropzone-bar i {\n  display: block;\n  height: 100%;\n  background: #17181c;\n  transform-origin: left;\n  scale: 0 1;\n}\n/* Done: the bar folds away so the name settles to the centre. */\n.t-dropzone-file[data-done] .t-dropzone-bar {\n  opacity: 0;\n  height: 0;\n  margin-top: -5px;\n}\n.t-dropzone-status {\n  position: relative;\n  width: 18px;\n  height: 18px;\n  flex: none;\n}\n.t-dropzone-status > * {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  transition:\n    opacity var(--dropzone-swap) ease-in-out,\n    scale var(--dropzone-swap) ease-in-out,\n    filter var(--dropzone-swap) ease-in-out;\n}\n.t-dropzone-pct {\n  font-size: 9.5px;\n  font-variant-numeric: tabular-nums;\n}\n.t-dropzone-status .t-dropzone-check { opacity: 0; scale: 0.5; filter: blur(2px); }\n.t-dropzone-file[data-done] .t-dropzone-check { opacity: 1; scale: 1; filter: blur(0); }\n.t-dropzone-file[data-done] .t-dropzone-pct { opacity: 0; scale: 0.5; filter: blur(2px); }\n\n/* Reduced motion: keep the fades and colour changes, drop the movement. */\n@media (prefers-reduced-motion: reduce) {\n  .t-dropzone,\n  .t-dropzone-icon,\n  .t-dropzone-row,\n  .t-dropzone-bar,\n  .t-dropzone-status > * {\n    transition-property: opacity, border-color, background-color !important;\n  }\n  .t-dropzone[data-drag-over] { scale: 1; }\n  .t-dropzone[data-drag-over] .t-dropzone-icon,\n  .t-dropzone-file[data-state=\"closed\"] .t-dropzone-row { translate: none; }\n}",
    "video": null,
    "duration": 1.2,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 68
  },
  {
    "id": "td-rating-stars",
    "origin": "transitions",
    "cat": "feedback",
    "en": "Rating stars",
    "zh": "评分星星",
    "goalEn": "Stars pop in order, empty at once going down",
    "goalZh": "星星依次弹出，向下时一起清空",
    "params": [
      {
        "k": "rating-hover-dur",
        "v": "80ms"
      },
      {
        "k": "rating-stagger",
        "v": "40ms"
      },
      {
        "k": "rating-pop-dur",
        "v": "350ms"
      },
      {
        "k": "rating-pop",
        "v": "1.25"
      },
      {
        "k": "rating-ease",
        "v": "cubic-bezier(0.34, 1.36, 0.64, 1)"
      },
      {
        "k": "rating-burst-dur",
        "v": "1000ms"
      },
      {
        "k": "rating-burst-dist",
        "v": "13px"
      },
      {
        "k": "rating-burst-size",
        "v": "2.5px"
      },
      {
        "k": "rating-on",
        "v": "#f6b23c"
      },
      {
        "k": "rating-off",
        "v": "#e3e3e6"
      },
      {
        "k": "rating-preview",
        "v": "#fad48e"
      }
    ],
    "specEn": "Stars pop in order, empty at once going down",
    "specZh": "星星依次弹出，向下时一起清空",
    "source": "Transitions.dev › Essential › Rating stars",
    "url": "https://transitions.dev/detail.html?t=rating-stars",
    "code": "/* Transitions.dev — Rating stars */\n\n/*\n  Usage:\n    <div class=\"t-rating\" role=\"group\" aria-label=\"Rating\">\n      <button class=\"t-rating-star\" data-state=\"off\" aria-label=\"1 star\">\n        <svg viewBox=\"0 0 24 24\" stroke-width=\"1.5\"><path d=\"M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z\"/></svg>\n      </button>\n      <!-- four more stars -->\n    </div>\n\n  Each star carries data-state=\"on\" or \"off\". On a click, the stars that\n  switch on get `.is-pop` (remove, force a reflow, add, so it replays)\n  and `--n`, their distance from the old value, which staggers the pops\n  upwards by --rating-stagger. Stars that switch off drop to \"off\" at\n  once: there is no stagger on the way down.\n\n  The last star to switch on also gets a `<span class=\"t-rating-burst\">`\n  holding six `<i>` dots, each with an angle `--a` (30deg, 90deg, ...)\n  and a reach `--d` (1 or 0.75). They start at the peak of the pop and\n  fade as they drift out; remove the span when they are done.\n\n  While hovering, `data-preview` on the empty stars up to the pointer\n  tints them with --rating-preview.\n*/\n\n:root {\n  --rating-hover-dur: 80ms;\n  --rating-stagger: 40ms;\n  --rating-pop-dur: 350ms;\n  --rating-pop: 1.25;\n  --rating-ease: cubic-bezier(0.34, 1.36, 0.64, 1);\n  --rating-burst-dur: 1000ms;\n  --rating-burst-dist: 13px;\n  --rating-burst-size: 2.5px;\n  --rating-on: #f6b23c;\n  --rating-off: #e3e3e6;\n  --rating-preview: #fad48e;\n}\n\n.t-rating { display: flex; gap: 2px; }\n.t-rating-star {\n  appearance: none;\n  position: relative;\n  border: 0;\n  padding: 1px;\n  background: none;\n  color: var(--rating-off);\n  cursor: pointer;\n}\n.t-rating-star svg { width: 20px; height: 20px; display: block; }\n.t-rating-star svg path {\n  fill: currentColor;\n  stroke: currentColor;\n  stroke-linejoin: round;\n  transition:\n    fill var(--rating-hover-dur) ease,\n    stroke var(--rating-hover-dur) ease;\n}\n.t-rating-star[data-preview] { color: var(--rating-preview); }\n.t-rating-star[data-state=\"on\"] { color: var(--rating-on); }\n/* Newly filled stars pop one after another from the old value up. */\n.t-rating-star.is-pop svg {\n  animation: t-rating-pop var(--rating-pop-dur) var(--rating-ease) both;\n  animation-delay: calc(var(--n, 0) * var(--rating-stagger));\n}\n@keyframes t-rating-pop {\n  0% { scale: 1; }\n  40% { scale: var(--rating-pop); }\n  100% { scale: 1; }\n}\n/* Six dots leave the last star at the peak of its pop. */\n.t-rating-burst {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 0;\n  height: 0;\n  pointer-events: none;\n}\n.t-rating-burst i {\n  position: absolute;\n  left: calc(var(--rating-burst-size) / -2);\n  top: calc(var(--rating-burst-size) / -2);\n  width: var(--rating-burst-size);\n  height: var(--rating-burst-size);\n  border-radius: 50%;\n  background: var(--rating-on);\n  opacity: 0;\n  animation: t-rating-burst var(--rating-burst-dur) cubic-bezier(0.22, 1, 0.36, 1) both;\n  animation-delay: calc(var(--n, 0) * var(--rating-stagger) + var(--rating-pop-dur) * 0.4);\n}\n@keyframes t-rating-burst {\n  0% { opacity: 0; transform: rotate(var(--a)) translateY(-9px) scale(1); }\n  20% { opacity: 0.8; }\n  100% {\n    opacity: 0;\n    transform: rotate(var(--a)) translateY(calc(-9px - var(--rating-burst-dist) * var(--d))) scale(0.4);\n  }\n}\n\n/* Reduced motion: stars still change colour, nothing pops or flies. */\n@media (prefers-reduced-motion: reduce) {\n  .t-rating-star.is-pop svg { animation: none; }\n  .t-rating-burst { display: none; }\n}",
    "video": null,
    "duration": 1,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 69
  },
  {
    "id": "td-copy-to-clipboard",
    "origin": "transitions",
    "cat": "feedback",
    "en": "Copy to clipboard",
    "zh": "复制到剪贴板",
    "goalEn": "Icon swaps to a check, then back",
    "goalZh": "图标切换为对勾，再切回",
    "params": [
      {
        "k": "copy-dur",
        "v": "300ms"
      },
      {
        "k": "copy-scale",
        "v": "0.25"
      },
      {
        "k": "copy-blur",
        "v": "4px"
      },
      {
        "k": "copy-text",
        "v": "180ms"
      },
      {
        "k": "copy-tip",
        "v": "240ms"
      },
      {
        "k": "copy-revert",
        "v": "1500ms"
      },
      {
        "k": "copy-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Icon swaps to a check, then back",
    "specZh": "图标切换为对勾，再切回",
    "source": "Transitions.dev › Essential › Copy to clipboard",
    "url": "https://transitions.dev/detail.html?t=copy-to-clipboard",
    "code": "/* Transitions.dev — Copy to clipboard */\n\n/*\n  Usage:\n    <div class=\"t-copy\" data-state=\"idle\">\n      <code>npx transitions-dev list</code>\n      <button class=\"t-copy-btn\" aria-label=\"Copy command\">\n        <svg class=\"t-copy-icon\"><!-- copy --></svg>\n        <svg class=\"t-copy-check\"><!-- check --></svg>\n      </button>\n      <div class=\"t-copy-tip\" data-state=\"closed\" role=\"status\"><span>Copy</span></div>\n    </div>\n\n  Hover the button and the tooltip opens after a short delay. A click\n  sets data-state=\"copied\" on `.t-copy`: the copy icon blurs and shrinks\n  out while the check blurs and grows in on the same spot. After\n  --copy-revert it goes back to \"idle\" and the icons swap back.\n\n  The tooltip stays open while copied. Its label swaps through a small\n  blur (add `.is-swap` to the span, change the text after --copy-text,\n  remove it) while its width eases to fit: JS measures the new label\n  and writes it to `--tip-w` (text width plus 24px of padding).\n*/\n\n:root {\n  --copy-dur: 300ms;\n  --copy-scale: 0.25;\n  --copy-blur: 4px;\n  --copy-text: 180ms;\n  --copy-tip: 240ms;\n  --copy-revert: 1500ms;\n  --copy-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-copy { position: relative; display: flex; align-items: center; gap: 4px; }\n.t-copy-btn {\n  position: relative;\n  flex: none;\n  width: 32px;\n  height: 32px;\n  border: 0;\n  border-radius: 9px;\n  background: #f4f4f4;\n  color: #5e6073;\n  cursor: pointer;\n  transition: background-color 140ms ease, color 140ms ease;\n}\n.t-copy-btn:hover { background: #f1f1f1; color: #17181c; }\n/* Both icons sit on the same spot and cross-blur. */\n.t-copy-btn svg {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 15px;\n  height: 15px;\n  transform-origin: center;\n  transition:\n    opacity var(--copy-dur) var(--copy-ease),\n    transform var(--copy-dur) var(--copy-ease),\n    filter var(--copy-dur) var(--copy-ease);\n}\n.t-copy-icon,\n.t-copy[data-state=\"copied\"] .t-copy-check {\n  opacity: 1;\n  transform: translate(-50%, -50%) scale(1);\n  filter: blur(0);\n}\n.t-copy-check,\n.t-copy[data-state=\"copied\"] .t-copy-icon {\n  opacity: 0;\n  transform: translate(-50%, -50%) scale(var(--copy-scale));\n  filter: blur(var(--copy-blur));\n}\n\n/* Tooltip: width eases between labels, the label blurs out and in. */\n.t-copy-tip {\n  position: absolute;\n  right: 4px;\n  bottom: calc(100% + 8px);\n  box-sizing: border-box;\n  width: var(--tip-w, auto);\n  height: 32px;\n  padding: 0 12px;\n  border-radius: 40px;\n  display: inline-flex;\n  align-items: center;\n  overflow: hidden;\n  font-size: 12px;\n  white-space: nowrap;\n  pointer-events: none;\n  background: #fff;\n  color: #17181c;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.06);\n  opacity: 0;\n  visibility: hidden;\n  transition:\n    opacity 150ms var(--copy-ease),\n    visibility 0s linear 150ms,\n    width var(--copy-tip) var(--copy-ease);\n}\n.t-copy-tip[data-state=\"open\"] {\n  opacity: 1;\n  visibility: visible;\n  transition:\n    opacity 150ms var(--copy-ease) 50ms,\n    visibility 0s linear 50ms,\n    width var(--copy-tip) var(--copy-ease);\n}\n/* Opened by the click itself: no delay on the confirmation. */\n.t-copy[data-state=\"copied\"] .t-copy-tip[data-state=\"open\"] {\n  transition:\n    opacity 150ms var(--copy-ease),\n    visibility 0s linear,\n    width var(--copy-tip) var(--copy-ease);\n}\n.t-copy-tip span {\n  display: inline-block;\n  transition:\n    opacity var(--copy-text) var(--copy-ease),\n    filter var(--copy-text) var(--copy-ease);\n}\n.t-copy-tip span.is-swap { opacity: 0; filter: blur(2px); }\n\n/* Reduced motion: icons and labels cross-fade, nothing scales or blurs. */\n@media (prefers-reduced-motion: reduce) {\n  .t-copy-btn svg,\n  .t-copy-tip,\n  .t-copy-tip span { transition-property: opacity, visibility !important; }\n  .t-copy-btn svg { transform: translate(-50%, -50%) !important; filter: none !important; }\n  .t-copy-tip span.is-swap { filter: none; }\n}",
    "video": null,
    "duration": 1.5,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 70
  },
  {
    "id": "td-sidebar-collapse",
    "origin": "transitions",
    "cat": "switch",
    "en": "Sidebar collapse",
    "zh": "侧栏收起（Pro）",
    "goalEn": "Labels fade out first, back in after the width",
    "goalZh": "标签先淡出，宽度收回后回来",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Labels fade out first, back in after the width",
    "specZh": "标签先淡出，宽度收回后回来",
    "source": "Transitions.dev › Essential › Sidebar collapse",
    "url": "https://transitions.dev/detail.html?t=sidebar-collapse",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=sidebar-collapse */\n",
    "video": null,
    "duration": null,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 71
  },
  {
    "id": "td-stepper-progress",
    "origin": "transitions",
    "cat": "data",
    "en": "Stepper progress",
    "zh": "步骤进度（Pro）",
    "goalEn": "Check pops and draws, then the line fills",
    "goalZh": "对勾弹出并描出，然后连线填充",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Check pops and draws, then the line fills",
    "specZh": "对勾弹出并描出，然后连线填充",
    "source": "Transitions.dev › Essential › Stepper progress",
    "url": "https://transitions.dev/detail.html?t=stepper-progress",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=stepper-progress */\n",
    "video": null,
    "duration": null,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 72
  },
  {
    "id": "td-spinner-to-check-morph",
    "origin": "transitions",
    "cat": "loading",
    "en": "Spinner to check morph",
    "zh": "转圈变对勾（Pro）",
    "goalEn": "Spinner pops into a drawn check",
    "goalZh": "转圈弹成画出的对勾",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Spinner pops into a drawn check",
    "specZh": "转圈弹成画出的对勾",
    "source": "Transitions.dev › AI Agents › Spinner to check morph",
    "url": "https://transitions.dev/detail.html?t=spinner-to-check-morph",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=spinner-to-check-morph */\n",
    "video": null,
    "duration": null,
    "block": "AI Agents",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 73
  },
  {
    "id": "td-thinking-states",
    "origin": "transitions",
    "cat": "text",
    "en": "Thinking states",
    "zh": "思考状态",
    "goalEn": "Status line shimmers, then swaps to the next",
    "goalZh": "状态行扫光，然后切换到下一条",
    "params": [
      {
        "k": "think-hold",
        "v": "2000ms"
      },
      {
        "k": "think-swap",
        "v": "150ms"
      },
      {
        "k": "think-gap",
        "v": "50ms"
      },
      {
        "k": "think-distance",
        "v": "8px"
      },
      {
        "k": "think-blur",
        "v": "2px"
      },
      {
        "k": "think-shimmer",
        "v": "2000ms"
      },
      {
        "k": "think-base",
        "v": "#7c7c7c"
      },
      {
        "k": "think-highlight",
        "v": "#0d0d0d"
      },
      {
        "k": "think-ease",
        "v": "ease-in-out"
      }
    ],
    "specEn": "Status line shimmers, then swaps to the next",
    "specZh": "状态行扫光，然后切换到下一条",
    "source": "Transitions.dev › AI Agents › Thinking states",
    "url": "https://transitions.dev/detail.html?t=thinking-states",
    "code": "/* Transitions.dev — Thinking states */\n\n/*\n  Usage:\n    <span class=\"t-think\" role=\"status\">\n      <span class=\"t-think-sizer\" aria-hidden=\"true\">Longest state here</span>\n      <span class=\"t-think-text\" data-text=\"Thinking…\">Thinking…</span>\n    </span>\n\n  The shimmer runs on ::before (content: attr(data-text),\n  background-clip: text) while a state holds. JS swaps the line\n  every --think-hold: exit the outgoing copy (.is-exit) while\n  the incoming copy enters from below (.is-enter-start →\n  reflow → release), held back by --think-gap. Keep textContent\n  and data-text in sync so the shimmer copy always matches the\n  visible line.\n\n  The hidden sizer holds your longest state and is what gives\n  the box its width: lines are absolutely positioned across\n  that width, so every state centres in a box that never\n  resizes mid-swap. Drop the sizer if the line should hug\n  whatever state is showing, and set text-align: left on\n  .t-think if the states should share a left edge instead.\n*/\n\n:root {\n  --think-hold: 2000ms;\n  --think-swap: 150ms;\n  --think-gap: 50ms;\n  --think-distance: 8px;\n  --think-blur: 2px;\n  --think-shimmer: 2000ms;\n  --think-base: #7c7c7c;\n  --think-highlight: #0d0d0d;\n  --think-ease: ease-in-out;\n}\n\n/* Set your type on .t-think: the sizer only reports the right\n   width if it is set in the same font as the line. */\n.t-think { position: relative; display: inline-block; text-align: center; }\n.t-think-sizer { display: block; visibility: hidden; white-space: nowrap; }\n.t-think-text {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  display: block;\n  color: var(--think-base);\n  white-space: nowrap;\n  transform: translateY(0);\n  filter: blur(0);\n  opacity: 1;\n  transition:\n    transform var(--think-swap) var(--think-ease),\n    filter var(--think-swap) var(--think-ease),\n    opacity var(--think-swap) var(--think-ease);\n  will-change: transform, filter, opacity;\n}\n/* Shimmer sweeps the glyphs only (background-clip: text). */\n.t-think-text::before {\n  content: attr(data-text);\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background-image: linear-gradient(90deg,\n    transparent 0%, transparent 40%,\n    var(--think-highlight) 50%,\n    transparent 60%, transparent 100%);\n  background-size: 400% 100%;\n  background-repeat: no-repeat;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  animation: t-think-shimmer var(--think-shimmer) linear infinite;\n}\n@keyframes t-think-shimmer {\n  0%   { background-position: 100% 0; }\n  100% { background-position: 0% 0; }\n}\n/* The outgoing line floats over the box so both halves animate. */\n.t-think-text.is-exit {\n  transform: translateY(calc(var(--think-distance) * -1));\n  filter: blur(var(--think-blur));\n  opacity: 0;\n}\n.t-think-text.is-enter-start {\n  transition: none;\n  transform: translateY(var(--think-distance));\n  filter: blur(var(--think-blur));\n  opacity: 0;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-think-text { transition: none !important; transform: none !important; filter: none !important; }\n  .t-think-text::before { display: none !important; }\n}",
    "video": null,
    "duration": 2,
    "block": "AI Agents",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 74
  },
  {
    "id": "td-reasoning-stream",
    "origin": "transitions",
    "cat": "text",
    "en": "Reasoning stream",
    "zh": "推理流",
    "goalEn": "Agent reasoning scrolls by two lines",
    "goalZh": "Agent 的推理逐两行滚过",
    "params": [
      {
        "k": "reason-hold",
        "v": "840ms"
      },
      {
        "k": "reason-step",
        "v": "500ms"
      },
      {
        "k": "reason-lines",
        "v": "2"
      },
      {
        "k": "reason-fade",
        "v": "28px"
      },
      {
        "k": "reason-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Agent reasoning scrolls by two lines",
    "specZh": "Agent 的推理逐两行滚过",
    "source": "Transitions.dev › AI Agents › Reasoning stream",
    "url": "https://transitions.dev/detail.html?t=reasoning-stream",
    "code": "/* Transitions.dev — Reasoning stream */\n\n/*\n  Usage:\n    <div class=\"t-reason\">\n      <div class=\"t-reason-viewport\">\n        <div class=\"t-reason-scroll\">\n          <div class=\"t-reason-text\">\n            <p>…transcript…</p>\n          </div>\n        </div>\n      </div>\n    </div>\n\n  The card clips a tall transcript; JS steps the scroll up\n  --reason-lines lines every --reason-hold and clones\n  .t-reason-text once so the offset can wrap by one copy's\n  height mid-hold — the loop never shows a jump. The edge fades\n  are a mask on the viewport (not gradients painted over the\n  text), so the card background can be anything.\n*/\n\n:root {\n  --reason-hold: 840ms;\n  --reason-step: 500ms;\n  --reason-lines: 2;\n  --reason-fade: 28px;\n  --reason-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-reason { position: relative; overflow: hidden; }\n.t-reason-viewport {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  /* Edge fades are a mask, not painted gradients, so the card\n     background can be anything. */\n  -webkit-mask-image: linear-gradient(\n    transparent 0,\n    black var(--reason-fade),\n    black calc(100% - var(--reason-fade)),\n    transparent 100%);\n  mask-image: linear-gradient(\n    transparent 0,\n    black var(--reason-fade),\n    black calc(100% - var(--reason-fade)),\n    transparent 100%);\n}\n.t-reason-scroll {\n  position: absolute;\n  left: 0;\n  right: 0;\n  transform: translateY(0);\n  will-change: transform;\n}\n/* JS drives the tween:\n     scroll.style.transition = 'transform var(--reason-step) var(--reason-ease)';\n     scroll.style.transform  = 'translateY(-' + offset + 'px)';\n   and wraps the offset by one copy's height with transition: none. */\n\n@media (prefers-reduced-motion: reduce) {\n  .t-reason-scroll { transition: none !important; transform: none !important; }\n}",
    "video": null,
    "duration": 0.84,
    "block": "AI Agents",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 75
  },
  {
    "id": "td-streaming-text",
    "origin": "transitions",
    "cat": "text",
    "en": "Streaming text",
    "zh": "流式文本",
    "goalEn": "Words resolve through a soft cross-blur",
    "goalZh": "单词通过柔和交叉模糊显现",
    "params": [
      {
        "k": "stream-gap",
        "v": "60ms"
      },
      {
        "k": "stream-fade",
        "v": "350ms"
      },
      {
        "k": "stream-blur",
        "v": "1px"
      },
      {
        "k": "stream-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Words resolve through a soft cross-blur",
    "specZh": "单词通过柔和交叉模糊显现",
    "source": "Transitions.dev › AI Agents › Streaming text",
    "url": "https://transitions.dev/detail.html?t=streaming-text",
    "code": "/* Transitions.dev — Streaming text */\n\n/*\n  Usage:\n    <div class=\"t-stream\">Your streamed paragraph…</div>\n\n  JS wraps each word in a .t-stream-w span; spans rest visible.\n  To replay the stream: wipe every span with transition: none,\n  force one reflow, restore the transition, then add .is-in word\n  by word every --stream-gap — each word resolves through\n  opacity + a small blur over --stream-fade.\n*/\n\n:root {\n  --stream-gap: 60ms;\n  --stream-fade: 350ms;\n  --stream-blur: 1px;\n  --stream-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-stream-w {\n  opacity: 0;\n  filter: blur(var(--stream-blur));\n  transition:\n    opacity var(--stream-fade) var(--stream-ease),\n    filter var(--stream-fade) var(--stream-ease);\n}\n.t-stream-w.is-in {\n  opacity: 1;\n  filter: blur(0);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-stream-w { transition: none !important; filter: none !important; opacity: 1 !important; }\n}",
    "video": null,
    "duration": 0.35,
    "block": "AI Agents",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 76
  },
  {
    "id": "td-matrix-dot-loader",
    "origin": "transitions",
    "cat": "loading",
    "en": "Matrix dot loader",
    "zh": "矩阵点加载",
    "goalEn": "16-dot matrix pulses in four patterns",
    "goalZh": "16 点矩阵四种节奏脉动",
    "params": [
      {
        "k": "matrix-cycle",
        "v": "1200ms"
      },
      {
        "k": "matrix-base",
        "v": "#d9d9d9"
      },
      {
        "k": "matrix-active",
        "v": "#85858f"
      },
      {
        "k": "matrix-ease",
        "v": "ease-in-out"
      }
    ],
    "specEn": "16-dot matrix pulses in four patterns",
    "specZh": "16 点矩阵四种节奏脉动",
    "source": "Transitions.dev › AI Agents › Matrix dot loader",
    "url": "https://transitions.dev/detail.html?t=matrix-dot-loader",
    "code": "/* Transitions.dev — Matrix dot loader */\n\n/*\n  Usage:\n    <div class=\"t-matrix\" data-variant=\"scan\"></div>\n\n  JS builds sixteen <i> dots per loader and hands each a --d\n  delay (ms) into the shared colour-pulse cycle — the variant is\n  just a delay table. scan: col * cycle/10. twinkle: the order\n  [7,2,11,5,14,9,0,12,3,15,6,10,13,1,8,4] * cycle/16. orbit: the\n  ring [1,2,7,11,14,13,8,4] * cycle/8, centre holds steady.\n  pulse: inner [5,6,9,10] first, the rest cycle*0.16 behind.\n  Rounded variants mark the corners [0,3,12,15] .is-gap so they\n  render nothing.\n*/\n\n:root {\n  --matrix-cycle: 1200ms;\n  --matrix-base: #d9d9d9;\n  --matrix-active: #85858f;\n  --matrix-ease: ease-in-out;\n}\n\n.t-matrix {\n  display: grid;\n  grid-template-columns: repeat(4, 2px);\n  grid-auto-rows: 2px;\n  gap: 2px;\n}\n.t-matrix i {\n  display: block;\n  background: var(--matrix-base);\n  animation: t-matrix-pulse var(--matrix-cycle) var(--matrix-ease) infinite;\n  animation-delay: calc(var(--d, 0) * 1ms);\n}\n/* Hole positions (rounded variants) render nothing. */\n.t-matrix i.is-gap { visibility: hidden; animation: none; }\n@keyframes t-matrix-pulse {\n  0%, 45%, 100% { background-color: var(--matrix-base); }\n  15%           { background-color: var(--matrix-active); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-matrix i { animation: none !important; }\n}",
    "video": null,
    "duration": 1.2,
    "block": "AI Agents",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 77
  },
  {
    "id": "td-gooey-plus-menu",
    "origin": "transitions",
    "cat": "button",
    "en": "Gooey plus menu",
    "zh": "粘性加号菜单（Pro）",
    "goalEn": "Liquid split into a fan of actions",
    "goalZh": "液体分裂成扇形操作",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Liquid split into a fan of actions",
    "specZh": "液体分裂成扇形操作",
    "source": "Transitions.dev › Effects › Gooey plus menu",
    "url": "https://transitions.dev/detail.html?t=gooey-plus-menu",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=gooey-plus-menu */\n",
    "video": null,
    "duration": null,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 78
  },
  {
    "id": "td-card-stack-hover",
    "origin": "transitions",
    "cat": "card",
    "en": "Card stack hover",
    "zh": "卡片堆叠悬停（Pro）",
    "goalEn": "Stack fans out with a spring on hover",
    "goalZh": "悬停时卡片组带弹性展开",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Stack fans out with a spring on hover",
    "specZh": "悬停时卡片组带弹性展开",
    "source": "Transitions.dev › Effects › Card stack hover",
    "url": "https://transitions.dev/detail.html?t=card-stack-hover",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=card-stack-hover */\n",
    "video": null,
    "duration": null,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 79
  },
  {
    "id": "td-avatar-group-hover",
    "origin": "transitions",
    "cat": "card",
    "en": "Avatar group hover",
    "zh": "头像组悬停",
    "goalEn": "Distance-falloff lift with bouncy return",
    "goalZh": "距离衰减抬升，回弹归位",
    "params": [
      {
        "k": "avatar-lift",
        "v": "-4px"
      },
      {
        "k": "avatar-dur",
        "v": "320ms"
      },
      {
        "k": "avatar-scale",
        "v": "1.05"
      },
      {
        "k": "avatar-falloff",
        "v": "0.45"
      },
      {
        "k": "avatar-ease-in",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "avatar-ease-out",
        "v": "cubic-bezier(0.34, 3.85, 0.64, 1)"
      }
    ],
    "specEn": "Distance-falloff lift with bouncy return",
    "specZh": "距离衰减抬升，回弹归位",
    "source": "Transitions.dev › Effects › Avatar group hover",
    "url": "https://transitions.dev/detail.html?t=avatar-group-hover",
    "code": "/* Transitions.dev — Avatar group hover */\n\n/*\n  Usage:\n    <!-- Apply .t-avatar to each item in your group (avatar,\n         chip, badge, button — anything). Bring your own size,\n         shape, and stacking; this stylesheet only owns the\n         hover transform + transition. -->\n    <div class=\"t-avatar-group\">\n      <div class=\"t-avatar\"><!-- your item --></div>\n      <div class=\"t-avatar\"><!-- your item --></div>\n      <!-- … -->\n    </div>\n\n  Wire-up (vanilla JS):\n    On `mouseenter` of any .t-avatar, walk every sibling and\n    set inline:\n      el.style.setProperty('--shift',\n        (lift * Math.pow(falloff, distance)).toFixed(3) + 'px');\n      el.style.setProperty('--scale-active',\n        i === activeIdx ? scale : 1);\n    Set transition-timing-function inline BEFORE the\n    variable writes — use --avatar-ease-in on hover-in and\n    --avatar-ease-out on the root's `mouseleave` (resets\n    --shift to 0 and --scale-active to 1).\n*/\n\n:root {\n  --avatar-lift: -4px;\n  --avatar-dur: 320ms;\n  --avatar-scale: 1.05;\n  --avatar-falloff: 0.45;\n  --avatar-ease-in: cubic-bezier(0.22, 1, 0.36, 1);\n  --avatar-ease-out: cubic-bezier(0.34, 3.85, 0.64, 1);\n}\n\n/* Hover-spring transition only — bring your own avatar/chip\n   styling (size, shape, border, stacking, background). */\n.t-avatar {\n  transform-origin: center;\n  /* translateY before scale so scale doesn't amplify the lift offset. */\n  transform:\n    translateY(var(--shift, 0px))\n    scale(var(--scale-active, 1));\n  transition: transform var(--avatar-dur) var(--avatar-ease-in);\n  will-change: transform;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-avatar { transition: none !important; transform: none !important; }\n}",
    "video": null,
    "duration": 0.32,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 80
  },
  {
    "id": "td-input-clear-with-dissolve",
    "origin": "transitions",
    "cat": "text",
    "en": "Input clear with dissolve",
    "zh": "输入清除溶解",
    "goalEn": "Clear with per-word dissolve",
    "goalZh": "逐词溶解清除",
    "params": [
      {
        "k": "clear-dur",
        "v": "1000ms"
      },
      {
        "k": "clear-out-dur",
        "v": "400ms"
      },
      {
        "k": "clear-in-dur",
        "v": "400ms"
      },
      {
        "k": "clear-out-fly",
        "v": "12px"
      },
      {
        "k": "clear-in-fly",
        "v": "12px"
      },
      {
        "k": "clear-out-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "clear-in-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "clear-blur",
        "v": "2px"
      },
      {
        "k": "glow-delay",
        "v": "50ms"
      },
      {
        "k": "glow-peak-at",
        "v": "0.15"
      },
      {
        "k": "glow-opacity",
        "v": "0.42"
      },
      {
        "k": "glow-spread",
        "v": "1.5"
      }
    ],
    "specEn": "Clear with per-word dissolve",
    "specZh": "逐词溶解清除",
    "source": "Transitions.dev › Effects › Input clear with dissolve",
    "url": "https://transitions.dev/detail.html?t=input-clear-with-dissolve",
    "code": "/* Transitions.dev — Input clear with dissolve */\n\n/*\n  Usage:\n    <!-- Drop .t-clear on a wrapper that you've sized like an\n         input field (positioning, padding, border, radius are\n         yours). Inside it stack a real <input>, a mirror that\n         visualizes the value, a fake placeholder for the new\n         empty state, and a glow layer that gets the per-word\n         radial-gradient stack written into it from JS. -->\n    <div class=\"t-clear has-value\">\n      <input type=\"text\" value=\"…\" />\n      <div class=\"t-clear-mirror\" aria-hidden=\"true\">…</div>\n      <div class=\"t-clear-placeholder\" aria-hidden=\"true\">Search</div>\n      <div class=\"t-clear-glow\" aria-hidden=\"true\"></div>\n      <button class=\"t-clear-btn\" aria-label=\"Clear\">…</button>\n    </div>\n\n  Pair with a small JS routine (mirrors the gallery code) that\n  flips `.is-clearing`, animates the mirror's translateY/opacity\n  per frame, mirrors the math on the placeholder, and writes a\n  stack of `radial-gradient(...)` layers onto .t-clear-glow's\n  background so each word gets its own streak. Per-frame JS is\n  unavoidable: the streak's rise/peak/fall envelope cannot be\n  expressed as a static @keyframe.\n*/\n\n:root {\n  --clear-dur: 1000ms;\n  --clear-out-dur: 400ms;\n  --clear-in-dur: 400ms;\n  --clear-out-fly: 12px;\n  --clear-in-fly: 12px;\n  --clear-out-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --clear-in-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --clear-blur: 2px;\n  --glow-delay: 50ms;\n  --glow-peak-at: 0.15;\n  --glow-opacity: 0.42;\n  --glow-spread: 1.5;\n}\n\n/* The wrap clips the glow to its rounded box. The hairline\n   border is `inset` so it sits inside that clip — when the\n   glow's mix-blend-mode darkens its area, the border\n   underneath darkens with it. Bring your own width / height /\n   border-radius / surface color. */\n.t-clear {\n  position: relative;\n  overflow: hidden;\n}\n.t-clear-mirror,\n.t-clear-placeholder {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  pointer-events: none;\n  white-space: nowrap;\n  overflow: hidden;\n  z-index: 2;\n}\n.t-clear-mirror { opacity: 0; }\n.t-clear.has-value .t-clear-mirror,\n.t-clear.is-clearing .t-clear-mirror { opacity: 1; }\n/* Hide the input's own glyphs while the mirror owns them so\n   the cleared text doesn't double-render with the fly-up. */\n.t-clear.has-value > input,\n.t-clear.is-clearing > input {\n  -webkit-text-fill-color: transparent;\n}\n.t-clear.has-value .t-clear-placeholder { opacity: 0; }\n/* The streak overlay: empty by default; JS writes a stack of\n   `radial-gradient(...)` layers into background during a clear,\n   then animates opacity. mix-blend-mode: multiply darkens the\n   underlying input + hairline; flip to `screen` in dark mode\n   so the same alpha values lighten instead of vanish. */\n.t-clear-glow {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0;\n  z-index: 3;\n  mix-blend-mode: multiply;\n}\n\n/* The transitions live in JS (per-frame transform/opacity/\n   filter writes), so this stylesheet only owns the resting\n   state + the variables that JS reads. Read them with\n   `parseFloat(getComputedStyle(root).getPropertyValue(...))`\n   so live tweaks apply on the next clear without a reload. */\n\n@media (prefers-reduced-motion: reduce) {\n  .t-clear-glow { opacity: 0 !important; }\n}",
    "video": null,
    "duration": 1,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 81
  },
  {
    "id": "td-image-open-tilt",
    "origin": "transitions",
    "cat": "card",
    "en": "Image open tilt",
    "zh": "图片打开倾斜（Pro）",
    "goalEn": "iPadOS-style zoom with 3D tilt and bend",
    "goalZh": "iPadOS 风格缩放 + 3D 倾斜和弯曲",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "iPadOS-style zoom with 3D tilt and bend",
    "specZh": "iPadOS 风格缩放 + 3D 倾斜和弯曲",
    "source": "Transitions.dev › Effects › Image open tilt",
    "url": "https://transitions.dev/detail.html?t=image-open-tilt",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=image-open-tilt */\n",
    "video": null,
    "duration": null,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 82
  },
  {
    "id": "td-3d-tilt",
    "origin": "transitions",
    "cat": "card",
    "en": "3D tilt",
    "zh": "3D 倾斜",
    "goalEn": "3D pointer tilt with cursor glare",
    "goalZh": "3D 指针倾斜加光标眩光",
    "params": [
      {
        "k": "tilt-perspective",
        "v": "1000px"
      },
      {
        "k": "tilt-return",
        "v": "1000ms"
      },
      {
        "k": "tilt-return-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "tilt-follow",
        "v": "400ms"
      },
      {
        "k": "tilt-follow-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "tilt-glare-opacity",
        "v": "0.32"
      },
      {
        "k": "tilt-glare-fade",
        "v": "300ms"
      },
      {
        "k": "tilt-glare-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "3D pointer tilt with cursor glare",
    "specZh": "3D 指针倾斜加光标眩光",
    "source": "Transitions.dev › Effects › 3D tilt",
    "url": "https://transitions.dev/detail.html?t=3d-tilt",
    "code": "/* Transitions.dev — Card hover tilt */\n\n/*\n  Usage:\n    <div class=\"t-tilt\">                <!-- flat hit area -->\n      <div class=\"t-tilt-card\">       <!-- the element that tilts -->\n        … card content …\n        <div class=\"t-tilt-glare\"></div>\n      </div>\n    </div>\n\n  Track the pointer on the OUTER `.t-tilt` (it never\n  transforms) and write four custom properties from JS:\n    el.style.setProperty('--tilt-rx', rxDeg + 'deg');\n    el.style.setProperty('--tilt-ry', ryDeg + 'deg');\n    el.style.setProperty('--tilt-gx', gxPct + '%');\n    el.style.setProperty('--tilt-gy', gyPct + '%');\n  Add `.is-tilting` while moving (fast follow) and\n  `.is-hover` to fade the glare in; remove both on leave.\n*/\n\n:root {\n  --tilt-perspective: 1000px;\n  --tilt-return: 1000ms;\n  --tilt-return-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --tilt-follow: 400ms;\n  --tilt-follow-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --tilt-glare-opacity: 0.32;\n  --tilt-glare-fade: 300ms;\n  --tilt-glare-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* The outer wrapper is the flat hit area; touch-action:none\n   lets a finger drag tilt the card instead of scrolling the\n   page, so tap-hold-drag works on mobile. */\n.t-tilt { touch-action: none; }\n/* The card tilts toward the pointer via rotateX/rotateY fed\n   from JS; on leave it eases back to flat. A separate\n   .is-tilting class swaps in a short linear follow while the\n   pointer moves so the tilt tracks the cursor 1:1. */\n.t-tilt-card {\n  position: relative;\n  border-radius: 12px;\n  overflow: hidden;\n  transform:\n    perspective(var(--tilt-perspective))\n    rotateX(var(--tilt-rx, 0deg))\n    rotateY(var(--tilt-ry, 0deg));\n  transform-style: preserve-3d;\n  transition: transform var(--tilt-return) var(--tilt-return-ease);\n  will-change: transform;\n}\n.t-tilt-card.is-tilting {\n  transition: transform var(--tilt-follow) var(--tilt-follow-ease);\n}\n/* Cursor-tracked glare: layered soft circles that add like\n   light (screen blend) at the pointer position. */\n.t-tilt-glare {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0;\n  mix-blend-mode: screen;\n  background:\n    radial-gradient(circle 95px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),\n      rgba(255,255,255,0.48), rgba(255,255,255,0.06) 52%, rgba(255,255,255,0) 84%),\n    radial-gradient(circle 200px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),\n      rgba(255,255,255,0.22), rgba(255,255,255,0.04) 58%, rgba(255,255,255,0) 78%),\n    radial-gradient(circle 360px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),\n      rgba(255,255,255,0.10), rgba(255,255,255,0) 88%);\n  transition: opacity var(--tilt-glare-fade) var(--tilt-glare-ease);\n}\n.t-tilt.is-hover .t-tilt-glare { opacity: var(--tilt-glare-opacity); }\n\n@media (prefers-reduced-motion: reduce) {\n  .t-tilt-card { transform: none !important; transition: none !important; }\n}",
    "video": null,
    "duration": 1,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 83
  },
  {
    "id": "td-like-button",
    "origin": "transitions",
    "cat": "button",
    "en": "Like button",
    "zh": "点赞按钮",
    "goalEn": "Heart fills and bursts particles",
    "goalZh": "心形填充并迸发粒子",
    "params": [
      {
        "k": "like-color",
        "v": "#f40051"
      },
      {
        "k": "like-fill",
        "v": "150ms"
      },
      {
        "k": "like-pop",
        "v": "350ms"
      },
      {
        "k": "like-pop-ease",
        "v": "cubic-bezier(0.34, 1.96, 0.64, 1)"
      },
      {
        "k": "like-particle-dur",
        "v": "600ms"
      },
      {
        "k": "like-particle-dist",
        "v": "20px"
      },
      {
        "k": "like-particle-size",
        "v": "2.5px"
      },
      {
        "k": "like-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Heart fills and bursts particles",
    "specZh": "心形填充并迸发粒子",
    "source": "Transitions.dev › Effects › Like button",
    "url": "https://transitions.dev/detail.html?t=like-button",
    "code": "/* Transitions.dev — Like button */\n\n/*\n  Usage:\n    <button class=\"t-like\" data-liked=\"false\">\n      <span class=\"t-like-icon\"><svg class=\"t-like-heart\">…</svg></span>\n      <span class=\"t-like-particles\"><i></i>…8 total…<i></i></span>\n      Like\n    </button>\n\n  Toggle `data-liked` to fill the heart + spring-pop it. Add\n  `.is-bursting` (then remove it after the particle duration)\n  to fire the burst; set each dot's --px/--py/--pdur/--pdelay/\n  --p-end-scale/--psize in JS per like for an organic spray.\n*/\n\n:root {\n  --like-color: #f40051;\n  --like-fill: 150ms;\n  --like-pop: 350ms;\n  --like-pop-ease: cubic-bezier(0.34, 1.96, 0.64, 1);\n  --like-particle-dur: 600ms;\n  --like-particle-dist: 20px;\n  --like-particle-size: 2.5px;\n  --like-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-like-heart { color: currentColor; transition: color var(--like-fill) var(--like-ease); }\n.t-like-heart path {\n  fill: transparent; stroke: currentColor;\n  transition: fill var(--like-fill) var(--like-ease), stroke var(--like-fill) var(--like-ease);\n}\n.t-like[data-liked=\"true\"] .t-like-heart { color: var(--like-color); }\n.t-like[data-liked=\"true\"] .t-like-heart path { fill: currentColor; }\n/* Pop scale lives on an HTML wrapper, never the <svg> itself:\n   transforming an inline SVG makes Chromium rasterise it at 1×\n   (pixelated on hi-DPI). Wrapping keeps the vector crisp. */\n.t-like[data-liked=\"true\"] .t-like-icon { animation: t-like-pop var(--like-pop) var(--like-pop-ease); }\n@keyframes t-like-pop { 0% { transform: scale(1); } 30% { transform: scale(0.82); } 100% { transform: scale(1); } }\n\n/* Particle burst — 8 dots flung along per-particle vectors. */\n.t-like-particles { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; color: var(--like-color); }\n.t-like-particles i {\n  position: absolute;\n  left: calc(var(--like-particle-size) * var(--psize, 1) / -2);\n  top: calc(var(--like-particle-size) * var(--psize, 1) / -2);\n  width: calc(var(--like-particle-size) * var(--psize, 1));\n  height: calc(var(--like-particle-size) * var(--psize, 1));\n  border-radius: 50%; background: currentColor; opacity: 0;\n}\n@keyframes t-like-burst {\n  0%   { opacity: 0; transform: translate(0, 0) scale(0.4); }\n  20%  { opacity: 1; transform: translate(calc(var(--px) * 0.25), calc(var(--py) * 0.25)) scale(1); }\n  100% { opacity: 0; transform: translate(var(--px), var(--py)) scale(var(--p-end-scale, 0.6)); }\n}\n.t-like.is-bursting .t-like-particles i {\n  animation: t-like-burst var(--pdur, var(--like-particle-dur)) ease-out var(--pdelay, 0ms) forwards;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-like-icon, .t-like-particles i { animation: none !important; }\n}",
    "video": null,
    "duration": 0.6,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 84
  },
  {
    "id": "td-delete-with-smoky-dissolve",
    "origin": "transitions",
    "cat": "list",
    "en": "Delete with smoky dissolve",
    "zh": "烟雾溶解删除（Pro）",
    "goalEn": "Image shreds and falls into smoke",
    "goalZh": "图片撕碎落入烟雾",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Image shreds and falls into smoke",
    "specZh": "图片撕碎落入烟雾",
    "source": "Transitions.dev › Effects › Delete with smoky dissolve",
    "url": "https://transitions.dev/detail.html?t=delete-with-smoky-dissolve",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=delete-with-smoky-dissolve */\n",
    "video": null,
    "duration": null,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 85
  },
  {
    "id": "td-get-pro-button",
    "origin": "transitions",
    "cat": "button",
    "en": "Get Pro button",
    "zh": "升级 Pro 按钮（Pro）",
    "goalEn": "Pro gradient glows in from the pill’s rim",
    "goalZh": "Pro 渐光从胶囊边缘亮起",
    "params": [
      {
        "k": "Pro",
        "v": "代码需 transitions.dev Pro；参数见网站 CSS 变量"
      }
    ],
    "specEn": "Pro gradient glows in from the pill’s rim",
    "specZh": "Pro 渐光从胶囊边缘亮起",
    "source": "Transitions.dev › Effects › Get Pro button",
    "url": "https://transitions.dev/detail.html?t=get-pro-button",
    "code": "/* Pro transition on transitions.dev — the CSS/React source is locked behind their Pro plan.\n   https://transitions.dev/detail.html?t=get-pro-button */\n",
    "video": null,
    "duration": null,
    "block": "Effects",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": true,
    "number": 86
  },
  {
    "id": "td-number-pop-in",
    "origin": "transitions",
    "cat": "data",
    "en": "Number pop-in",
    "zh": "数字弹入",
    "goalEn": "Digits swap on a 3D drum with a bounce",
    "goalZh": "数字在 3D 鼓上弹跳切换",
    "params": [
      {
        "k": "digit-dur",
        "v": "600ms"
      },
      {
        "k": "digit-exit-dur",
        "v": "155ms"
      },
      {
        "k": "digit-enter-delay",
        "v": "50ms"
      },
      {
        "k": "digit-stagger",
        "v": "40ms"
      },
      {
        "k": "digit-distance",
        "v": "0.52em"
      },
      {
        "k": "digit-exit-distance",
        "v": "0.52em"
      },
      {
        "k": "digit-blur",
        "v": "max(0.067em, 0.171em - 2.1px)"
      },
      {
        "k": "digit-lift",
        "v": "0.125em"
      },
      {
        "k": "digit-start-scale",
        "v": "0.7"
      },
      {
        "k": "digit-peak",
        "v": "1.03"
      },
      {
        "k": "digit-i",
        "v": "1"
      }
    ],
    "specEn": "Digits swap on a 3D drum with a bounce",
    "specZh": "数字在 3D 鼓上弹跳切换",
    "source": "Transitions.dev › Texts › Number pop-in",
    "url": "https://transitions.dev/detail.html?t=number-pop-in",
    "code": "/* Transitions.dev — Number pop-in */\n\n/*\n  Usage:\n    <span class=\"t-digit-group is-animating\">\n      <span class=\"t-digit\" data-same>1</span>\n      <span class=\"t-digit-slot\">\n        <span class=\"t-digit-old\" aria-hidden=\"true\">2</span>\n        <span class=\"t-digit\">3</span>\n      </span>\n      <span class=\"t-digit-slot\" data-stagger=\"1\">\n        <span class=\"t-digit-old\" aria-hidden=\"true\">4</span>\n        <span class=\"t-digit\">5</span>\n      </span>\n    </span>\n\n  Each changed digit gets a .t-digit-slot holding the old digit\n  (leaves upward) and the new one (rises just after it, pulls back,\n  springs into place past 100%). --digit-dur covers anticipation and\n  spring.\n\n  Replay:\n    - Remove `.is-animating`, re-render the digits, force a reflow,\n      then re-add `.is-animating`.\n    - Use data-stagger=\"1\", \"2\" on a slot to delay it by\n      `n * var(--digit-stagger)`.\n    - Mark the leading digits the old and new number share with\n      data-same: they stay still and only the changed digits swap\n      (1,299 to 1,305: \"1,\" stays, \"305\" swaps).\n\n  Sizes: distances are in em and --digit-blur is a curve on the font\n  size, so the motion fits any number size with no changes.\n*/\n\n:root {\n  --digit-dur: 600ms;\n  --digit-exit-dur: 155ms;\n  --digit-enter-delay: 50ms;\n  --digit-stagger: 40ms;\n  --digit-distance: 0.52em;\n  --digit-exit-distance: 0.52em;\n  --digit-blur: max(0.067em, 0.171em - 2.1px);\n  --digit-lift: 0.125em;\n  --digit-start-scale: 0.7;\n  --digit-peak: 1.03;\n}\n\n.t-digit-group { display: inline-flex; align-items: baseline; }\n.t-digit-slot { position: relative; display: inline-block; }\n.t-digit-old { position: absolute; inset: 0; text-align: center; pointer-events: none; }\n.t-digit { display: inline-block; will-change: transform, opacity, filter; }\n.t-digit-group.is-animating .t-digit {\n  animation: t-digit-in var(--digit-dur) linear both;\n  animation-delay: calc(var(--digit-stagger) * var(--digit-i, 0) + var(--digit-enter-delay));\n}\n.t-digit-group.is-animating .t-digit-old {\n  animation: t-digit-out var(--digit-exit-dur) linear both;\n  animation-delay: calc(var(--digit-stagger) * var(--digit-i, 0));\n}\n.t-digit-group.is-animating [data-stagger=\"1\"] { --digit-i: 1; }\n.t-digit-group.is-animating [data-stagger=\"2\"] { --digit-i: 2; }\n/* Digits that did not change (the leading ones the old and new number\n   share) stay still; only the digits that changed swap. */\n.t-digit-group.is-animating .t-digit[data-same] { animation: none; }\n\n@keyframes t-digit-in {\n  0% { transform: translateY(calc(var(--digit-distance) * 1 + var(--digit-lift) * 0)) scale(var(--digit-start-scale)); opacity: 0; filter: blur(calc(var(--digit-blur) * 1)); }\n  5% { transform: translateY(calc(var(--digit-distance) * 0.941 + var(--digit-lift) * 0.216)) scale(var(--digit-start-scale)); opacity: 0.059; filter: blur(calc(var(--digit-blur) * 1)); }\n  10% { transform: translateY(calc(var(--digit-distance) * 0.755 + var(--digit-lift) * 0.648)) scale(var(--digit-start-scale)); opacity: 0.245; filter: blur(calc(var(--digit-blur) * 1)); }\n  15% { transform: translateY(calc(var(--digit-distance) * 0.475 + var(--digit-lift) * 0.972)) scale(var(--digit-start-scale)); opacity: 0.525; filter: blur(calc(var(--digit-blur) * 1)); }\n  20% { transform: translateY(calc(var(--digit-distance) * 0.206 + var(--digit-lift) * 0.792)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.792)); opacity: 0.794; filter: blur(calc(var(--digit-blur) * 0.9)); }\n  25% { transform: translateY(calc(var(--digit-distance) * 0.041 + var(--digit-lift) * 0.392)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.392)); opacity: 0.959; filter: blur(calc(var(--digit-blur) * 0.75)); }\n  30% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.033)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.033)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.6)); }\n  35% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.194)) scale(calc(1 + (var(--digit-peak) - 1) * 0.711)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.45)); }\n  40% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.272)) scale(calc(1 + (var(--digit-peak) - 1) * 0.997)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.3)); }\n  45% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.238)) scale(calc(1 + (var(--digit-peak) - 1) * 0.87)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.15)); }\n  50% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.146)) scale(calc(1 + (var(--digit-peak) - 1) * 0.535)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  55% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.05)) scale(calc(1 + (var(--digit-peak) - 1) * 0.183)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  60% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.019)) scale(calc(1 + (var(--digit-peak) - 1) * -0.069)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  65% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.05)) scale(calc(1 + (var(--digit-peak) - 1) * -0.185)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  70% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.051)) scale(calc(1 + (var(--digit-peak) - 1) * -0.187)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  75% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.035)) scale(calc(1 + (var(--digit-peak) - 1) * -0.128)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  80% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.016)) scale(calc(1 + (var(--digit-peak) - 1) * -0.057)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  85% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0.002)) scale(calc(1 + (var(--digit-peak) - 1) * -0.007)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  90% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.004)) scale(calc(1 + (var(--digit-peak) - 1) * 0.013)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  95% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * -0.003)) scale(calc(1 + (var(--digit-peak) - 1) * 0.011)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  100% { transform: translateY(calc(var(--digit-distance) * 0 + var(--digit-lift) * 0)) scale(1); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n}\n@keyframes t-digit-out {\n  0% { transform: translateY(calc(var(--digit-exit-distance) * 0)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0)); }\n  10% { transform: translateY(calc(var(--digit-exit-distance) * -0.009)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.009)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.009)); }\n  20% { transform: translateY(calc(var(--digit-exit-distance) * -0.042)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.042)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.042)); }\n  30% { transform: translateY(calc(var(--digit-exit-distance) * -0.112)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.112)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.112)); }\n  40% { transform: translateY(calc(var(--digit-exit-distance) * -0.252)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.252)); opacity: 1; filter: blur(calc(var(--digit-blur) * 0.252)); }\n  50% { transform: translateY(calc(var(--digit-exit-distance) * -0.5)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.5)); opacity: 0.833; filter: blur(calc(var(--digit-blur) * 0.5)); }\n  60% { transform: translateY(calc(var(--digit-exit-distance) * -0.748)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.748)); opacity: 0.42; filter: blur(calc(var(--digit-blur) * 0.748)); }\n  70% { transform: translateY(calc(var(--digit-exit-distance) * -0.888)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.888)); opacity: 0.187; filter: blur(calc(var(--digit-blur) * 0.888)); }\n  80% { transform: translateY(calc(var(--digit-exit-distance) * -0.958)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.958)); opacity: 0.069; filter: blur(calc(var(--digit-blur) * 0.958)); }\n  90% { transform: translateY(calc(var(--digit-exit-distance) * -0.991)) scale(calc(1 + (var(--digit-start-scale) - 1) * 0.991)); opacity: 0.015; filter: blur(calc(var(--digit-blur) * 0.991)); }\n  100% { transform: translateY(calc(var(--digit-exit-distance) * -1)) scale(calc(1 + (var(--digit-start-scale) - 1) * 1)); opacity: 0; filter: blur(calc(var(--digit-blur) * 1)); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-digit-group .t-digit { animation: none !important; }\n  .t-digit-group .t-digit-old { display: none; }\n}",
    "video": null,
    "duration": 0.6,
    "block": "Texts",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 87
  },
  {
    "id": "td-spinning-counter",
    "origin": "transitions",
    "cat": "data",
    "en": "Spinning counter",
    "zh": "旋转计数器",
    "goalEn": "Digits roll on a 3D drum to the value",
    "goalZh": "数字在 3D 鼓上滚动到目标值",
    "params": [
      {
        "k": "reel-step-dur",
        "v": "130ms"
      },
      {
        "k": "reel-stagger",
        "v": "90ms"
      },
      {
        "k": "reel-ease",
        "v": "cubic-bezier(0.35, -0.02, 0.43, 1)"
      },
      {
        "k": "reel-cell",
        "v": "1.2em"
      },
      {
        "k": "reel-side-scale",
        "v": "0.7"
      },
      {
        "k": "reel-side-offset",
        "v": "0.52em"
      },
      {
        "k": "reel-side-blur",
        "v": "max(0.067em, 0.171em - 2.1px)"
      },
      {
        "k": "reel-side-opacity",
        "v": "0.17"
      },
      {
        "k": "reel-center-scale",
        "v": "0.9"
      },
      {
        "k": "reel-center-blur",
        "v": "0.042em"
      },
      {
        "k": "reel-antic-dur",
        "v": "100ms"
      },
      {
        "k": "reel-antic-scale",
        "v": "0.94"
      }
    ],
    "specEn": "Digits roll on a 3D drum to the value",
    "specZh": "数字在 3D 鼓上滚动到目标值",
    "source": "Transitions.dev › Texts › Spinning counter",
    "url": "https://transitions.dev/detail.html?t=spinning-counter",
    "code": "/* Transitions.dev — Spinning counter */\n\n/*\n  Usage:\n    <div class=\"t-reel\"></div>  <!-- drums built in JS -->\n\n  One .t-reel-col per digit: a hidden sizer for the width, plus ten\n  stacked .t-reel-digit cells. JS places each cell per frame from its\n  distance to the middle of the drum. Digits only roll through the\n  numbers on the way to their target; a digit that does not change\n  stays still. The target lands while still travelling in, with a\n  spring past 100%.\n\n  Sizes: lengths are in em and --reel-side-blur is a curve on the font\n  size; the script measures them on the drum, so any size works.\n\n  The script that drives the drums is in the React tab and the skill recipe.\n*/\n\n:root {\n  --reel-step-dur: 130ms;\n  --reel-stagger: 90ms;\n  --reel-ease: cubic-bezier(0.35, -0.02, 0.43, 1);\n  --reel-cell: 1.2em;\n  --reel-side-scale: 0.7;\n  --reel-side-offset: 0.52em;\n  --reel-side-blur: max(0.067em, 0.171em - 2.1px);\n  --reel-side-opacity: 0.17;\n  --reel-center-scale: 0.9;\n  --reel-center-blur: 0.042em;\n  --reel-antic-dur: 100ms;\n  --reel-antic-scale: 0.94;\n  --reel-antic-lift: 0.125em;\n  --reel-land-dur: 740ms;\n  --reel-land-peak: 1.03;\n}\n\n.t-reel {\n  display: inline-flex;\n  align-items: center;\n  height: var(--reel-cell);\n  font-variant-numeric: tabular-nums;\n}\n.t-reel-col {\n  position: relative;\n  display: inline-block;\n  height: var(--reel-cell);\n  line-height: var(--reel-cell);\n}\n.t-reel-sizer { visibility: hidden; }\n.t-reel-digit {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  will-change: transform, filter, opacity;\n}\n.t-reel-sep {\n  display: inline-block;\n  height: var(--reel-cell);\n  line-height: var(--reel-cell);\n}\n/* JS drives every digit per frame from the tokens above. */\n\n@media (prefers-reduced-motion: reduce) {\n  .t-reel-digit { filter: none !important; }\n}",
    "video": null,
    "duration": 0.13,
    "block": "Texts",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 88
  },
  {
    "id": "td-number-subtle-change",
    "origin": "transitions",
    "cat": "data",
    "en": "Number subtle change",
    "zh": "数字微变化",
    "goalEn": "Changed digits cross-fade in place",
    "goalZh": "变化的数字原地交叉淡入",
    "params": [
      {
        "k": "subtle-dur",
        "v": "455ms"
      },
      {
        "k": "subtle-distance",
        "v": "0.14em"
      },
      {
        "k": "subtle-blur",
        "v": "0.042em"
      },
      {
        "k": "subtle-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Changed digits cross-fade in place",
    "specZh": "变化的数字原地交叉淡入",
    "source": "Transitions.dev › Texts › Number subtle change",
    "url": "https://transitions.dev/detail.html?t=number-subtle-change",
    "code": "/* Transitions.dev — Number subtle change */\n\n/*\n  Usage:\n    <span class=\"t-subtle-number is-animating\" style=\"--subtle-dir: 1\">\n      1,2\n      <span class=\"t-subtle-slot\">\n        <span class=\"t-subtle-old\" aria-hidden=\"true\">8</span>\n        <span class=\"t-subtle-new\">9</span>\n      </span>\n      4\n    </span>\n\n  Each changed digit gets a .t-subtle-slot with the old digit and the\n  new one; digits that did not change stay plain text. Set --subtle-dir\n  to 1 when the number went up and -1 when it went down.\n\n  Replay: remove `.is-animating`, re-render, force a reflow, re-add it.\n\n  Sizes: --subtle-distance and --subtle-blur are in em, so they follow\n  the font size of the number.\n*/\n\n:root {\n  --subtle-dur: 455ms;\n  --subtle-distance: 0.14em;\n  --subtle-blur: 0.042em;\n  --subtle-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-subtle-number {\n  display: inline-flex;\n  align-items: baseline;\n  font-variant-numeric: tabular-nums;\n}\n.t-subtle-slot { position: relative; display: inline-block; }\n.t-subtle-new { display: inline-block; }\n.t-subtle-old { position: absolute; inset: 0; text-align: center; pointer-events: none; }\n.t-subtle-number.is-animating .t-subtle-new {\n  animation: t-subtle-in var(--subtle-dur) var(--subtle-ease) both;\n}\n.t-subtle-number.is-animating .t-subtle-old {\n  animation: t-subtle-out var(--subtle-dur) var(--subtle-ease) both;\n}\n@keyframes t-subtle-in {\n  from {\n    transform: translateY(calc(var(--subtle-distance) * var(--subtle-dir, 1)));\n    opacity: 0;\n    filter: blur(var(--subtle-blur));\n  }\n}\n@keyframes t-subtle-out {\n  to {\n    transform: translateY(calc(var(--subtle-distance) * var(--subtle-dir, 1) * -1));\n    opacity: 0;\n    filter: blur(var(--subtle-blur));\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-subtle-number .t-subtle-new { animation: none !important; }\n  .t-subtle-number .t-subtle-old { display: none; }\n}",
    "video": null,
    "duration": 0.46,
    "block": "Texts",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 89
  },
  {
    "id": "prop-orbit",
    "cat": "feedback",
    "en": "Sticker Orbit Combo",
    "zh": "道具交互 · 贴纸环绕连击",
    "goalZh": "点击发射爱心，每颗入轨时整圈同步加速前冲约三分之一个位置，轻微放大偏转后回弹。每十次连击庆祝，30 次起基础转速另增 14%",
    "goalEn": "Every landing pushes the whole orbit forward by one third of a slot, then rebounds. Celebrate every ten taps and increase base speed by 14% at 30.",
    "params": [
      {
        "k": "Launch",
        "v": "95ms delay · land at 470ms · 6 curved paths"
      },
      {
        "k": "Orbit",
        "v": "7 slots · 3200ms/turn · replace oldest · back size 79%"
      },
      {
        "k": "Landing",
        "v": "Each landing · 135ms +0.33 slot / scale 1.08 / tilt ≈4° · 290ms rebound · 460ms settle · tanh limit"
      },
      {
        "k": "Combo",
        "v": "±7° → ∓4° → 0° · 340ms · hide after 1s + 300ms fade"
      },
      {
        "k": "Burst",
        "v": "×10, ×20, ×30… · 120ms charge · scale .975 → 1.2 → 1 by 800ms"
      },
      {
        "k": "Speed",
        "v": "×30 and higher · 1.14×"
      },
      {
        "k": "Exit",
        "v": "10s hold + 320ms fade · reset on empty"
      }
    ],
    "specZh": "470ms 入轨 · 整圈加速回弹 460ms · 逢十庆祝",
    "specEn": "470ms flight · 460ms orbit kick · burst every 10",
    "source": "LOVE8 › 道具交互 › 贴纸环绕第七版",
    "video": "assets/v/prop-orbit.mp4",
    "poster": "assets/c/prop-orbit.jpg",
    "duration": 10.18,
    "block": "连击",
    "aspect": 2.16793893129771,
    "focus": "center 50%",
    "anchor": "full",
    "code": "// Each tap appends {born: performance.now(), number: combo, slot}.\n// Call advance once per frame, then orbit for each sticker.\nconst clamp=t=>Math.min(1,Math.max(0,t));\nfunction landingMotion(stickers, now) {\n  let kick = 0, stretch = 0, angle = 0;\n  for (const s of stickers) {\n    const ms = now - s.born - 470;\n    if (ms < 0 || ms >= 460) continue;\n    const wave = (t) => .5 - .5 * Math.cos(Math.PI * clamp(t));\n    const forward = wave(ms / 135);\n    const spring = wave((ms - 135) / 155);\n    const rest = wave((ms - 290) / 170);\n    kick += forward - 1.08 * spring + .08 * rest;\n    const pulse = forward - 1.2 * spring + .2 * rest;\n    stretch += pulse;\n    angle += (s.number % 2 ? 1 : -.8) * pulse;\n  }\n  return {\n    travel: .062 * Math.tanh(kick),\n    scale: 1 + .105 * Math.tanh(stretch),\n    angle: 5 * Math.tanh(angle),\n  };\n}\nlet phase=0;\nfunction advance(dt,combo,stickers,now){\n  phase += dt * Math.PI * 2 / 3200 * (combo >= 30 ? 1.14 : 1);\n  return landingMotion(stickers,now);\n}\nfunction orbit(slot,cx,cy,motion){\n  const p=phase+2*Math.PI*(slot/7+motion.travel);\n  const a=p+.085*Math.sin(2*p),z=Math.sin(a);\n  const x=96*Math.cos(a)*motion.scale,y=54*z*motion.scale;\n  const tilt=-Math.PI/22+motion.angle*Math.PI/180;\n  const c=Math.cos(tilt),s=Math.sin(tilt);\n  return {x:cx+x*c-y*s,y:cy+x*s+y*c,behind:z<0,scale:.895+.105*z};\n}",
    "number": 90
  },
  {
    "id": "f01",
    "cat": "feedback",
    "zh": "输入框轻微抖动",
    "en": "Subtle input shake",
    "goalZh": "校验失败时，输入框左右抖动，幅度逐次减小，最后回到原位。",
    "goalEn": "Shake the invalid field with decreasing amplitude, then return to its starting position.",
    "specZh": "420ms · X −10 → +9 → −6 → +4 → −2 → 0",
    "specEn": "420ms · X −10 → +9 → −6 → +4 → −2 → 0",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F01 输入错误 表单校验 横向抖动 报错 Figma 时间轴导出 校验失败时，输入框左右抖动，幅度逐次减小，最后回到原位。 反馈引导 Feedback 输入校验 Validation",
    "origin": "figma",
    "video": "assets/famjoy/F01.mp4",
    "duration": 2,
    "block": "F01",
    "code": "/* 验证码输入框 · 778:34629 */\n@property --translateX-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateX(var(--translateX-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_34629_translateX_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_34629_translateX_0 { 0% { animation-timing-function: ease-out; --translateX-transform: 0px; } 2.25% { animation-timing-function: ease-in-out; --translateX-transform: -10px; } 6.5% { animation-timing-function: ease-in-out; --translateX-transform: 9px; } 10.5% { animation-timing-function: ease-in-out; --translateX-transform: -6px; } 14.25% { animation-timing-function: ease-in-out; --translateX-transform: 4px; } 17.5% { animation-timing-function: ease-in-out; --translateX-transform: -2px; } 21% { --translateX-transform: 0px; } 100% { --translateX-transform: 0px; } }",
    "params": [
      {
        "k": "位移",
        "v": "0、45、130、210、285、350、420ms 对应 0、−10、9、−6、4、−2、0px。"
      },
      {
        "k": "曲线",
        "v": "首段 ease-out，后续 ease-in-out。"
      },
      {
        "k": "复用",
        "v": "仅在校验失败时触发一次，保留错误说明和输入焦点。"
      }
    ],
    "scene": "feedback",
    "number": 91,
    "poster": "assets/famjoy/F01.jpg"
  },
  {
    "id": "td-error-state-shake",
    "origin": "transitions",
    "cat": "feedback",
    "en": "Error state shake",
    "zh": "错误抖动",
    "goalEn": "Cubic-bezier shake on error",
    "goalZh": "基于 cubic-bezier 的错误抖动",
    "params": [
      {
        "k": "shake-distance",
        "v": "6px"
      },
      {
        "k": "shake-overshoot",
        "v": "4px"
      },
      {
        "k": "shake-dur-a",
        "v": "80ms"
      },
      {
        "k": "shake-dur-b",
        "v": "60ms"
      },
      {
        "k": "shake-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "revert-hold",
        "v": "3000ms"
      },
      {
        "k": "revert-dur",
        "v": "280ms"
      }
    ],
    "specEn": "Cubic-bezier shake on error",
    "specZh": "基于 cubic-bezier 的错误抖动",
    "source": "Transitions.dev › Essential › Error state shake",
    "url": "https://transitions.dev/detail.html?t=error-state-shake",
    "code": "/* Transitions.dev — Error state shake */\n\n/*\n  Usage:\n    <!-- Apply .t-input-wrap to your wrapper, .t-input to the\n         element that should shake (your input field, its\n         bordered wrapper — whatever owns the visible border),\n         and .t-error-msg to the message you want to reveal.\n         Bring your own sizing, padding, border colors, and\n         typography. -->\n    <div class=\"t-input-wrap\">\n      <div class=\"t-input\">\n        <input type=\"text\">\n      </div>\n      <p class=\"t-error-msg\">Please enter a valid email.</p>\n    </div>\n\n  Trigger:\n    - Add `.is-error` to .t-input-wrap and .t-input. Your\n      own border-color rules drive the visible color; this\n      stylesheet only owns the tween.\n    - Restart the shake by removing `.is-shaking` from\n      .t-input, forcing a reflow, then re-adding it.\n    - Optional: after --revert-hold ms, drop both\n      `.is-error` classes so border + message fade back\n      to neutral over --revert-dur.\n\n  Per-segment ease: each keyframe stop carries its own\n  animation-timing-function so each leg follows the Figma\n  cubic-bezier curve independently.\n*/\n\n:root {\n  --shake-distance: 6px;\n  --shake-overshoot: 4px;\n  --shake-dur-a: 80ms;\n  --shake-dur-b: 60ms;\n  --shake-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --revert-hold: 3000ms;\n  --revert-dur: 280ms;\n}\n\n/* Border-color tween. Define your input's default / focused\n   / error border-color in your own component CSS — this rule\n   only owns the interpolation. Use a constant border-width\n   across states so the tween never shifts inner content. */\n.t-input {\n  transition: border-color 150ms ease-out;\n  will-change: transform;\n}\n.t-input.is-error {\n  /* Error border auto-reverts on the hold timer, so the\n     fade-out uses the slower revert duration (matches the\n     message fade). */\n  transition: border-color var(--revert-dur, 280ms) ease-out;\n}\n\n/* Error message reveal. Visibility is delayed by --revert-dur\n   on hide so the message stays painted for the full opacity\n   fade-out. Entering .is-error drops the delay to 0 so the\n   message becomes visible immediately. */\n.t-error-msg {\n  opacity: 0;\n  visibility: hidden;\n  transition:\n    opacity    var(--revert-dur, 280ms) ease-out,\n    visibility 0s linear var(--revert-dur, 280ms);\n}\n.t-input-wrap.is-error .t-error-msg {\n  opacity: 1;\n  visibility: visible;\n  transition:\n    opacity    var(--revert-dur, 280ms) ease-out,\n    visibility 0s linear 0s;\n}\n\n/* Multi-segment keyframe with per-stop easing so each leg\n   of the shake follows its own cubic-bezier independently.\n   %-stops are cumulative durations as a fraction of the\n   total (80, 60, 80, 60 = 280ms): 28.57%, 57.14%, 78.57%,\n   100%. Recompute if any segment duration changes. */\n.t-input.is-shaking {\n  animation: t-input-shake calc(\n      var(--shake-dur-a) * 2 + var(--shake-dur-b) * 2\n    ) linear;\n}\n@keyframes t-input-shake {\n  0%      { transform: translateX(0);                                 animation-timing-function: var(--shake-ease); }\n  28.57%  { transform: translateX(var(--shake-distance));             animation-timing-function: var(--shake-ease); }\n  57.14%  { transform: translateX(calc(var(--shake-distance) * -1)); animation-timing-function: var(--shake-ease); }\n  78.57%  { transform: translateX(var(--shake-overshoot));            animation-timing-function: var(--shake-ease); }\n  100%    { transform: translateX(0); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-input { animation: none !important; transform: none !important; }\n}",
    "video": "assets/v/shake.mp4",
    "poster": "assets/c/shake.jpg",
    "duration": 3,
    "block": "Essential",
    "aspect": 2.167259786476868,
    "focus": "center 32%",
    "anchor": "center",
    "pro": false,
    "number": 91,
    "videoDuration": 5.5
  },
  {
    "id": "f02",
    "cat": "overlay",
    "zh": "气泡菜单缩放展开",
    "en": "Popover menu scale-in",
    "goalZh": "点击入口，气泡菜单放大后轻微回弹。关闭时先略微放大，再缩小淡出。",
    "goalEn": "Scale the popover past its resting size and settle. Expand slightly before shrinking away.",
    "specZh": "Scale 0 → 1.05 → .97 → 1",
    "specEn": "Scale 0 → 1.05 → .97 → 1",
    "source": "FamJoy 0.1 › 交互规范 › Leona 原片",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F02 下拉菜单 弹出菜单 气泡弹窗 popover Leona 原片 点击入口，气泡菜单放大后轻微回弹。关闭时先略微放大，再缩小淡出。 弹层菜单 Overlays 菜单展开 Menus",
    "origin": "figma",
    "video": "assets/famjoy/F02.mp4",
    "duration": 3,
    "block": "F02",
    "code": "[\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 0,\n    \"duration\": 233,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1.05\",\n    \"delay\": 0,\n    \"duration\": 233,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0.9259\",\n    \"delay\": 233,\n    \"duration\": 200,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1.05→0.97\",\n    \"delay\": 233,\n    \"duration\": 200,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0.9259→1\",\n    \"delay\": 433,\n    \"duration\": 233,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"0.97→1\",\n    \"delay\": 433,\n    \"duration\": 233,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→1.05\",\n    \"delay\": 2000,\n    \"duration\": 133,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2133,\n    \"duration\": 200,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"气泡弹窗\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1.05→0\",\n    \"delay\": 2133,\n    \"duration\": 200,\n    \"bezier\": \"0.33,0,0.67,1\"\n  }\n]",
    "params": [
      {
        "k": "入场",
        "v": "缩放与透明度按 233 / 200 / 233ms 三段联动。"
      },
      {
        "k": "退出",
        "v": "2000ms 开始放大到 1.05，2133–2333ms 缩至 0 并淡出。"
      },
      {
        "k": "复用",
        "v": "按触发控件的位置确定菜单锚点。点击外部或再次点击入口时收起。"
      }
    ],
    "scene": "overlay",
    "number": 92,
    "poster": "assets/famjoy/F02.jpg"
  },
  {
    "id": "fj-bubble-pop",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Bubble Pop · Double Bounce",
    "zh": "气泡弹窗 · 两段回弹",
    "goalEn": "a speech bubble popping in: overshoot to 1.05, dip to .97, settle at 1, then swell and fade out",
    "goalZh": "气泡弹窗弹出：先冲到 1.05 再回压 .97 落到 1，停 2 秒后放大淡出",
    "params": [
      {
        "k": "In",
        "v": "scale 0 → 1.05 · 233ms · (.33,0)(.67,1)"
      },
      {
        "k": "Dip",
        "v": "1.05 → .97 · 200ms @233"
      },
      {
        "k": "Settle",
        "v": ".97 → 1 · 233ms @433"
      },
      {
        "k": "Opacity",
        "v": "0→1 / 1→.9259 / .9259→1 同拍"
      },
      {
        "k": "Out",
        "v": "1→1.05 133ms @2000 · 淡出+缩到 0 200ms @2133"
      }
    ],
    "specEn": "scale 0→1.05 233 · .97 200 · 1 233 · out 1.05/0 200 @2133",
    "specZh": "0→1.05 233 · .97 200 · 1 233 · 退场 200 @2133",
    "source": "FamJoy › Leona › 气泡弹窗",
    "code": "b.animate([{transform:'scale(0)'},{transform:'scale(1.05)'}],{duration:233,easing:'cubic-bezier(.33,0,.67,1)',fill:'both'});\nb.animate([{transform:'scale(1.05)'},{transform:'scale(.97)'}],{duration:200,delay:233,fill:'both'});\nb.animate([{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:233,delay:433,fill:'both'});\nb.animate([{transform:'scale(1)'},{transform:'scale(1.05)'}],{duration:133,delay:2000,fill:'both'});\nb.animate([{opacity:1},{opacity:0}],{duration:200,delay:2133,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "气泡弹窗",
    "aspect": null,
    "focus": null,
    "demo": "bubblepop",
    "reuse": "high",
    "anchor": "center",
    "number": 92
  },
  {
    "id": "f03",
    "cat": "overlay",
    "zh": "大尺寸底部面板滑入",
    "en": "Tall bottom sheet slide-in",
    "goalZh": "底部面板向上滑入，遮罩先于面板稳定。关闭时面板加速滑回底部。",
    "goalEn": "Slide a tall sheet up over a dimming backdrop. Dismiss it in a shorter downward slide.",
    "specZh": "Y 812 → 0px · 400ms",
    "specEn": "Y 812 → 0px · 400ms",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F03 底部弹窗 上拉面板 抽屉 bottom sheet Figma 时间轴导出 底部面板向上滑入，遮罩先于面板稳定。关闭时面板加速滑回底部。 弹层菜单 Overlays 面板与抽屉 Sheets and drawers",
    "origin": "figma",
    "video": "assets/famjoy/F03.mp4",
    "duration": 2,
    "block": "F03",
    "code": "/* 蒙层 · 778:37376 */\nanimation: kf_778_37376_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_37376_opacity_0 { 0% { animation-timing-function: cubic-bezier(0.05, 0.7, 0.1, 1); opacity: 0; } 14.998% { opacity: 1; } 50% { animation-timing-function: cubic-bezier(0.3, 0, 1, 1); opacity: 1; } 59.982% { opacity: 0; } 100% { opacity: 0; } }\n\n/* 底部大弹窗 · 778:37377 */\ntranslate: 0px 812px; transform: var(--motion-layout-transform, translate(0px)); transform-origin: 50% 50%; animation: kf_778_37377_translate_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_37377_translate_0 { 0% { animation-timing-function: cubic-bezier(0.05, 0.7, 0.1, 1); translate: 0px 812px; } 20.003% { translate: 0px 0px; } 50% { animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15); translate: 0px 0px; } 59.982% { translate: 0px 812px; } 100% { translate: 0px 812px; } }",
    "params": [
      {
        "k": "进入",
        "v": "遮罩 300ms，面板 400ms。两者使用 (.05,.7,.1,1)。"
      },
      {
        "k": "退出",
        "v": "示例从 1000ms 开始，约 200ms 下移并撤下遮罩。"
      },
      {
        "k": "复用",
        "v": "用面板实际高度计算滑入距离，避免直接复用示例的 812px。"
      }
    ],
    "scene": "overlay",
    "number": 93,
    "poster": "assets/famjoy/F03.jpg"
  },
  {
    "id": "td-panel-reveal",
    "origin": "transitions",
    "cat": "overlay",
    "en": "Panel reveal",
    "zh": "面板展开",
    "goalEn": "Panel open / close transition",
    "goalZh": "面板打开 / 关闭过渡",
    "params": [
      {
        "k": "panel-open-dur",
        "v": "400ms"
      },
      {
        "k": "panel-close-dur",
        "v": "350ms"
      },
      {
        "k": "panel-translate-y",
        "v": "calc(187px * 0.5)"
      },
      {
        "k": "panel-blur",
        "v": "2px"
      },
      {
        "k": "panel-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Panel open / close transition",
    "specZh": "面板打开 / 关闭过渡",
    "source": "Transitions.dev › Essential › Panel reveal",
    "url": "https://transitions.dev/detail.html?t=panel-reveal",
    "code": "/* Transitions.dev — Panel reveal */\n\n/*\n  Usage:\n    <div class=\"t-panel-slide\" data-open=\"false\">\n      <!-- your panel contents -->\n    </div>\n\n  The panel slides on the Y axis, fades opacity 0 ↔ 1,\n  and cross-blurs --panel-blur ↔ 0, all on the same\n  duration / ease so a shorter travel (e.g. 50% of the\n  panel height) still reads as a full open / close.\n  Wrap it in your own container with `overflow: hidden`\n  if you want the closed state fully clipped. Set\n  --panel-translate-y to the travel distance (e.g. half\n  the panel's own height).\n*/\n\n:root {\n  --panel-open-dur: 400ms;\n  --panel-close-dur: 350ms;\n  --panel-translate-y: calc(187px * 0.5);\n  --panel-blur: 2px;\n  --panel-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-panel-slide {\n  transform: translateY(var(--panel-translate-y));\n  opacity: 0;\n  filter: blur(var(--panel-blur));\n  pointer-events: none;\n  transition:\n    transform var(--panel-close-dur) var(--panel-ease),\n    opacity   var(--panel-close-dur) var(--panel-ease),\n    filter    var(--panel-close-dur) var(--panel-ease);\n  will-change: transform, opacity, filter;\n}\n.t-panel-slide[data-open=\"true\"] {\n  transform: translateY(0);\n  opacity: 1;\n  filter: blur(0);\n  pointer-events: auto;\n  transition:\n    transform var(--panel-open-dur) var(--panel-ease),\n    opacity   var(--panel-open-dur) var(--panel-ease),\n    filter    var(--panel-open-dur) var(--panel-ease);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-panel-slide { transition: none !important; }\n}",
    "video": null,
    "duration": 0.4,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 93
  },
  {
    "id": "f04",
    "cat": "overlay",
    "zh": "底部面板弹性展开",
    "en": "Bottom sheet bounce",
    "goalZh": "短面板从底部弹出，纵向拉伸后回落。关闭时先轻微上提，再向下退出。",
    "goalEn": "Lift a compact sheet from the bottom with a vertical stretch and rebound. Nudge it upward before dismissal.",
    "specZh": "Y ↑252 ↓20 ↑8pt · Scale Y .8 → 1.04 → 1",
    "specEn": "Y ↑252 ↓20 ↑8pt · Scale Y .8 → 1.04 → 1",
    "source": "FamJoy 0.1 › 交互规范 › Leona 原片",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F04 底部弹窗 上拉弹窗 底部卡片 回弹 bottom sheet Leona 原片 短面板从底部弹出，纵向拉伸后回落。关闭时先轻微上提，再向下退出。 弹层菜单 Overlays 面板与抽屉 Sheets and drawers",
    "origin": "figma",
    "video": "assets/famjoy/F04.mp4",
    "duration": 3,
    "block": "F04",
    "code": "[\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"缩放 Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"0.8→1.04\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"252pt↑\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"20pt↓\",\n    \"delay\": 167,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"缩放 Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"1.04→1\",\n    \"delay\": 167,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"8pt↑\",\n    \"delay\": 333,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"12pt↑\",\n    \"delay\": 2000,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"缩放 Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→1.01\",\n    \"delay\": 2000,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"缩放 Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"1.01→0.8\",\n    \"delay\": 2167,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2167,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"上拉弹窗\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"252pt↓\",\n    \"delay\": 2167,\n    \"duration\": 167,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"黑色 纯色\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→0.2\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"黑色 纯色\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0.2→0\",\n    \"delay\": 2167,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  }\n]",
    "params": [
      {
        "k": "入场",
        "v": "167ms 上移，接 167ms 下落和 200ms 回正。遮罩至 20%。"
      },
      {
        "k": "退场",
        "v": "2000ms 起上提 12pt，随后 167ms 下移 252pt 并淡出。"
      },
      {
        "k": "原型",
        "v": "原稿未给出有效的目标动作，播放依据为关联录屏。"
      },
      {
        "k": "复用",
        "v": "按面板实际高度调整位移，回弹时保持底边贴合屏幕。"
      }
    ],
    "scene": "overlay",
    "number": 94,
    "poster": "assets/famjoy/F04.jpg"
  },
  {
    "id": "fj-pullup-sheet",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Pull-Up Sheet Overshoot",
    "zh": "上拉弹窗 · 过冲回弹",
    "goalEn": "a bottom sheet pulled up with a vertical squash, overshooting to 1.04 then settling in three steps",
    "goalZh": "底部弹窗被拉上来：纵向先撑到 1.04 过冲，再分三段回弹落定",
    "params": [
      {
        "k": "In",
        "v": "scaleY .8→1.04 · 167ms · Y -264 (3 段) · (.33,0)(.67,1)"
      },
      {
        "k": "Settle",
        "v": "scaleY 1.04→1 @167 167 · Y +20 @167 167 · Y -8 @333 200"
      },
      {
        "k": "Scrim",
        "v": "opacity 0→.2 · 167ms"
      },
      {
        "k": "Out",
        "v": "@2167 167ms：scaleY→.8 · Y +264 · fade"
      }
    ],
    "specEn": "scaleY .8→1.04 167 · settle 3 steps · scrim .2 · out 167",
    "specZh": "scaleY .8→1.04 167 · 三段回弹 · 遮罩 .2 · 退场 167",
    "source": "FamJoy › Leona › 上拉弹窗",
    "code": "sheet.animate([{transform:'translateY(264px) scaleY(.8)'},{transform:'translateY(0) scaleY(1.04)'}],\n  {duration:167,easing:'cubic-bezier(.17,0,.83,1)',fill:'both'});\nsheet.animate([{transform:'translateY(0) scaleY(1.04)'},{transform:'translateY(20px) scaleY(1)'}],\n  {duration:167,delay:167,easing:'cubic-bezier(.17,0,.83,1)',fill:'both'});\nsheet.animate([{transform:'translateY(20px) scaleY(1)'},{transform:'translateY(8px) scaleY(1)'}],\n  {duration:200,delay:333,easing:'cubic-bezier(.17,0,.83,1)',fill:'both'});",
    "video": "assets/v/sheet.mp4",
    "poster": "assets/c/sheet.jpg",
    "duration": null,
    "block": "上拉弹窗",
    "aspect": 2.174129353233831,
    "focus": "center 68%",
    "demo": "pullupsheet",
    "reuse": "high",
    "anchor": "center",
    "number": 94,
    "videoDuration": 2
  },
  {
    "id": "f05",
    "cat": "feedback",
    "zh": "复选框勾选与划线",
    "en": "Checkbox and strikethrough",
    "goalZh": "勾选列表项时，同步画出对勾和文字删除线，再用较浅的文字标记完成状态。",
    "goalEn": "Draw the checkmark and strikethrough together while dimming the completed item.",
    "specZh": "Scale 1 → .98 → 1 · 300ms",
    "specEn": "Scale 1 → .98 → 1 · 300ms",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F05 复选框 任务完成 打勾 删除线 勾选 checkbox Figma 时间轴导出 勾选列表项时，同步画出对勾和文字删除线，再用较浅的文字标记完成状态。 点击选择 Controls 选中切换 Selection",
    "origin": "figma",
    "video": "assets/famjoy/F05.mp4",
    "duration": 2,
    "block": "F05",
    "code": "/* 选项 · 778:67233 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 1)); transform-origin: 50% 50%; animation: kf_778_67233_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_67233_scale_0 { 0% { animation-timing-function: ease-in-out; --scale-transform: 1; } 5.01% { animation-timing-function: ease-in-out; --scale-transform: 0.98; } 10.022% { --scale-transform: 1; } 100% { --scale-transform: 1; } }\n\n/* Task and assignee · 778:70917 */\nanimation: kf_778_70917_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_70917_opacity_0 { 0% { animation-timing-function: ease; opacity: 1; } 15.021% { opacity: 0.7; } 100% { opacity: 0.7; } }\n\n/* Vector 4162 · 778:70910 */\n/* Requires pathLength=\"1\" on the SVG path element. */ stroke-dashoffset: 0; animation: kf_778_70910_path-trim_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_70910_path-trim_0 { 0% { animation-timing-function: ease; stroke-dasharray: 0 1; visibility: hidden; } 15.021% { stroke-dasharray: 1 1; visibility: visible; } 100% { stroke-dasharray: 1 1; visibility: visible; } }\n\n/* 勾选框 · 778:39628 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } --scale-transform: 0.5; transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 0.5)); transform-origin: 50% 50%; animation: kf_778_39628_opacity_0 2s linear, kf_778_39628_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_39628_opacity_0 { 0% { animation-timing-function: ease; opacity: 0; } 10.022% { opacity: 1; } 100% { opacity: 1; } } @keyframes kf_778_39628_scale_0 { 0% { --scale-transform: 0.5; } 1.667% { --scale-transform: 0.624016; } 3.333% { --scale-transform: 0.824934; } 5% { --scale-transform: 0.967761; } 6.667% { --scale-transform: 1.030484; } 8.333% { --scale-transform: 1.039241; } 10% { --scale-transform: 1.02574; } 11.667% { --scale-transform: 1.01026; } 13.333% { --scale-transform: 1.000615; } 15% { --scale-transform: 0.997036; } 16.667% { --scale-transform: 0.99702; } 18.333% { --scale-transform: 0.998298; } 20% { --scale-transform: 0.999443; } 21.666% { --scale-transform: 1.000072; } 23.333% { --scale-transform: 1.000258; } 25% { --scale-transform: 1; } 100% { --scale-transform: 1; } }\n\n/* 勾号 · 778:39630 */\n/* Requires pathLength=\"1\" on the SVG path element. */ stroke-dashoffset: 0; animation: kf_778_39630_path-trim_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_39630_path-trim_0 { 0% { animation-timing-function: ease; stroke-dasharray: 0 1; visibility: hidden; } 15.021% { stroke-dasharray: 1 1; visibility: visible; } 100% { stroke-dasharray: 1 1; visibility: visible; } }",
    "params": [
      {
        "k": "选项",
        "v": "前 200ms 先压缩后还原，文字 300ms 降至 70%。"
      },
      {
        "k": "完成态",
        "v": "框从 0.5 放大，约 1.039 后回稳。对号与删除线在 300ms 内画完。"
      },
      {
        "k": "复用",
        "v": "只在勾选代表完成时加入删除线。取消勾选时同步还原文字。"
      }
    ],
    "scene": "control",
    "number": 95,
    "poster": "assets/famjoy/F05.jpg"
  },
  {
    "id": "f06",
    "cat": "overlay",
    "zh": "顶部轻提示滑入",
    "en": "Top toast slide-in",
    "goalZh": "轻提示从顶部向下滑入并渐显，短暂停留后向上滑出并淡去。",
    "goalEn": "Slide a toast down from the top and fade it in. After a short hold, reverse the motion.",
    "specZh": "Y −24 → 0px · 250ms · 停留约 4s",
    "specEn": "Y −24 → 0px · 250ms · 停留约 4s",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F06 顶部提示 Toast 轻提示 消息提示 横幅 Figma 时间轴导出 轻提示从顶部向下滑入并渐显，短暂停留后向上滑出并淡去。 反馈引导 Feedback 提示引导 Hints and guides",
    "origin": "figma",
    "video": "assets/famjoy/F06.mp4",
    "duration": 5,
    "block": "F06",
    "code": "/* toast居中提示 · 778:34122 */\n@property --translateY-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } --translateY-transform: -24px; transform: var(--motion-layout-transform, translate(0px)) translateY(var(--translateY-transform, -24px)); transform-origin: 50% 50%; animation: kf_778_34122_opacity_0 5s linear, kf_778_34122_translateY_0 5s linear; animation-iteration-count: infinite; @keyframes kf_778_34122_opacity_0 { 0% { animation-timing-function: ease; opacity: 0; } 3.009% { opacity: 1; } 85.001% { animation-timing-function: ease-in; opacity: 1; } 89.001% { opacity: 0; } 100% { opacity: 0; } } @keyframes kf_778_34122_translateY_0 { 0% { animation-timing-function: ease; --translateY-transform: -24px; } 5.005% { --translateY-transform: 0px; } 85.001% { animation-timing-function: ease-in; --translateY-transform: 0px; } 89.001% { --translateY-transform: -24px; } 100% { --translateY-transform: -24px; } }",
    "params": [
      {
        "k": "进入",
        "v": "透明度 0→1 约 150ms，Y −24→0px 约 250ms。"
      },
      {
        "k": "退出",
        "v": "示例在 4250–4450ms 淡出并向上移回。"
      },
      {
        "k": "复用",
        "v": "停留时长按文案长度和操作需求调整，顶部位置避开安全区。"
      }
    ],
    "scene": "feedback",
    "number": 96,
    "poster": "assets/famjoy/F06.jpg"
  },
  {
    "id": "td-toast-open-close",
    "origin": "transitions",
    "cat": "overlay",
    "en": "Toast open/close",
    "zh": "浮动提示弹出与收起",
    "goalEn": "Rises in with fade, blur and scale",
    "goalZh": "上升出现，带淡入、模糊与缩放",
    "params": [
      {
        "k": "toast-open",
        "v": "350ms"
      },
      {
        "k": "toast-close",
        "v": "250ms"
      },
      {
        "k": "toast-distance",
        "v": "16px"
      },
      {
        "k": "toast-blur",
        "v": "2px"
      },
      {
        "k": "toast-scale",
        "v": "0.97"
      },
      {
        "k": "toast-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Rises in with fade, blur and scale",
    "specZh": "上升出现，带淡入、模糊与缩放",
    "source": "Transitions.dev › Essential › Toast open/close",
    "url": "https://transitions.dev/detail.html?t=toast-open-close",
    "code": "/* Transitions.dev — Toast open / close */\n\n/*\n  Usage:\n    <div class=\"t-toast\" data-open=\"false\"> … </div>\n\n  Toggle `.is-open` on the toast. It rises from below with a\n  fade + cross-blur + slight scale; opening uses the slower\n  open clock, the resting (closed) transition uses the faster\n  close clock, so a single class gives the open/close asymmetry.\n*/\n\n:root {\n  --toast-open: 350ms;\n  --toast-close: 250ms;\n  --toast-distance: 16px;\n  --toast-blur: 2px;\n  --toast-scale: 0.97;\n  --toast-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-toast {\n  opacity: 0;\n  transform: translateY(var(--toast-distance)) scale(var(--toast-scale));\n  filter: blur(var(--toast-blur));\n  will-change: transform, opacity, filter;\n  transition:\n    opacity var(--toast-close) var(--toast-ease),\n    transform var(--toast-close) var(--toast-ease),\n    filter var(--toast-close) var(--toast-ease);\n}\n.t-toast.is-open {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  filter: blur(0);\n  transition:\n    opacity var(--toast-open) var(--toast-ease),\n    transform var(--toast-open) var(--toast-ease),\n    filter var(--toast-open) var(--toast-ease);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-toast { transition: none !important; }\n}",
    "video": null,
    "duration": 0.35,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 96
  },
  {
    "id": "f07",
    "cat": "card",
    "zh": "单选卡片切换",
    "en": "Single-select card transition",
    "goalZh": "按下时卡片轻微缩小，原卡片的选中样式淡出，新卡片同步显示选中样式。",
    "goalEn": "Compress the pressed card and crossfade selection from the previous card to the new one.",
    "specZh": "Scale .98 · 200ms",
    "specEn": "Scale .98 · 200ms",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F07 单选切换 选项卡片 单选框 radio Figma 时间轴导出 按下时卡片轻微缩小，原卡片的选中样式淡出，新卡片同步显示选中样式。 点击选择 Controls 选中切换 Selection",
    "origin": "figma",
    "video": "assets/famjoy/F07.mp4",
    "duration": 2,
    "block": "F07",
    "code": "/* 选项一 · 778:55494 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 1)); transform-origin: 50% 50%; animation: kf_778_55494_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_55494_scale_0 { 0% { --scale-transform: 1; } 39.976% { animation-timing-function: ease-in-out; --scale-transform: 1; } 44.985% { animation-timing-function: ease-in-out; --scale-transform: 0.98; } 49.973% { --scale-transform: 1; } 100% { --scale-transform: 1; } }\n\n/* 选中样式 · 778:55488 */\nanimation: kf_778_55488_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_55488_opacity_0 { 0% { opacity: 1; } 5.009% { opacity: 0; } 39.976% { opacity: 0; } 49.973% { opacity: 1; } 100% { opacity: 1; } }\n\n/* 选项二 · 778:55432 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 1)); transform-origin: 50% 50%; animation: kf_778_55432_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_55432_scale_0 { 0% { animation-timing-function: ease-in-out; --scale-transform: 1; } 5.009% { animation-timing-function: ease-in-out; --scale-transform: 0.98; } 9.997% { --scale-transform: 1; } 100% { --scale-transform: 1; } }\n\n/* 选中样式 · 778:55422 */\nanimation: kf_778_55422_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_55422_opacity_0 { 0% { opacity: 0; } 9.997% { opacity: 1; } 39.976% { animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1); opacity: 1; } 44.985% { opacity: 0; } 100% { opacity: 0; } }",
    "params": [
      {
        "k": "时序",
        "v": "旧选中样式约 100ms 淡出，新样式约 200ms 显现。"
      },
      {
        "k": "反向",
        "v": "约 800ms 开始演示反向切换，第二次动作不应由定时器自动触发。"
      },
      {
        "k": "复用",
        "v": "按下只提供缩放反馈，确认选择后再切换状态。始终保留唯一选中项。"
      }
    ],
    "scene": "control",
    "number": 97,
    "poster": "assets/famjoy/F07.jpg"
  },
  {
    "id": "f08",
    "cat": "overlay",
    "zh": "悬浮按钮展开菜单",
    "en": "Floating action menu expansion",
    "goalZh": "点击悬浮按钮，加号旋转成关闭图标，多个菜单项依次弹出。再次点击时收回。",
    "goalEn": "Rotate the plus into a close icon and reveal the actions in sequence. Tap again to collapse.",
    "specZh": "0 / 67 / 133 / 200ms · Scale 1 → 3.2 → 3",
    "specEn": "0 / 67 / 133 / 200ms · Scale 1 → 3.2 → 3",
    "source": "FamJoy 0.1 › 交互规范 › Leona 原片",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F08 FAB 浮动操作按钮 悬浮菜单 快捷菜单 错峰展开 Leona 原片 点击悬浮按钮，加号旋转成关闭图标，多个菜单项依次弹出。再次点击时收回。 弹层菜单 Overlays 菜单展开 Menus",
    "origin": "figma",
    "video": "assets/famjoy/F08.mp4",
    "duration": 4,
    "block": "F08",
    "code": "[\n  {\n    \"layer\": \"黑圆十字\",\n    \"property\": \"Angle\",\n    \"anchor\": \"中心\",\n    \"value\": \"-45→15\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"黑圆十字\",\n    \"property\": \"Angle\",\n    \"anchor\": \"中心\",\n    \"value\": \"15→0\",\n    \"delay\": 167,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"黑圆十字\",\n    \"property\": \"Angle\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→-60\",\n    \"delay\": 2000,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"黑圆十字\",\n    \"property\": \"Angle\",\n    \"anchor\": \"中心\",\n    \"value\": \"-60→-45\",\n    \"delay\": 2167,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→3.2\",\n    \"delay\": 200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"76pt←\",\n    \"delay\": 200,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"324pt↑\",\n    \"delay\": 200,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→3\",\n    \"delay\": 467,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↓\",\n    \"delay\": 467,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3→3.2\",\n    \"delay\": 2000,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↑\",\n    \"delay\": 2000,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"76pt→\",\n    \"delay\": 2200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"324pt↓\",\n    \"delay\": 2200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"other\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→1\",\n    \"delay\": 2200,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→3.2\",\n    \"delay\": 133,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 133,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"100pt←\",\n    \"delay\": 133,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"542pt↑\",\n    \"delay\": 133,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→3\",\n    \"delay\": 400,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↓\",\n    \"delay\": 400,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3→3.2\",\n    \"delay\": 2033,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↑\",\n    \"delay\": 2033,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"100pt→\",\n    \"delay\": 2233,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"542pt↓\",\n    \"delay\": 2233,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2233,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"holiday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→1\",\n    \"delay\": 2233,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→3.2\",\n    \"delay\": 67,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 67,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"158pt←\",\n    \"delay\": 67,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"764pt↑\",\n    \"delay\": 67,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→3\",\n    \"delay\": 333,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↓\",\n    \"delay\": 333,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3→3.2\",\n    \"delay\": 2067,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↑\",\n    \"delay\": 2067,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"158pt→\",\n    \"delay\": 2267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"764pt↓\",\n    \"delay\": 2267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"anniversary\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→1\",\n    \"delay\": 2267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→3.2\",\n    \"delay\": 0,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→1\",\n    \"delay\": 0,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"114pt←\",\n    \"delay\": 0,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"982pt↑\",\n    \"delay\": 0,\n    \"duration\": 267,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→3\",\n    \"delay\": 267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↓\",\n    \"delay\": 267,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3→3.2\",\n    \"delay\": 2100,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"58pt↑\",\n    \"delay\": 2100,\n    \"duration\": 200,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"X\",\n    \"anchor\": \"中心\",\n    \"value\": \"114pt→\",\n    \"delay\": 2300,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Y\",\n    \"anchor\": \"中心\",\n    \"value\": \"982pt↓\",\n    \"delay\": 2300,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.67,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"1→0\",\n    \"delay\": 2300,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"birthday\",\n    \"property\": \"Scale\",\n    \"anchor\": \"中心\",\n    \"value\": \"3.2→1\",\n    \"delay\": 2300,\n    \"duration\": 267,\n    \"bezier\": \"0.17,0,0.83,1\"\n  },\n  {\n    \"layer\": \"页面模糊\",\n    \"property\": \"模糊度\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→90\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"页面模糊\",\n    \"property\": \"模糊度\",\n    \"anchor\": \"中心\",\n    \"value\": \"90→0\",\n    \"delay\": 2400,\n    \"duration\": 167,\n    \"bezier\": \"0.33,0,0.67,1\"\n  },\n  {\n    \"layer\": \"黑色 纯色 2 Copy\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0→0.07\",\n    \"delay\": 0,\n    \"duration\": 167,\n    \"bezier\": \"0,0,1,1\"\n  },\n  {\n    \"layer\": \"黑色 纯色 2 Copy\",\n    \"property\": \"Opacity\",\n    \"anchor\": \"中心\",\n    \"value\": \"0.07→0\",\n    \"delay\": 2400,\n    \"duration\": 167,\n    \"bezier\": \"0,0,1,1\"\n  }\n]",
    "params": [
      {
        "k": "图标",
        "v": "−45°→15°→0°，回收时 0°→−60°→−45°。"
      },
      {
        "k": "选项",
        "v": "各自按原标注位移，回落 58pt。回收起点依次为 2000、2033、2067、2100ms。"
      },
      {
        "k": "背景",
        "v": "模糊 0→90，蒙层至 .07。标注值基于源工程。"
      },
      {
        "k": "复用",
        "v": "按菜单项数量安排错开时间，收起后隐藏选项并禁用点击。"
      }
    ],
    "scene": "overlay",
    "number": 98,
    "poster": "assets/famjoy/F08.jpg"
  },
  {
    "id": "cz-entry-expand",
    "origin": "dingtalk",
    "cat": "overlay",
    "en": "Right-side shortcut rail",
    "zh": "右侧快捷菜单展开",
    "goalEn": "Press the circular trigger on the right to reveal four stacked shortcuts.",
    "goalZh": "右侧圆形入口按下回弹，竖排菜单向下展开，四个图标依次出现",
    "params": [
      {
        "k": "Entry",
        "v": "Scale 1→0.8 · 200ms · then 0.8→1 · 300ms linear"
      },
      {
        "k": "Panel",
        "v": "Height 0→1 · 400ms · @500"
      },
      {
        "k": "Icons",
        "v": "Opacity 0→1 · 200ms · @500, +5ms each"
      },
      {
        "k": "复用",
        "v": "菜单高度随选项数量变化，收起后移除隐藏选项的点击区域。"
      }
    ],
    "specEn": "pull 200 · release 300 · panel 400 @500 · icons +5ms",
    "specZh": "压下 200 · 回弹 300 · 面板 400 @500 · 图标逐个 +5ms",
    "source": "Catzy › 交互文档 › 首页按钮优化",
    "code": "entry.animate([{transform:'scale(1)'},{transform:'scale(.8)'},{transform:'scale(1)'}],\n  {duration:500, easing:'cubic-bezier(.25,.1,.25,1)', fill:'both'});\nrail.animate({clipPath:['inset(0 0 100% round 19px)','inset(0 round 19px)']},{duration:400,delay:500,fill:'both'});\nicons.forEach((el,i)=>el.animate({opacity:[0,1]},{duration:200,delay:500+i*5,fill:'both'}));",
    "video": "assets/v/cz-entry-expand.mp4",
    "poster": null,
    "duration": null,
    "block": "展开",
    "aspect": null,
    "focus": null,
    "demo": "entry",
    "reuse": "high",
    "family": "press",
    "anchor": "bottom",
    "number": 98,
    "aliases": "弹层菜单 Overlays 菜单展开 Menus 悬浮菜单逐项展开 Staggered floating menu"
  },
  {
    "id": "td-dropdown-menu-morph",
    "origin": "transitions",
    "cat": "overlay",
    "en": "Dropdown menu morph",
    "zh": "下拉菜单变形",
    "goalEn": "Button morphs into a menu surface",
    "goalZh": "按钮变形为菜单面板",
    "params": [
      {
        "k": "morph-open-dur",
        "v": "350ms"
      },
      {
        "k": "morph-close-dur",
        "v": "250ms"
      },
      {
        "k": "morph-ease",
        "v": "cubic-bezier(0.34, 1.25, 0.64, 1)"
      },
      {
        "k": "morph-close-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "morph-r-closed",
        "v": "40px"
      },
      {
        "k": "morph-r-open",
        "v": "20px"
      },
      {
        "k": "morph-fade-dur",
        "v": "200ms"
      },
      {
        "k": "morph-slide",
        "v": "40px"
      },
      {
        "k": "morph-rotate",
        "v": "45deg"
      },
      {
        "k": "morph-scale",
        "v": "0.97"
      },
      {
        "k": "morph-blur",
        "v": "2px"
      }
    ],
    "specEn": "Button morphs into a menu surface",
    "specZh": "按钮变形为菜单面板",
    "source": "Transitions.dev › Essential › Dropdown menu morph",
    "url": "https://transitions.dev/detail.html?t=dropdown-menu-morph",
    "code": "/* Transitions.dev — Plus to menu morph */\n\n/*\n  Usage:\n    <div class=\"t-morph\" data-open=\"false\">\n      <div class=\"t-morph-menu\"> … menu items … </div>\n      <button class=\"t-morph-plus\" aria-expanded=\"false\">+</button>\n    </div>\n\n  Toggle `data-open` on the container (and `aria-expanded`\n  on the button). CSS animates the surface size + corner\n  radius and cross-fades the plus ↔ menu. Wrap the morph in\n  a relatively-positioned anchor sized to the OPEN footprint\n  if you want it to grow out of a fixed corner.\n*/\n\n:root {\n  --morph-open-dur: 350ms;\n  --morph-close-dur: 250ms;\n  --morph-ease: cubic-bezier(0.34, 1.25, 0.64, 1);\n  --morph-close-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --morph-r-closed: 40px;\n  --morph-r-open: 20px;\n  --morph-fade-dur: 200ms;\n  --morph-slide: 40px;\n  --morph-rotate: 45deg;\n  --morph-scale: 0.97;\n  --morph-blur: 2px;\n}\n\n/* Closed: a small circular button. Open: a rounded panel.\n   Width/height/border-radius animate; the open state uses a\n   bouncier ease than the close. */\n.t-morph {\n  position: relative;\n  width: 40px;\n  height: 40px;\n  border-radius: var(--morph-r-closed);\n  overflow: hidden;\n  transition:\n    width var(--morph-close-dur) var(--morph-close-ease),\n    height var(--morph-close-dur) var(--morph-close-ease),\n    border-radius var(--morph-close-dur) var(--morph-close-ease);\n}\n.t-morph[data-open=\"true\"] {\n  width: 183px;\n  height: 172px;\n  border-radius: var(--morph-r-open);\n  transition:\n    width var(--morph-open-dur) var(--morph-ease),\n    height var(--morph-open-dur) var(--morph-ease),\n    border-radius var(--morph-open-dur) var(--morph-ease);\n}\n/* Plus fades + slides out and the icon rotates into an ×. */\n.t-morph-plus {\n  position: absolute;\n  inset: auto 0 0 auto;\n  width: 40px; height: 40px;\n  display: grid; place-items: center;\n  border: 0; background: transparent; cursor: pointer;\n  transition:\n    opacity var(--morph-fade-dur) var(--morph-close-ease),\n    transform var(--morph-open-dur) var(--morph-close-ease),\n    filter var(--morph-fade-dur) var(--morph-close-ease);\n}\n.t-morph-plus svg {\n  transition: transform var(--morph-open-dur) var(--morph-close-ease);\n}\n.t-morph[data-open=\"true\"] .t-morph-plus {\n  opacity: 0;\n  transform: translateX(calc(-1 * var(--morph-slide)));\n  filter: blur(var(--morph-blur));\n  pointer-events: none;\n}\n.t-morph[data-open=\"true\"] .t-morph-plus svg {\n  transform: scale(var(--morph-scale)) rotate(var(--morph-rotate));\n}\n/* Menu starts slid in + scaled + blurred; reveals on open. */\n.t-morph-menu {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  transform: translateX(var(--morph-slide)) scale(var(--morph-scale));\n  filter: blur(var(--morph-blur));\n  pointer-events: none;\n  transition:\n    opacity var(--morph-fade-dur) var(--morph-close-ease),\n    transform var(--morph-open-dur) var(--morph-close-ease),\n    filter var(--morph-fade-dur) var(--morph-close-ease);\n}\n.t-morph[data-open=\"true\"] .t-morph-menu {\n  opacity: 1;\n  transform: translateX(0) scale(1);\n  filter: blur(0);\n  pointer-events: auto;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-morph, .t-morph-plus, .t-morph-menu { transition: none !important; }\n}",
    "video": null,
    "duration": 0.35,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 98
  },
  {
    "id": "f09",
    "cat": "overlay",
    "zh": "居中弹窗缩放渐显",
    "en": "Centered dialog scale and fade",
    "goalZh": "遮罩先淡入，弹窗从中心放大并渐显，轻微回弹后稳定。关闭时两者一起淡出。",
    "goalEn": "Dim the background first, then scale and fade the dialog in with a slight bounce. Fade both out together.",
    "specZh": "100ms 延迟 · Scale .8 → 1",
    "specEn": "100ms 延迟 · Scale .8 → 1",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F09 模态弹窗 居中弹出 确认弹窗 弹性缩放 modal Figma 时间轴导出 遮罩先淡入，弹窗从中心放大并渐显，轻微回弹后稳定。关闭时两者一起淡出。 弹层菜单 Overlays 居中弹窗 Dialogs",
    "origin": "figma",
    "video": "assets/famjoy/F09.mp4",
    "duration": 2,
    "block": "F09",
    "code": "/* 蒙层 · 1018:42907 */\nanimation: kf_1018_42907_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_1018_42907_opacity_0 { 0% { animation-timing-function: ease; opacity: 0; } 15.011% { opacity: 1; } 70.021% { animation-timing-function: ease-in; opacity: 1; } 77.506% { opacity: 0; } 100% { opacity: 0; } }\n\n/* 居中弹窗 · 1018:42908 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } --scale-transform: 0.8; transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 0.8)); transform-origin: 50% 50%; animation: kf_1018_42908_opacity_0 2s linear, kf_1018_42908_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_1018_42908_opacity_0 { 0% { opacity: 0; } 5.019% { animation-timing-function: ease; opacity: 0; } 15.011% { opacity: 1; } 70.021% { animation-timing-function: ease-in; opacity: 1; } 77.506% { opacity: 0; } 100% { opacity: 0; } } @keyframes kf_1018_42908_scale_0 { 0% { --scale-transform: 0.8; } 5.019% { --scale-transform: 0.8; } 6.667% { --scale-transform: 0.826293; } 8.333% { --scale-transform: 0.883072; } 10% { --scale-transform: 0.942742; } 11.667% { --scale-transform: 0.98945; } 13.333% { --scale-transform: 1.017656; } 15% { --scale-transform: 1.028831; } 15.011% { --scale-transform: 1.028858; } 16.667% { --scale-transform: 1.027935; } 18.333% { --scale-transform: 1.020632; } 20% { --scale-transform: 1.011594; } 21.666% { --scale-transform: 1.003807; } 23.333% { --scale-transform: 0.998605; } 25% { --scale-transform: 0.99609; } 26.666% { --scale-transform: 0.995663; } 28.333% { --scale-transform: 0.996486; } 30% { --scale-transform: 0.997795; } 31.666% { --scale-transform: 0.99905; } 33.333% { --scale-transform: 0.999971; } 35% { --scale-transform: 1.000483; } 40% { --scale-transform: 1.000647; } 41.666% { --scale-transform: 1.000205; } 43.333% { --scale-transform: 1.000048; } 100% { --scale-transform: 0.99995; } }",
    "params": [
      {
        "k": "进入",
        "v": "遮罩 300ms。弹窗从约 100ms 开始，200ms 渐显并弹性放大。"
      },
      {
        "k": "退出",
        "v": "约 1400–1550ms 淡出遮罩与弹窗。"
      },
      {
        "k": "复用",
        "v": "以弹窗中心为缩放锚点，遮罩覆盖可操作区域，关闭时恢复原页面焦点。"
      }
    ],
    "scene": "overlay",
    "number": 99,
    "poster": "assets/famjoy/F09.jpg"
  },
  {
    "id": "f10",
    "cat": "switch",
    "zh": "指示器与内容横滑联动",
    "en": "Synchronized indicator and page slide",
    "goalZh": "切换相邻选项时，指示器移到新选项下方，内容同步横向切换一屏。",
    "goalEn": "Move the indicator to the adjacent option while the content slides by one page.",
    "specZh": "指示器 1 格 · 内容 1 屏 · 300ms",
    "specEn": "指示器 1 格 · 内容 1 屏 · 300ms",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F10 标签切换 分页指示器 横向切换 Tab 联动 Figma 时间轴导出 切换相邻选项时，指示器移到新选项下方，内容同步横向切换一屏。 页面转场 Transitions 滑动翻页 Paging slide 横向滑切 分段按钮 横向翻页 页面转场 Transitions 滑动翻页 Paging",
    "origin": "figma",
    "video": "assets/famjoy/F10.mp4",
    "duration": 2,
    "block": "F10",
    "code": "/* Tue 25 · 778:43739 */\n@property --translateX-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateX(var(--translateX-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_43739_translateX_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_43739_translateX_0 { 0% { animation-timing-function: ease; --translateX-transform: 0px; } 15% { --translateX-transform: 53px; } 49.983% { animation-timing-function: ease-in-out; --translateX-transform: 53px; } 65.002% { --translateX-transform: 0px; } 100% { --translateX-transform: 0px; } }\n\n/* Tue 27 · 778:43736 */\n@property --translateX-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateX(var(--translateX-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_43736_translateX_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_43736_translateX_0 { 0% { animation-timing-function: ease; --translateX-transform: 0px; } 15% { --translateX-transform: 53px; } 49.983% { animation-timing-function: ease-in-out; --translateX-transform: 53px; } 65.002% { --translateX-transform: 0px; } 100% { --translateX-transform: 0px; } }\n\n/* Group 2147227568 · 778:42780 */\n@property --translateX-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateX(var(--translateX-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_42780_translateX_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_42780_translateX_0 { 0% { animation-timing-function: ease; --translateX-transform: 0px; } 15% { --translateX-transform: -402px; } 49.983% { animation-timing-function: ease; --translateX-transform: -402px; } 65.002% { --translateX-transform: 0px; } 100% { --translateX-transform: 0px; } }\n\n/* Group 2147227569 · 778:42935 */\n@property --translateX-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } --translateX-transform: 402px; transform: var(--motion-layout-transform, translate(0px)) translateX(var(--translateX-transform, 402px)); transform-origin: 50% 50%; animation: kf_778_42935_translateX_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_42935_translateX_0 { 0% { animation-timing-function: ease; --translateX-transform: 402px; } 15% { --translateX-transform: 0px; } 49.983% { animation-timing-function: ease; --translateX-transform: 0px; } 65.002% { --translateX-transform: 402px; } 100% { --translateX-transform: 402px; } }",
    "params": [
      {
        "k": "前进",
        "v": "示例中指示器 X +53px，旧列表 0→−402px，新列表 402→0px。"
      },
      {
        "k": "返回",
        "v": "1000–1300ms 演示反向。指示器与列表起止同步，曲线可不同。"
      },
      {
        "k": "复用",
        "v": "指示器位移取两个选项中心的距离，页面位移取容器宽度。两者同时结束。"
      },
      {
        "k": "分段联动备选",
        "v": "指示器和内容同步横移 300ms，或使用张力 200、摩擦 23 的弹簧。"
      }
    ],
    "scene": "navigation",
    "number": 100,
    "poster": "assets/famjoy/F10.jpg"
  },
  {
    "id": "f11",
    "cat": "list",
    "zh": "列表插入与让位",
    "en": "List insertion and reflow",
    "goalZh": "新增条目时，后续条目先下移留出空间，新条目随后放大并淡入。",
    "goalEn": "Shift following rows down, then scale and fade the new row into the gap.",
    "specZh": "Y +92px · 220ms · 50ms 错开",
    "specEn": "Y +92px · 220ms · 50ms 错开",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F11 列表新增 列表让位 插入列表项 列表重排 Figma 时间轴导出 新增条目时，后续条目先下移留出空间，新条目随后放大并淡入。 内容呈现 Content 列表与卡片 Lists and cards",
    "origin": "figma",
    "video": "assets/famjoy/F11.mp4",
    "duration": 2,
    "block": "F11",
    "code": "/* Pick up groceries · 778:44044 */\n@property --translateY-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateY(var(--translateY-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_44044_translateY_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_44044_translateY_0 { 0% { animation-timing-function: ease; --translateY-transform: 0px; } 11% { --translateY-transform: 92px; } 100% { --translateY-transform: 92px; } }\n\n/* Pick up groceries · 778:44045 */\n@property --translateY-transform { syntax: '<length>'; initial-value: 0px; inherits: false; } transform: var(--motion-layout-transform, translate(0px)) translateY(var(--translateY-transform, 0px)); transform-origin: 50% 50%; animation: kf_778_44045_translateY_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_44045_translateY_0 { 0% { animation-timing-function: ease; --translateY-transform: 0px; } 11% { --translateY-transform: 92px; } 100% { --translateY-transform: 92px; } }\n\n/* Pick up groceries · 778:44046 */\n@property --scale-transform { syntax: '<number>'; initial-value: 1; inherits: false; } --scale-transform: 0.4; transform: var(--motion-layout-transform, translate(0px)) scale(var(--scale-transform, 0.4)); transform-origin: 50% 0%; animation: kf_778_44046_opacity_0 2s linear, kf_778_44046_scale_0 2s linear; animation-iteration-count: infinite; @keyframes kf_778_44046_opacity_0 { 0% { opacity: 0; } 2.478% { animation-timing-function: ease-out; opacity: 0; } 13.478% { opacity: 1; } 100% { opacity: 1; } } @keyframes kf_778_44046_scale_0 { 0% { --scale-transform: 0.4; } 2.478% { --scale-transform: 0.4; } 3.333% { --scale-transform: 0.42562; } 5% { --scale-transform: 0.562038; } 6.667% { --scale-transform: 0.722515; } 8.333% { --scale-transform: 0.853896; } 10% { --scale-transform: 0.941882; } 11.667% { --scale-transform: 0.991214; } 13.333% { --scale-transform: 1.013127; } 15% { --scale-transform: 1.018748; } 16.667% { --scale-transform: 1.016477; } 18.333% { --scale-transform: 1.011587; } 20% { --scale-transform: 1.006828; } 21.666% { --scale-transform: 1.00327; } 23.333% { --scale-transform: 1.001053; } 23.478% { --scale-transform: 1.000916; } 25% { --scale-transform: 0.999909; } 26.666% { --scale-transform: 0.999472; } 30% { --scale-transform: 0.999424; } 31.666% { --scale-transform: 1; } 100% { --scale-transform: 1; } }",
    "params": [
      {
        "k": "原条目",
        "v": "0–220ms 下移 92px。"
      },
      {
        "k": "新条目",
        "v": "约 50ms 起从 .4 放大，220ms 内淡入，缩放随后回稳。"
      },
      {
        "k": "原型",
        "v": "原稿标有点击，目标动作未能解析。以时间轴演示为准。"
      },
      {
        "k": "复用",
        "v": "让位距离取新增条目的实测高度与间距之和，只移动插入点之后的条目。"
      }
    ],
    "scene": "content",
    "number": 101,
    "poster": "assets/famjoy/F11.jpg"
  },
  {
    "id": "f14",
    "cat": "page",
    "zh": "页面视差推入与返回",
    "en": "Page push and pop with parallax",
    "goalZh": "子页面从右侧推入，父页面向左小幅移动并变暗。返回时两页沿原路径复位。",
    "goalEn": "Push the child page in from the right while the parent shifts left and dims. Reverse both movements on return.",
    "specZh": "前进 400ms · 返回 280ms",
    "specEn": "前进 400ms · 返回 280ms",
    "source": "FamJoy 0.1 › 交互规范 › Figma 时间轴导出",
    "aliases": "SKILLS Figma FamJoy 0.1 交互规范 F14 页面转场 层级导航 侧滑返回 push pop Figma 时间轴导出 子页面从右侧推入，父页面向左小幅移动并变暗。返回时两页沿原路径复位。 页面转场 Transitions 页面进退 Page navigation",
    "origin": "figma",
    "video": "assets/famjoy/F14.mp4",
    "duration": 2,
    "block": "F14",
    "code": "/* 页面1 · 1212:56496 */\ntransform: var(--motion-layout-transform, translate(0px)); transform-origin: 50% 50%; animation: kf_1212_56496_translate_0 2s linear; animation-iteration-count: infinite; @keyframes kf_1212_56496_translate_0 { 0% { translate: 0px 0px; } 10.016% { animation-timing-function: ease-in-out; translate: 0px 0px; } 20.025% { translate: -50px 0px; } 71.011% { animation-timing-function: ease; translate: -50px 0px; } 85.019% { translate: 0px 0px; } 100% { translate: 0px 0px; } }\n\n/* Rectangle 42298 · 1212:56497 */\nanimation: kf_1212_56497_opacity_0 2s linear; animation-iteration-count: infinite; @keyframes kf_1212_56497_opacity_0 { 0% { opacity: 0; } 10.016% { animation-timing-function: ease; opacity: 0; } 20.025% { opacity: 1; } 76.02% { animation-timing-function: ease; opacity: 1; } 85.019% { opacity: 0; } 100% { opacity: 0; } }\n\n/* 页面2 · 1212:55878 */\ntransform: var(--motion-layout-transform, translate(0px)); transform-origin: 50% 50%; animation: kf_1212_55878_translate_0 2s linear; animation-iteration-count: infinite; @keyframes kf_1212_55878_translate_0 { 0% { translate: 0px 0px; } 10.016% { animation-timing-function: ease; translate: 0px 0px; } 29.979% { translate: -401px 0px; } 71.011% { animation-timing-function: ease; translate: -401px 0px; } 85.019% { translate: 0px 0px; } 100% { translate: 0px 0px; } }",
    "params": [
      {
        "k": "前进",
        "v": "约 200ms 起旧页 200ms 左移 50px，遮罩渐显。新页 400ms 左移 401px。"
      },
      {
        "k": "返回",
        "v": "约 1420–1700ms 双页回位，1520ms 起遮罩退出。"
      },
      {
        "k": "复用",
        "v": "子页移动一个容器宽度，父页只移动一小段。返回时同步恢复父页亮度。"
      }
    ],
    "scene": "navigation",
    "number": 102,
    "poster": "assets/famjoy/F14.jpg"
  },
  {
    "id": "td-page-side-by-side",
    "origin": "transitions",
    "cat": "page",
    "en": "Page side-by-side",
    "zh": "页面并排切换",
    "goalEn": "Forward / back page transition",
    "goalZh": "前进 / 后退页面过渡",
    "params": [
      {
        "k": "page-slide-dur",
        "v": "250ms"
      },
      {
        "k": "page-fade-dur",
        "v": "250ms"
      },
      {
        "k": "page-slide-distance",
        "v": "8px"
      },
      {
        "k": "page-blur",
        "v": "3px"
      },
      {
        "k": "page-stagger",
        "v": "0ms"
      },
      {
        "k": "page-exit-enabled",
        "v": "1"
      },
      {
        "k": "page-slide-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "page-fade-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    ],
    "specEn": "Forward / back page transition",
    "specZh": "前进 / 后退页面过渡",
    "source": "Transitions.dev › Essential › Page side-by-side",
    "url": "https://transitions.dev/detail.html?t=page-side-by-side",
    "code": "/* Transitions.dev — Page side-by-side */\n\n/*\n  Usage:\n    <div class=\"t-page-slide\" data-page=\"1\">\n      <section class=\"t-page\" data-page-id=\"1\">…</section>\n      <section class=\"t-page\" data-page-id=\"2\">…</section>\n    </div>\n\n  State: set data-page=\"1\" or \"2\" on .t-page-slide.\n  Page 1 exits to the left, page 2 exits to the right.\n  --page-exit-enabled (0/1) disables the outgoing slide.\n*/\n\n:root {\n  --page-slide-dur: 250ms;\n  --page-fade-dur: 250ms;\n  --page-slide-distance: 8px;\n  --page-blur: 3px;\n  --page-stagger: 0ms;\n  --page-exit-enabled: 1;\n  --page-slide-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --page-fade-ease: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.t-page-slide {\n  position: relative;\n}\n.t-page-slide .t-page[data-page-id=\"1\"] {\n  --t-page-from-x: calc(var(--page-slide-distance) * -1);\n}\n.t-page-slide .t-page[data-page-id=\"2\"] {\n  --t-page-from-x: var(--page-slide-distance);\n}\n.t-page-slide .t-page {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  pointer-events: none;\n  transform: translateX(calc(var(--t-page-from-x, 0px) * var(--page-exit-enabled)));\n  filter: blur(calc(var(--page-blur) * var(--page-exit-enabled)));\n  transition:\n    opacity   var(--page-fade-dur)  var(--page-fade-ease),\n    transform var(--page-slide-dur) var(--page-slide-ease),\n    filter    var(--page-slide-dur) var(--page-slide-ease);\n  will-change: opacity, transform, filter;\n}\n.t-page-slide[data-page=\"1\"] .t-page[data-page-id=\"1\"],\n.t-page-slide[data-page=\"2\"] .t-page[data-page-id=\"2\"] {\n  opacity: 1;\n  pointer-events: auto;\n  transform: translateX(0);\n  filter: blur(0);\n  transition-delay: var(--page-stagger);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-page-slide .t-page { transition: none !important; }\n}",
    "video": null,
    "duration": 0.25,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 102
  },
  {
    "id": "press",
    "cat": "button",
    "en": "Button press scale",
    "zh": "按钮按压缩放",
    "goalEn": "Scale the button down on press and restore it on release or cancellation.",
    "goalZh": "按下按钮时向中心缩小，松开或取消后恢复原尺寸。",
    "params": [
      {
        "k": "按下",
        "v": "D44 建议缩至 0.9，100ms。"
      },
      {
        "k": "还原",
        "v": "200ms，松开或取消时复位。"
      },
      {
        "k": "原片",
        "v": "两段浮动按钮录像中，按钮可见宽度约从 120 缩至 96px，约为 0.8 倍。第 2 段回弹略过原尺寸。"
      },
      {
        "k": "复用",
        "v": "只缩放按钮的视觉层，触摸区域保持不变。按下后滑出也要复位。"
      }
    ],
    "specEn": "D44 · 1 → .9 → 1 · 100 / 200ms",
    "specZh": "文档标注 1 → 0.9 → 1 · 100 / 200ms",
    "source": "1 交互库 › 3、输入控件 › 按钮",
    "code": ".button-face { transition: transform 200ms ease-out; }\nbutton:active .button-face { transform: scale(.9); transition-duration: 100ms; }",
    "video": "assets/famjoy/D44-2.mp4",
    "poster": "assets/famjoy/D44-2.jpg",
    "duration": 2.8833,
    "block": "D44-2 / D44-3",
    "aliases": "SKILLS 点按按钮 按下反馈 按压后恢复 触摸反馈 press release 点击选择 Controls 按钮反馈 Button feedback",
    "origin": "dingtalk",
    "scene": "control",
    "number": 103,
    "reuse": "high",
    "aspect": 2.1653333333333333
  },
  {
    "id": "ic-button-tint",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Button press tint",
    "zh": "按钮按压变色",
    "goalEn": "Tint the button on press and restore its color on release or cancellation.",
    "goalZh": "按下时按钮底色加深，松开或取消时淡回原色。",
    "params": [
      {
        "k": "Fill",
        "v": "none → #AADDFF · 100ms · linear"
      },
      {
        "k": "Opacity",
        "v": "fade back 200ms from 100ms"
      },
      {
        "k": "复用",
        "v": "按压颜色沿用当前主题，松手后恢复，避免与持续选中混淆。"
      }
    ],
    "specEn": "fill 100 linear · revert 200",
    "specZh": "填色 100ms · 恢复 200ms",
    "source": "1 交互库 › 3、输入控件 › 按钮",
    "code": ".action { transition: background-color 200ms linear; }\n.action:active { background-color: #AADDFF; transition-duration: 100ms; }",
    "video": "assets/famjoy/D44-1.mp4",
    "poster": "assets/famjoy/D44-1.jpg",
    "duration": 2.9333,
    "block": "D44-1",
    "reuse": "high",
    "aliases": "SKILLS 点击选择 Controls 按钮反馈 Button feedback",
    "scene": "control",
    "number": 103,
    "aspect": 2.1653333333333333
  },
  {
    "id": "l8-press-collapse",
    "origin": "dingtalk",
    "cat": "button",
    "en": "Press Collapse",
    "zh": "按钮压扁回弹",
    "goalEn": "an action button squashing to 0.8 then springing back while a popover drops",
    "goalZh": "操作按钮压到 0.8 再回弹，同时浮窗落下",
    "params": [
      {
        "k": "Down",
        "v": "Scale 1→0.8 · 100ms · default"
      },
      {
        "k": "Up",
        "v": "Scale 0.8→1 · 200ms · default"
      },
      {
        "k": "Popover",
        "v": "Y 20pt↓ · 200ms + Opacity 0→1 · 100ms"
      }
    ],
    "specEn": "scale 1→.8 (100) →1 (200) · popover 20pt 200",
    "specZh": "缩放 1→.8（100）→1（200）· 浮窗下移 20pt 200",
    "source": "Love8 › 交互文档 › 控件 › 4、反馈控件 › 弹窗 › Love8-相机_功能操作浮窗",
    "code": "btn.animate([{transform:'scale(1)'},{transform:'scale(.8)'},{transform:'scale(1)'}],\n  {duration:300, easing:'cubic-bezier(.25,.1,.5,1)', fill:'both'});",
    "video": null,
    "frameOnly": true,
    "duration": null,
    "block": "进入",
    "aspect": null,
    "focus": null,
    "demo": "collapse",
    "reuse": "mid",
    "family": "press",
    "anchor": "bottom",
    "number": 103
  },
  {
    "id": "tint",
    "cat": "switch",
    "en": "Tab selection highlight",
    "zh": "标签选中变色",
    "goalEn": "Crossfade the selected tab colors while sliding the associated content horizontally.",
    "goalZh": "点击标签，选中底色移交给新标签，对应内容横向切换。",
    "params": [
      {
        "k": "底色",
        "v": "旧选项与新选项底色交替，100ms。"
      },
      {
        "k": "内容",
        "v": "横移一个容器宽度，300ms 或弹簧 200 / 24。"
      },
      {
        "k": "复用",
        "v": "保留唯一选中项，快速连续点击时以最后一次选择为准。"
      }
    ],
    "specEn": "Color 100ms · content 300ms or spring",
    "specZh": "底色交替 100ms · 内容横移 300ms 或弹簧",
    "source": "1 交互库 › 3、输入控件 › 状态按钮",
    "code": ".tab { transition: background-color 100ms; }\n.tab[aria-selected=\"true\"] { background-color: var(--accent); }\n.panels { display:flex; transform:translateX(calc(-100% * var(--index, 0))); transition:transform 300ms; }\n.panels > * { flex:0 0 100%; }",
    "video": "assets/famjoy/D48-1.mp4",
    "poster": "assets/famjoy/D48-1.jpg",
    "duration": 2.2167,
    "block": "D48-1 / D48-2",
    "aliases": "SKILLS 持续选中 标签切换 颜色高亮 标签变色 选项高亮 点击选择 Controls 选中切换 Selection",
    "origin": "dingtalk",
    "scene": "control",
    "number": 104,
    "reuse": "high",
    "aspect": 2.1653333333333333
  },
  {
    "id": "td-tabs-sliding",
    "origin": "transitions",
    "cat": "switch",
    "en": "Tabs sliding",
    "zh": "标签滑动",
    "goalEn": "Pill indicator follows the active tab",
    "goalZh": "胶囊指示器跟随当前标签",
    "params": [
      {
        "k": "tabs-dur",
        "v": "250ms"
      },
      {
        "k": "tabs-ease",
        "v": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      {
        "k": "tabs-text-muted",
        "v": "rgba(15, 15, 15, 0.8)"
      },
      {
        "k": "tabs-text-active",
        "v": "#0f0f0f"
      },
      {
        "k": "tabs-bar-bg",
        "v": "#f1f1f1"
      },
      {
        "k": "tabs-pill-bg",
        "v": "#ffffff"
      }
    ],
    "specEn": "Pill indicator follows the active tab",
    "specZh": "胶囊指示器跟随当前标签",
    "source": "Transitions.dev › Essential › Tabs sliding",
    "url": "https://transitions.dev/detail.html?t=tabs-sliding",
    "code": "/* Transitions.dev — Tabs sliding */\n\n/*\n  Usage:\n    <div class=\"t-tabs\" role=\"tablist\">\n      <span class=\"t-tabs-pill\" aria-hidden=\"true\"></span>\n      <button class=\"t-tab\" role=\"tab\" aria-selected=\"true\">Plan</button>\n      <button class=\"t-tab\" role=\"tab\" aria-selected=\"false\">Debug</button>\n      <button class=\"t-tab\" role=\"tab\" aria-selected=\"false\">Ask</button>\n    </div>\n\n  Wire-up:\n    On click, flip aria-selected on each tab and write the\n    active tab's offsetLeft / offsetWidth onto the pill:\n      pill.style.transform = `translateX(${tab.offsetLeft}px)`;\n      pill.style.width     = `${tab.offsetWidth}px`;\n    On first paint and resize, write the same values WITHOUT\n    a transition (suspend with `transition: none`, force a\n    reflow, restore) so the pill snaps to position before any\n    animation can run.\n*/\n\n:root {\n  --tabs-dur: 250ms;\n  --tabs-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --tabs-text-muted: rgba(15, 15, 15, 0.8);\n  --tabs-text-active: #0f0f0f;\n  --tabs-bar-bg: #f1f1f1;\n  --tabs-pill-bg: #ffffff;\n}\n\n/* The bar is just a flex container with padding for the pill\n   to sit inside. Tabs sit on z-index: 1, the pill on z-index: 0,\n   so labels read above the pill background. */\n.t-tabs {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 3px;\n  border-radius: 48px;\n  background: var(--tabs-bar-bg);\n}\n.t-tab {\n  position: relative;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  height: 30px;\n  padding: 4px 12px;\n  color: var(--tabs-text-muted);\n  cursor: pointer;\n  border-radius: 48px;\n  z-index: 1;\n  transition: color var(--tabs-dur) var(--tabs-ease);\n}\n.t-tab:not([aria-selected=\"true\"]):hover,\n.t-tab[aria-selected=\"true\"] {\n  color: var(--tabs-text-active);\n}\n\n/* The pill: width + transform are written inline by JS so\n   the transition tweens between the previous and next\n   measured positions. */\n.t-tabs-pill {\n  position: absolute;\n  top: 3px;\n  left: 0;\n  height: 30px;\n  width: 0;\n  background: var(--tabs-pill-bg);\n  border-radius: 48px;\n  transform: translateX(0);\n  transition:\n    transform var(--tabs-dur) var(--tabs-ease),\n    width     var(--tabs-dur) var(--tabs-ease);\n  will-change: transform, width;\n  z-index: 0;\n  pointer-events: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-tabs-pill, .t-tab { transition: none !important; }\n}",
    "video": null,
    "duration": 0.25,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 104
  },
  {
    "id": "hn-tab-underline",
    "origin": "dingtalk",
    "cat": "switch",
    "en": "Tab Underline Handoff",
    "zh": "标签下划线交接",
    "goalEn": "a tab underline shrinking out as the next one grows in, icons inverting colour over 200ms",
    "goalZh": "tab 下划线一条收、一条长，图标颜色 200ms 反转",
    "params": [
      {
        "k": "Underline",
        "v": "width 1→0 / 0→1 · 350ms default"
      },
      {
        "k": "Content",
        "v": "X 横移 340→329 / 259→185 · 350ms"
      },
      {
        "k": "Icon",
        "v": "color #FFF ↔ #0D0F13 · 200ms"
      },
      {
        "k": "Fade",
        "v": "opacity 200ms"
      }
    ],
    "specEn": "underline width 350 · content X 350 · icon color 200",
    "specZh": "下划线宽度 350 · 内容 X 350 · 图标色 200",
    "source": "HiNoter › Leona › 录音详情页面 tab 切换效果优化",
    "code": "ul.animate([{width:oldW+'px',left:oldL+'px'},{width:newW+'px',left:newL+'px'}],\n  {duration:350,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'});\nicon.animate([{color:'#FFFFFF'},{color:'#0D0F13'}],{duration:200,fill:'both'});",
    "video": null,
    "duration": null,
    "block": "录音详情页面 tab 切换效果优化",
    "aspect": null,
    "focus": null,
    "demo": "tabunderline",
    "reuse": "high",
    "anchor": "center",
    "number": 104
  },
  {
    "id": "text-swap",
    "cat": "text",
    "en": "Text fade transition",
    "zh": "文字淡出与替换",
    "goalEn": "Fade out the old text before fading in its replacement at the same position.",
    "goalZh": "原文字淡出后，新文字在同一位置淡入。",
    "params": [
      {
        "k": "Out",
        "v": "300ms linear"
      },
      {
        "k": "In",
        "v": "300ms linear"
      },
      {
        "k": "复用",
        "v": "预留最长文案所需空间，避免文字替换带动周围布局跳动。"
      }
    ],
    "specEn": "Fade out 300ms · fade in 300ms · linear",
    "specZh": "淡出 300ms · 淡入 300ms · 线性",
    "source": "1 交互库 › 2、展示控件 › 文本",
    "code": "async function replaceText(node, text) {\n  const fade = node.animate([{opacity:1},{opacity:0}], {duration:300,fill:\"forwards\"});\n  await fade.finished;\n  node.textContent = text;\n  fade.cancel();\n  node.animate([{opacity:0},{opacity:1}], {duration:300});\n}",
    "video": "assets/famjoy/D43-1.mp4",
    "poster": "assets/famjoy/D43-1.jpg",
    "duration": 4.2167,
    "block": "D43-1",
    "aliases": "SKILLS 内容呈现 Content 文字与数字 Text and numbers",
    "origin": "dingtalk",
    "scene": "content",
    "number": 105,
    "reuse": "high",
    "aspect": 2.171122994652406
  },
  {
    "id": "td-text-states-swap",
    "origin": "transitions",
    "cat": "text",
    "en": "Text states swap",
    "zh": "文案状态切换",
    "goalEn": "Text swap transition with blur",
    "goalZh": "带模糊的文案切换过渡",
    "params": [
      {
        "k": "text-swap-dur",
        "v": "150ms"
      },
      {
        "k": "text-swap-translate-y",
        "v": "4px"
      },
      {
        "k": "text-swap-blur",
        "v": "2px"
      },
      {
        "k": "text-swap-ease",
        "v": "ease-in-out"
      }
    ],
    "specEn": "Text swap transition with blur",
    "specZh": "带模糊的文案切换过渡",
    "source": "Transitions.dev › Essential › Text states swap",
    "url": "https://transitions.dev/detail.html?t=text-states-swap",
    "code": "/* Transitions.dev — Text states swap */\n\n/*\n  Usage:\n    <span class=\"t-text-swap\">Processing…</span>\n\n  Driven by JS (three-phase sequence):\n    1. Add `.is-exit`  -> old text slides up + blurs + fades.\n    2. After --text-swap-dur: change textContent, then add\n       `.is-enter-start` (jumps to below, no transition).\n    3. Force reflow, remove `.is-enter-start` so the new text\n       animates back to 0 with the default transition.\n*/\n\n:root {\n  --text-swap-dur: 150ms;\n  --text-swap-translate-y: 4px;\n  --text-swap-blur: 2px;\n  --text-swap-ease: ease-in-out;\n}\n\n.t-text-swap {\n  display: inline-block;\n  transform: translateY(0);\n  filter: blur(0);\n  opacity: 1;\n  transition:\n    transform var(--text-swap-dur) var(--text-swap-ease),\n    filter    var(--text-swap-dur) var(--text-swap-ease),\n    opacity   var(--text-swap-dur) var(--text-swap-ease);\n  will-change: transform, filter, opacity;\n}\n.t-text-swap.is-exit {\n  transform: translateY(calc(var(--text-swap-translate-y) * -1));\n  filter: blur(var(--text-swap-blur));\n  opacity: 0;\n}\n.t-text-swap.is-enter-start {\n  transform: translateY(var(--text-swap-translate-y));\n  filter: blur(var(--text-swap-blur));\n  opacity: 0;\n  transition: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .t-text-swap { transition: none !important; }\n}",
    "video": null,
    "duration": 0.15,
    "block": "Essential",
    "aspect": null,
    "focus": "center 50%",
    "anchor": "center",
    "pro": false,
    "number": 105
  }
];
