/* Leona Motion Kit — monochrome preview engine (shadow DOM isolated) */
(function () {
  const CSS = "\n  :host{\n    --bg:#f2f2ef; --paper:#ffffff; --ink:#111112; --ink2:#3b3b3f;\n    --muted:#5f5f5a; --line:#e4e4e0; --line2:#111112; --stage:#efefec;\n    --ease-default:cubic-bezier(.25,.1,.25,1);\n  }\n  *{box-sizing:border-box}\n  html,body{margin:0}\n  body{\n    font:13px/1.65 -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,\"PingFang SC\",\"Microsoft YaHei\",sans-serif;\n    letter-spacing:.005em;color:var(--ink);background:transparent;\n    -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;\n  }\n  ::selection{background:#111;color:#fff}\n  \n  /* ---------- rail ---------- */\n  .rail{position:sticky;top:32px;align-self:start;display:flex;flex-direction:column;gap:26px}\n  .brand{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:500;letter-spacing:-.01em}\n  .brand .dot{width:9px;height:9px;border-radius:50%;background:var(--ink);flex:none}\n  .brand small{display:block;font-size:12px;font-weight:400;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-top:2px}\n  .rail nav{display:flex;flex-direction:column;font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n  .rail nav a{color:#6b6b66;text-decoration:none;padding:8px 0;border-top:1px solid var(--line);\n    display:flex;justify-content:space-between;align-items:baseline;transition:color .2s}\n  .rail nav a:last-child{border-bottom:1px solid var(--line)}\n  .rail nav a span{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;letter-spacing:.04em;color:#6f6f6a}\n  .rail nav a:hover{color:var(--ink)}\n  .rail .note{font-size:12px;line-height:1.7;color:var(--muted);letter-spacing:.01em}\n  .rail .note b{color:var(--ink);font-weight:500}\n\n  /* ---------- hero ---------- */\n  .hero{padding:2px 0 30px}\n  .kicker{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}\n  .kicker i{width:5px;height:5px;border-radius:50%;background:var(--ink);font-style:normal}\n  h1{font-size:clamp(30px,4.2vw,52px);line-height:1.04;letter-spacing:-.038em;margin:20px 0 16px;font-weight:500;max-width:14em}\n  h1 em{font-style:italic;font-family:Georgia,\"Times New Roman\",\"Songti SC\",serif;letter-spacing:-.02em}\n  .lede{max-width:540px;color:var(--ink2);margin:0;font-size:13px;line-height:1.75}\n  .lede code{font:12px ui-monospace,Menlo,monospace;background:#e7e7e2;border-radius:2px;padding:1px 4px;color:var(--ink)}\n\n  .actions{display:flex;gap:8px;margin-top:26px;flex-wrap:wrap}\n  .btn-ghost,.btn-solid{font-family:inherit;font-size:12px;font-weight:500;height:38px;padding:0 18px;border-radius:2px;cursor:pointer;\n    letter-spacing:.16em;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;transition:background .2s,color .2s,border-color .2s}\n  .btn-solid{background:var(--ink);border:1px solid var(--ink);color:#fff}\n  .btn-solid:hover{background:#000}\n  .btn-ghost{background:transparent;border:1px solid #c9c9c3;color:var(--ink)}\n  .btn-ghost:hover{border-color:var(--ink)}\n  .btn-ghost:active,.btn-solid:active{transform:translateY(1px)}\n\n  /* ---------- tokens ---------- */\n  .tokens{margin:6px 0 12px;border-top:1px solid var(--line2);border-bottom:1px solid var(--line);padding:16px 0 18px}\n  .tokens h2{margin:0 0 14px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);font-weight:400}\n  .tok-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:9px}\n  .tok-row:last-child{margin-bottom:0}\n  .tok{font:12px ui-monospace,SFMono-Regular,Menlo,monospace;border:1px solid var(--line);background:transparent;border-radius:2px;padding:4px 8px;color:var(--ink2)}\n  .tok b{color:var(--ink);font-weight:600}\n  .curve{display:inline-flex;align-items:center;gap:8px;font:12px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink2);\n    border:1px solid var(--line);border-radius:2px;padding:4px 8px}\n  .curve svg{display:block}\n  .curve i{font-style:normal;color:var(--muted)}\n\n  /* ---------- sections ---------- */\n  section{margin-bottom:8px}\n  .sec-h{display:flex;align-items:baseline;gap:14px;margin:52px 0 18px;padding-top:14px;border-top:1px solid var(--line2)}\n  .sec-n{font:12px ui-monospace,Menlo,monospace;letter-spacing:.16em;color:var(--muted);flex:none}\n  .sec-h h2{margin:0;font-size:15px;letter-spacing:.1em;text-transform:uppercase;font-weight:500}\n  .sec-h p{margin:0;font-size:12px;letter-spacing:.02em;color:var(--muted)}\n  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(306px,1fr));gap:14px}\n\n  /* ---------- card ---------- */\n  .card{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:14px 14px 13px;\n    display:flex;flex-direction:column;gap:11px;transition:border-color .25s var(--ease-default)}\n  .card:hover{border-color:#b9b9b3}\n  .card-h{display:flex;align-items:baseline;gap:10px}\n  .idx{font:12px ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#6f6f6a;flex:none}\n  .card-h h3{margin:0;font-size:13px;font-weight:500;letter-spacing:-.005em;flex:1;line-height:1.35}\n  .play{font-family:inherit;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#5f5f5a;border:0;background:none;\n    padding:7px 9px;margin:-7px -9px -7px 0;cursor:pointer;border-bottom:1px solid transparent;transition:color .2s,border-color .2s;min-height:24px}\n  .play:focus-visible{outline:1px solid #111;outline-offset:2px}\n  .play:hover{color:var(--ink);border-bottom-color:var(--ink)}\n  .stage{position:relative;height:200px;border-radius:3px;overflow:hidden;display:grid;place-items:center;\n    background:transparent;isolation:isolate;border:1px solid #e6e6e1}\n  .spec{margin:0;font:12px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace;color:#6a6a65;letter-spacing:-.01em}\n  .src{margin:0;font-size:12px;color:#6a6a65;letter-spacing:.01em}\n\n  /* ---------- shared stage parts ---------- */\n  .mask{position:absolute;inset:0;background:#111;opacity:0;z-index:1}\n  .dlg{position:relative;z-index:2;width:212px;background:#fff;border:1px solid #e2e2dd;border-radius:4px;padding:16px 14px 13px;text-align:center;\n    box-shadow:0 30px 60px -42px rgba(0,0,0,.7)}\n  .dlg-t{font-weight:500;font-size:13px;letter-spacing:-.005em}\n  .dlg-b{font-size:12px;color:var(--muted);margin-top:4px}\n  .dlg-actions{display:flex;gap:7px;margin-top:14px}\n  .mini{flex:1;height:28px;border-radius:2px;display:grid;place-items:center;font-size:12px;letter-spacing:.02em}\n  .mini.solid{background:var(--ink);color:#fff}\n  .mini.ghost{background:#f0f0ec;color:#5a5a55}\n\n  .sheet{position:absolute;left:0;right:0;bottom:0;z-index:2;height:134px;background:#fff;border-top:1px solid #e2e2dd;border-radius:6px 6px 0 0;\n    padding:10px 14px 12px;box-shadow:0 -24px 50px -40px rgba(0,0,0,.6)}\n  .handle{width:30px;height:3px;border-radius:2px;background:#d5d5cf;margin:0 auto 11px}\n  .srow{height:25px;border-radius:2px;background:#f4f4f0;margin-bottom:7px;display:flex;align-items:center;gap:8px;padding:0 9px;\n    font-size:12px;color:#5f5f5a}\n  .srow i{width:12px;height:12px;border-radius:2px;background:#d9d9d3;font-style:normal}\n\n  .pane{position:absolute;left:50%;width:196px;height:62px;border-radius:3px;background:#fff;border:1px solid #e2e2dd;\n    display:grid;place-items:center;font-size:12px;color:#55555a;box-shadow:0 20px 40px -34px rgba(0,0,0,.7)}\n  .p1{top:36px;transform:translateX(-50%);z-index:2}\n  .p2{top:114px;transform:translateX(-50%);z-index:3;background:#faf9f6}\n\n  .press-btn{width:118px;height:38px;border-radius:2px;background:var(--ink);color:#fff;display:grid;place-items:center;\n    font-size:12px;letter-spacing:.12em;text-transform:uppercase}\n\n  .sw-area{position:relative;width:230px;height:84px}\n  .sw{position:absolute;inset:0;display:flex;flex-direction:column;gap:9px;align-items:center;justify-content:center}\n  .sw-new{opacity:0}\n  .chip{height:28px;padding:0 14px;border-radius:999px;font-size:12px;display:grid;place-items:center;background:#fff;border:1px solid #deded8;color:#5a5a55}\n  .chip.on{background:var(--ink);border-color:var(--ink);color:#fff}\n  .sw-line{font-size:12px;color:#5f5f5a;letter-spacing:.01em}\n\n  .ls{display:flex;flex-direction:column;gap:7px;width:216px}\n  .ls-row{height:25px;border-radius:2px;background:#fff;border:1px solid #e6e6e0;display:flex;align-items:center;gap:8px;padding:0 9px;\n    font-size:12px;color:#5f5f5a}\n  .ls-row i{width:8px;height:8px;border-radius:1px;background:#c9c9c3;font-style:normal}\n\n  .ts{position:relative;width:226px;height:104px}\n  .ts p{position:absolute;left:0;right:0;margin:0;font-size:13px;line-height:1.75;color:#2c2c30;letter-spacing:-.005em}\n  .ts .t2{opacity:0}\n  .ts p em{font-style:normal;color:#5f5f5a;font-size:12px;display:block;margin-top:6px;letter-spacing:.06em;text-transform:uppercase}\n\n  .pu{display:flex;align-items:center;gap:14px}\n  .pu-ico{width:34px;height:34px;border-radius:3px;background:#fff;border:1px solid #e6e6e0;display:grid;place-items:center}\n  .pu-ico i{width:11px;height:11px;border-radius:1px;background:var(--ink);font-style:normal}\n  .pu-num{font-weight:500;font-size:17px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n\n  .thumbs{display:flex;gap:10px;align-items:center}\n  .thumb{width:54px;height:54px;border-radius:3px;background:#f7f7f3;border:1px solid #e4e4de}\n  .thumb.big{position:absolute;width:196px;height:132px;border-radius:4px;z-index:2;transform:scale(.44);\n    box-shadow:0 28px 56px -40px rgba(0,0,0,.8)}\n  .big-inner{position:absolute;inset:0;padding:13px;font-size:12px;color:#5f5f5a;letter-spacing:.01em}\n  .big-inner b{display:block;font-size:13px;color:var(--ink);margin-bottom:6px;letter-spacing:-.005em}\n  .ce-bg{position:absolute;inset:0;background:rgba(250,250,247,.92);opacity:0;z-index:1}\n\n  .nav{position:absolute;left:0;right:0;bottom:0;height:52px;background:rgba(255,255,255,.96);border-top:1px solid #e4e4de;\n    display:flex;align-items:center;justify-content:space-around;z-index:2}\n  .nav-i{width:20px;height:20px;border-radius:2px;background:#e2e2dc}\n  .nav-i.on{background:var(--ink)}\n  .stage-room{position:absolute;top:28px;left:0;right:0;display:grid;place-items:center;gap:9px}\n  .ph{width:110px;height:8px;border-radius:1px;background:#e2e2dc}\n\n  .prog{display:flex;flex-direction:column;align-items:center;gap:12px}\n  .pcap{font-size:12px;color:#5f5f5a;letter-spacing:.02em}\n  .track{width:222px;height:6px;border-radius:0;background:#dbdbd5;overflow:hidden;position:relative}\n  .fill{height:100%;width:0;background:var(--ink)}\n  .pflash{position:absolute;inset:0;opacity:0;background:linear-gradient(90deg,transparent,#fff,transparent)}\n  .plabel{font:12px ui-monospace,Menlo,monospace;color:var(--muted)}\n\n  .wheel-wrap{position:relative;width:150px;height:150px;display:grid;place-items:center;transform:translateY(-10px)}\n  .wheel{width:130px;height:130px;border-radius:50%;\n    background:conic-gradient(from -90deg,#dededa 0 60deg,#f2f2ee 60deg 120deg,#cdcdc7 120deg 180deg,#f2f2ee 180deg 240deg,#dededa 240deg 300deg,#f2f2ee 300deg 360deg);\n    box-shadow:inset 0 0 0 1px #d3d3cd,0 30px 60px -50px rgba(0,0,0,.9)}\n  .pointer{position:absolute;top:2px;left:50%;width:0;height:0;margin-left:-6px;border-left:6px solid transparent;border-right:6px solid transparent;\n    border-bottom:12px solid var(--ink);transform-origin:50% 100%;z-index:3}\n  .hub{position:absolute;width:28px;height:28px;border-radius:50%;background:#fff;border:1px solid #dcdcd6;z-index:2}\n\n  /* ---------- flows ---------- */\n  .stage.tall{height:224px}\n  .chest{position:absolute;top:26px;width:62px;height:56px;border-radius:3px;\n    background:linear-gradient(160deg,#dcdcd6,#b3b3ac);z-index:2}\n  .chest:after{content:\"\";position:absolute;left:0;right:0;top:19px;height:1px;background:rgba(255,255,255,.85)}\n  .chest:before{content:\"\";position:absolute;left:50%;top:25px;transform:translateX(-50%);width:11px;height:11px;border-radius:1px;background:#fff}\n  .prizes{position:absolute;top:104px;left:0;right:0;display:flex;justify-content:center;gap:9px}\n  .prize{width:30px;height:30px;border-radius:2px;background:#fff;border:1px solid #e3e3dd;display:grid;place-items:center}\n  .prize i{width:8px;height:8px;border-radius:1px;background:var(--ink);font-style:normal}\n  .bonus{position:absolute;top:150px;font:500 15px ui-monospace,Menlo,monospace;letter-spacing:-.02em;color:var(--ink)}\n  .r-cta{position:absolute;bottom:16px;width:108px;height:32px;border-radius:2px;background:var(--ink);color:#fff;display:grid;place-items:center;\n    font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n\n  .ob{position:relative;width:236px;display:flex;flex-direction:column;gap:9px;align-items:center}\n  .ob .line{height:9px;border-radius:1px;background:#e0e0da}\n  .ob .l1{width:150px}.ob .l2{width:200px}.ob .l3{width:120px}\n  .tap{position:absolute;top:74px;left:50%;margin-left:-17px;width:34px;height:34px;border-radius:50%;border:1px solid #111;opacity:0}\n  .ob-cta{margin-top:64px;width:118px;height:32px;border-radius:2px;background:var(--ink);color:#fff;display:grid;place-items:center;\n    font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n\n  .screens{position:relative;width:210px;height:150px}\n  .scr{position:absolute;inset:0;background:#fff;border:1px solid #e3e3dd;border-radius:3px;padding:15px}\n  .scr b{display:block;font-size:12px;font-weight:500;margin-bottom:10px;color:var(--ink);letter-spacing:.02em}\n  .scr .bar{height:7px;border-radius:1px;background:#e9e9e4;margin-bottom:7px}\n  .scr .bar.s{width:60%}\n  .scrB{background:#faf9f6;opacity:0}\n\n  .load-box{position:relative;width:170px;height:110px;border-radius:3px;background:#fff;border:1px solid #e3e3dd;overflow:hidden;display:grid;place-items:center}\n  .sweep{position:absolute;left:-30%;width:160%;height:1px;background:linear-gradient(90deg,transparent,#111,transparent);top:0;opacity:.85}\n  .load-box span{font-size:12px;color:#5f5f5a;letter-spacing:.06em;text-transform:uppercase}\n  .check{position:absolute;width:34px;height:34px;border-radius:50%;background:var(--ink);display:grid;place-items:center;opacity:0;z-index:2}\n  .check svg{width:17px;height:17px}\n\n  /* ---------- v2 parts ---------- */\n  .field{width:200px;padding:16px 16px 13px;border-radius:3px;background:#fff;border:1px solid #dcdcd6;text-align:center;\n    box-shadow:0 24px 48px -40px rgba(0,0,0,.8)}\n  .fcode{display:block;font:500 17px/1 ui-monospace,Menlo,monospace;letter-spacing:9px;color:var(--ink)}\n  .ferr{display:block;margin-top:10px;font-size:12px;letter-spacing:.04em;color:var(--ink);opacity:0}\n  .bag{position:relative;width:72px;height:64px;border-radius:6px 6px 10px 10px;\n    background:linear-gradient(160deg,#d8d8d2,#a8a8a2)}\n  .bag:before{content:\"\";position:absolute;left:50%;top:-9px;transform:translateX(-50%);width:26px;height:14px;border-radius:3px;background:#8e8e88}\n  .tagbar{display:flex;gap:8px}\n  .tag{height:32px;padding:0 15px;border-radius:999px;display:grid;place-items:center;font-size:12px;background:#f2f2ee;color:#5f5f5a;border:1px solid #e6e6e0}\n  .numwrap{text-align:center}\n  .num{font:500 21px/1.2 ui-monospace,Menlo,monospace;letter-spacing:-.02em;color:var(--ink);font-variant-numeric:tabular-nums}\n  .numcap{margin-top:9px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#5f5f5a}\n  .slidebox{position:absolute;inset:0;overflow:hidden}\n  .sl{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#3b3b3f}\n  .sl.a{background:#fafaf7}\n  .sl.b{background:#f0f0ec;opacity:0}\n  .cells{display:grid;grid-template-columns:repeat(3,44px);gap:10px}\n  .cell{width:44px;height:56px;border-radius:2px;background:#fff;border:1px solid #e3e3dd}\n  .blurcard{width:192px;height:120px;border-radius:3px;background:#fff;border:1px solid #e3e3dd;padding:16px}\n  .blurcard b{display:block;font-size:12px;font-weight:500;margin-bottom:10px;letter-spacing:.02em}\n  .blurcard .bb{height:7px;border-radius:1px;background:#e9e9e4;margin-bottom:7px}\n  .blurcard .bb.s{width:64%}\n  .wallet{position:absolute;left:28px;top:36px;width:50px;height:50px;border-radius:2px;background:var(--ink)}\n  .coins{position:absolute;right:36px;bottom:38px;width:1px;height:1px}\n  .coin{position:absolute;left:calc(var(--i) * 3px);top:calc(var(--i) * 7px);width:22px;height:22px;border-radius:50%;\n    background:linear-gradient(150deg,#e8e8e2,#c3c3bd);border:1px solid #a9a9a2}\n  .ring{position:relative;width:132px;height:132px;border-radius:50%;\n    background:conic-gradient(from 0deg, rgba(17,17,18,.10) 0deg, rgba(17,17,18,.10) 250deg, #111 320deg, rgba(17,17,18,.10) 360deg);\n    -webkit-mask:radial-gradient(circle, transparent 51%, #000 53%);\n            mask:radial-gradient(circle, transparent 51%, #000 53%)}\n  .result{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);padding:7px 14px;border-radius:2px;background:#fff;\n    border:1px solid #e3e3dd;font-size:12px;letter-spacing:.04em;color:#3b3b3f;opacity:0;white-space:nowrap}\n  .signin{position:absolute;top:58px;display:flex;flex-direction:column;align-items:center;gap:14px;padding:16px 18px;\n    border-radius:3px;background:#fff;border:1px solid #e3e3dd;box-shadow:0 24px 48px -40px rgba(0,0,0,.8)}\n  .days{display:flex;gap:7px}\n  .day{width:25px;height:31px;border-radius:2px;background:#fff;border:1px solid #e3e3dd}\n  .day.on{background:#e9e9e4;border-color:#d2d2cc}\n  .scta{width:104px;height:30px;border-radius:999px;background:#efefeb;color:#5a5a55;display:grid;place-items:center;\n    font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n  .checkbig{position:absolute;left:50%;top:64px;margin-left:-22px;width:44px;height:44px;border-radius:50%;background:var(--ink);\n    display:grid;place-items:center;opacity:0;z-index:3}\n  .checkbig svg{width:18px;height:18px}\n  .confetti{position:absolute;inset:0;pointer-events:none;z-index:2}\n  .conf{position:absolute;left:50%;top:46%;width:4px;height:11px;border-radius:0;background:#111;opacity:0}\n  .matchwrap{display:flex;flex-direction:column;align-items:center}\n  .avatars{display:flex;align-items:center;gap:13px}\n  .av{width:50px;height:50px;border-radius:50%;background:#d2d2cc}\n  .av.b{background:#b9b9b3}\n  .heart{font-size:15px;color:var(--ink);opacity:0}\n  .matchcopy{margin-top:18px;font-size:12px;letter-spacing:.04em;color:#5f5f5a;opacity:0}\n  .cake{position:absolute;bottom:58px;width:124px;height:88px}\n  .cake .body{position:absolute;left:0;right:0;bottom:0;height:58px;border-radius:2px;background:linear-gradient(180deg,#e6e6e0,#c8c8c2);border:1px solid #b9b9b3}\n  .cake .top{position:absolute;left:0;right:0;bottom:54px;height:13px;border-radius:2px;background:#fbfbf7;border:1px solid #c9c9c3}\n  .candles{position:absolute;left:50%;top:-16px;transform:translateX(-50%);display:flex;gap:12px}\n  .candle{width:5px;height:20px;border-radius:1px;background:#cfcfc9;position:relative}\n  .flame{position:absolute;left:50%;top:-10px;width:7px;height:11px;margin-left:-3.5px;border-radius:50% 50% 45% 45%;\n    background:radial-gradient(circle at 50% 70%,#fff,#b8b8b1)}\n  .wish{position:absolute;bottom:20px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#5f5f5a;opacity:0}\n  .cabinet{position:absolute;bottom:30px;left:50%;width:150px;height:94px;border-radius:2px;transform:translateX(-50%) scale(.4);\n    background:linear-gradient(180deg,#e8e8e3,#d0d0ca);border:1px solid #bdbdb7}\n  .jar{position:absolute;bottom:66px;left:50%;width:44px;height:56px;border-radius:3px 3px 6px 6px;transform:translateX(-50%);\n    background:linear-gradient(180deg,#fff 0%,#fff 46%,#c2c2bc 46%,#a8a8a2 100%);border:1px solid #b0b0aa}\n\n  footer{margin-top:64px;padding-top:18px;border-top:1px solid var(--line);font-size:12px;letter-spacing:.14em;text-transform:uppercase;\n    color:#5f5f5a;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}\n\n\n  /* ---------- celebration ---------- */\n  .burst{position:absolute;inset:0;pointer-events:none}\n  .piece{position:absolute;left:50%;top:50%;width:5px;height:9px;background:#111;opacity:.3}\n  .stars3{display:flex;align-items:center;gap:24px}\n  .star{width:22px;height:22px;background:#111;opacity:1;\n    clip-path:polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}\n  .sparkles{position:relative;width:150px;height:120px}\n  .spk{position:absolute;border-radius:50%;background:#111;opacity:.38}\n  .glow{position:absolute;width:156px;height:156px;border-radius:50%;opacity:.12;\n    background:radial-gradient(circle, rgba(17,17,18,.5) 0%, rgba(17,17,18,.12) 44%, rgba(17,17,18,0) 68%)}\n  .glowcore{position:absolute;width:24px;height:24px;border-radius:50%;background:#111;opacity:.2}\n\n  @media (max-width:900px){\n    .shell{grid-template-columns:1fr;gap:0;padding:24px 18px 70px}\n    .rail{position:static;flex-direction:row;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:10px}\n    .rail nav{flex-direction:row;flex-wrap:wrap;gap:0 18px}\n    .rail nav a{border-top:0;padding:4px 0;justify-content:flex-start;gap:9px}\n    .rail .note{display:none}\n    h1{font-size:30px;letter-spacing:-.03em}\n    .sec-h{flex-wrap:wrap;gap:8px 12px}\n  }\n  @media (prefers-reduced-motion:reduce){\n    .card,.play,.btn-ghost,.btn-solid{transition:none}\n  }\n";
  const E = {
    def: 'cubic-bezier(.25,.1,.25,1)', out: 'cubic-bezier(0,0,0,1)', inn: 'cubic-bezier(.3,0,1,1)',
    io: 'cubic-bezier(.17,0,.58,1)', pop: 'cubic-bezier(.34,1.56,.64,1)',
    quad: 'cubic-bezier(.2,0,0,1)', calm: 'cubic-bezier(.05,.7,.1,1)'
  };
  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = (ms) => (REDUCE ? 1 : ms);
  function a(el, kf, o) {
    o = o || {};
    return el.animate(kf, {
      fill: o.delay && el.getAnimations().some(an=>an.effect.getKeyframes().some(f=>Object.keys(kf[0]).some(k=>k in f))) ? 'forwards' : 'both',
      duration: D(o.dur || 300),
      easing: o.ease || E.def,
      delay: D(o.delay || 0)
    });
  }

  const DEFS = {
    "dialog-pop": { html: "<div class=\"stage\"> <div class=\"mask\"></div> <div class=\"dlg\"> <div class=\"dlg-t\">领取成功</div> <div class=\"dlg-b\">已放入你的素材库</div> <div class=\"dlg-actions\"><span class=\"mini ghost\">知道了</span><span class=\"mini solid\">查看</span></div> </div> </div>", fx: (s) => {
    const m = s.querySelector('.mask'), d = s.querySelector('.dlg');
    a(m,[{opacity:0},{opacity:.14}],{dur:300});
    a(d,[{opacity:0},{opacity:1}],{dur:200});
    a(d,[{transform:'scale(.7)'},{transform:'scale(1)'}],{dur:300,ease:E.pop});
  } },
    "dialog-calm": { html: "<div class=\"stage\"> <div class=\"mask\"></div> <div class=\"dlg\"> <div class=\"dlg-t\">开通 30 天会员</div> <div class=\"dlg-b\">本周仅剩 3 个名额</div> <div class=\"dlg-actions\"><span class=\"mini ghost\">稍后</span><span class=\"mini solid\">立即开通</span></div> </div> </div>", fx: (s) => {
    const m = s.querySelector('.mask'), d = s.querySelector('.dlg');
    a(m,[{opacity:0},{opacity:.11}],{dur:300});
    a(d,[{opacity:0},{opacity:1}],{dur:300});
    a(d,[{transform:'scale(.8)'},{transform:'scale(1)'}],{dur:300,ease:E.calm});
  } },
    "sheet": { html: "<div class=\"stage\"> <div class=\"mask\"></div> <div class=\"sheet\"> <div class=\"handle\"></div> <div class=\"srow\"><i></i>选择数量</div> <div class=\"srow\"><i></i>今晚 21:00 提醒我</div> <div class=\"srow\"><i></i>确认</div> </div> </div>", fx: (s, card) => {
    const m = s.querySelector('.mask'), p = s.querySelector('.sheet');
    a(p,[{transform:'translateY(0)'},{transform:'translateY(100%)'}],{dur:200,ease:'cubic-bezier(.55,0,1,.45)'});
    card._timers.push(setTimeout(()=>{
      a(m,[{opacity:0},{opacity:.16}],{dur:300});
      a(p,[{transform:'translateY(100%)'},{transform:'translateY(0)'}],{dur:300});
    }, 600));
  } },
    "press": { html: "<div class=\"stage\"> <div class=\"press-btn\">开始使用</div> </div>", fx: (s) => {
    const b = s.querySelector('.press-btn');
    a(b,[{transform:'scale(1)'},{transform:'scale(.95)'}],{dur:100});
    a(b,[{transform:'scale(.95)'},{transform:'scale(1)'}],{dur:100,delay:100});
  } },
    "switch": { html: "<div class=\"stage\"> <div class=\"sw-area\"> <div class=\"sw sw-old\"> <div class=\"sw-line\">呼吸 4 秒，准备好了吗</div> <span class=\"chip on\">开始</span> </div> <div class=\"sw sw-new\"> <div class=\"sw-line\">很好，再来一次</div> <span class=\"chip on\">继续</span> </div> </div> </div>", fx: (s) => {
    const o = s.querySelector('.sw-old'), n = s.querySelector('.sw-new');
    a(o,[{opacity:1},{opacity:0}],{dur:200});
    a(n,[{opacity:0},{opacity:1}],{dur:300,delay:50});
    a(n,[{transform:'translateY(20px)'},{transform:'translateY(0)'}],{dur:500,delay:50});
  } },
    "pulse": { html: "<div class=\"stage\"> <div class=\"pu\"> <span class=\"pu-ico\"><i></i></span> <span class=\"pu-ico\"><i></i></span> <span class=\"pu-ico\"><i></i></span> <span class=\"pu-num\">+120</span> </div> </div>", fx: (s) => {
    const num=s.querySelector('.pu-num');
    for(let i=0;i<4;i++){
      a(num,[{transform:'scale(1)'},{transform:'scale(1.2)'}],{dur:166,delay:i*317});
      a(num,[{transform:'scale(1.2)'},{transform:'scale(1)'}],{dur:151,delay:i*317+166});
    }
  } },
    "stagger": { html: "<div class=\"stage\"> <div class=\"ls\"> <div class=\"ls-row\"><i></i>新用户引导</div> <div class=\"ls-row\"><i></i>睡眠统计</div> <div class=\"ls-row\"><i></i>首页</div> <div class=\"ls-row\"><i></i>故事</div> <div class=\"ls-row\"><i></i>闹钟</div> </div> </div>", fx: (s) => {
    s.querySelectorAll('.ls-row').forEach((r,i)=>{
      a(r,[
        {opacity:0, transform:'translateY(24px)'},
        {opacity:1, transform:'translateY(0)'}
      ],{dur:600,ease:E.out,delay:i*100});
    });
  } },
    "text-swap": { html: "<div class=\"stage\"> <div class=\"ts\"> <p class=\"t1\">这件小事，<br>送给你。<em>进比出慢，读起来像翻页</em></p> <p class=\"t2\">这一件，完成啦。<br>现在，做一件小小的事。<em>333ms 出 / 500ms 进</em></p> </div> </div>", fx: (s) => {
    const t1 = s.querySelector('.t1'), t2 = s.querySelector('.t2');
    a(t1,[{opacity:1},{opacity:0}],{dur:333,ease:'linear'});
    a(t2,[{opacity:0},{opacity:1}],{dur:500,ease:'linear',delay:334});
  } },
    "card-expand": { html: "<div class=\"stage\"> <div class=\"ce-bg\"></div> <div class=\"thumbs\"> <span class=\"thumb\"></span> <span class=\"thumb big\"> <span class=\"big-inner\"><b>Photo Studio</b>原位放大成详情</span> </span> <span class=\"thumb\"></span> </div> </div>", fx: (s) => {
    const big = s.querySelector('.big'), bg = s.querySelector('.ce-bg');
    s.querySelectorAll('.thumb:not(.big)').forEach((o,i)=>{
      a(o,[{opacity:1},{opacity:0}],{dur:200,delay:i*30});
    });
    a(bg,[{opacity:0},{opacity:1}],{dur:600});
    a(big,[
      {transform:'scale(.44)', borderRadius:'11px'},
      {transform:'scale(1)', borderRadius:'14px'}
    ],{dur:400,ease:E.quad});
  } },
    "nav": { html: "<div class=\"stage\"> <div class=\"stage-room\"> <span class=\"ph\"></span><span class=\"ph\"></span><span class=\"ph\"></span> </div> <div class=\"nav\"> <span class=\"nav-i on\"></span><span class=\"nav-i\"></span><span class=\"nav-i\"></span><span class=\"nav-i\"></span> </div> </div>", fx: (s, card) => {
    const bar = s.querySelector('.nav');
    card._open = !card._open;
    if(card._open){
      a(bar,[{transform:'translateY(110%)'},{transform:'translateY(0)'}],{dur:300,ease:E.out});
    } else {
      a(bar,[{transform:'translateY(0)'},{transform:'translateY(110%)'}],{dur:150,ease:E.inn});
    }
  } },
    "progress": { html: "<div class=\"stage\"> <div class=\"prog\"> <span class=\"pcap\">今日签到 3 / 7</span> <div class=\"track\"> <div class=\"fill\"></div> <div class=\"pflash\"></div> </div> <span class=\"plabel\">0% → 100%</span> </div> </div>", fx: (s) => {
    const f = s.querySelector('.fill'), fl = s.querySelector('.pflash'), lab = s.querySelector('.plabel');
    a(f,[{width:'0%'},{width:'33%'}],{dur:600,ease:'cubic-bezier(.15,0,.3,1)'});
    a(f,[{width:'33%'},{width:'67%'}],{dur:600,delay:600,ease:'cubic-bezier(.15,0,.3,1)'});
    a(f,[{width:'67%'},{width:'100%'}],{dur:600,delay:1200,ease:'cubic-bezier(.15,0,.3,1)'});
    a(fl,[{opacity:0},{opacity:0},{opacity:.85},{opacity:0}],{dur:600,delay:0});
    [0,1,2].forEach(i=>{
      a(fl,[{opacity:0},{opacity:.85},{opacity:0}],{dur:200,delay:1820+i*220,ease:'linear'});
    });
    a(lab,[{opacity:.35},{opacity:1}],{dur:600});
  } },
    "wheel": { html: "<div class=\"stage\"> <div class=\"wheel-wrap\"> <div class=\"wheel\"></div> <span class=\"pointer\"></span> <span class=\"hub\"></span> </div> </div>", fx: (s) => {
    const w = s.querySelector('.wheel'), ptr = s.querySelector('.pointer'), hub = s.querySelector('.hub');
    a(w,[{transform:'rotate(0deg)'},{transform:'rotate(720deg)'}],{dur:2000});
    a(hub,[{transform:'scale(1)'},{transform:'scale(.9)'}],{dur:100,delay:600});
    a(hub,[{transform:'scale(.9)'},{transform:'scale(1)'}],{dur:100,delay:700});
    a(ptr,[{transform:'rotate(0deg)'},{transform:'rotate(2deg)'}],{dur:200,delay:2000});
    a(ptr,[{transform:'rotate(2deg)'},{transform:'rotate(-1deg)'}],{dur:160,delay:2200});
    a(ptr,[{transform:'rotate(-1deg)'},{transform:'rotate(1deg)'}],{dur:120,delay:2360});
  } },
    "reward": { html: "<div class=\"stage tall\"> <div class=\"chest\"></div> <div class=\"prizes\"> <span class=\"prize\"><i></i></span><span class=\"prize\"><i></i></span><span class=\"prize\"><i></i></span> <span class=\"prize\"><i></i></span><span class=\"prize\"><i></i></span><span class=\"prize\"><i></i></span> </div> <div class=\"bonus\">+120</div> <div class=\"r-cta\">收下</div> </div>", fx: (s) => {
    const chest = s.querySelector('.chest'), num = s.querySelector('.bonus'), cta = s.querySelector('.r-cta');
    a(chest,[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1.1)'}],{dur:268,ease:'cubic-bezier(.45,0,.44,1)'});
    a(chest,[{transform:'scale(1.1)'},{transform:'scale(1)'}],{dur:434,ease:'cubic-bezier(.17,0,.28,1)',delay:268});
    s.querySelectorAll('.prize').forEach((p,i)=>{
      a(p,[
        {opacity:0, transform:'translateY(14px) scale(.9)'},
        {opacity:1, transform:'translateY(-4px) scale(1)'}
      ],{dur:300,ease:E.inn,delay:520+i*83});
      a(p,[{transform:'translateY(-4px) scale(1)'},{transform:'translateY(0) scale(1)'}],{dur:200,ease:E.io,delay:820+i*83});
    });
    a(num,[{opacity:0},{opacity:1}],{dur:200,delay:1100});
    a(num,[{transform:'scale(1)'},{transform:'scale(1.2)'}],{dur:166,delay:1100});
    a(num,[{transform:'scale(1.2)'},{transform:'scale(1)'}],{dur:151,delay:1266});
    a(num,[{transform:'scale(1)'},{transform:'scale(1.2)'}],{dur:166,delay:1417});
    a(num,[{transform:'scale(1.2)'},{transform:'scale(1)'}],{dur:151,delay:1583});
    a(cta,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{dur:300,ease:E.pop,delay:1500});
    a(cta,[{transform:'scale(1)'},{transform:'scale(.95)'}],{dur:100,delay:2000});
    a(cta,[{transform:'scale(.95)'},{transform:'scale(1)'}],{dur:100,delay:2100});
  } },
    "onboarding": { html: "<div class=\"stage tall\"> <div class=\"ob\"> <div class=\"ob-t\">三步开始</div> <div class=\"line l1\">从模板里选一个合拍</div> <div class=\"line l2\">邀请好友一起拍 15 秒</div> <div class=\"line l3\">发布你的第一支作品</div> <div class=\"tap\"></div> <div class=\"ob-cta\">开始体验</div> </div> </div>", fx: (s) => {
    const lines = s.querySelectorAll('.line');
    lines.forEach((l,i)=>{
      a(l,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{dur:600,ease:E.out,delay:i*100});
    });
    const tap = s.querySelector('.tap');
    a(tap,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{dur:300,delay:700});
    [0,1,2].forEach(i=>{
      a(tap,[
        {transform:'scale(1)',opacity:.9},
        {transform:'scale(1.9)',opacity:0}
      ],{dur:1200,ease:E.out,delay:900+i*1200});
    });
    a(s.querySelector('.ob-cta'),[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{dur:300,ease:E.pop,delay:1000});
  } },
    "transition": { html: "<div class=\"stage tall\"> <div class=\"screens\"> <div class=\"scr scrA\"> <b>行程</b> <div class=\"bar\"></div><div class=\"bar s\"></div><div class=\"bar\"></div><div class=\"bar s\"></div><div class=\"bar\"></div><div class=\"bar s\"></div> </div> <div class=\"scr scrB\"> <b>目的地</b> <div class=\"bar\"></div><div class=\"bar\"></div><div class=\"bar s\"></div><div class=\"bar\"></div><div class=\"bar s\"></div><div class=\"bar\"></div> </div> </div> </div>", fx: (s) => {
    const A = s.querySelector('.scrA'), B = s.querySelector('.scrB');
    A.querySelectorAll('.bar').forEach((b,i)=>{
      a(b,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-16px)'}],{dur:400,ease:E.out,delay:i*100});
    });
    a(A.querySelector('b'),[{opacity:1},{opacity:0}],{dur:300,delay:700});
    a(B,[{opacity:0},{opacity:1}],{dur:1,delay:900});
    B.querySelectorAll('.bar').forEach((b,i)=>{
      a(b,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{dur:600,ease:E.out,delay:900+i*100});
    });
    a(B.querySelector('b'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{dur:600,ease:E.out,delay:900});
  } },
    "loading": { html: "<div class=\"stage tall\"> <div class=\"load-box\"> <div class=\"sweep\"></div> <div class=\"check\"><svg viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M5 10.5l3.2 3.2L15 7\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></div> <span>正在抠图…</span> </div> </div>", fx: (s) => {
    const sweep = s.querySelector('.sweep'), check = s.querySelector('.check');
    a(sweep,[{transform:'translateY(0)'},{transform:'translateY(190px)'}],{dur:800,delay:0,ease:'linear'});
    a(sweep,[{transform:'translateY(0)'},{transform:'translateY(190px)'}],{dur:800,delay:800,ease:'linear'});
    a(sweep,[{transform:'translateY(0)'},{transform:'translateY(190px)'}],{dur:800,delay:1600,ease:'linear'});
    a(check,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1)'}],{dur:300,ease:E.pop,delay:2100});
    a(s.querySelector('.load-box span'),[{opacity:1},{opacity:0}],{dur:200,delay:2050});
  } },
    "shake": { html: "<div class=\"stage\"> <div class=\"field\"> <span class=\"fcode\">4 2 8</span> <span class=\"ferr\">不对，再试一次</span> </div> </div>", fx: (s) => {
    const f = s.querySelector('.field'), err = s.querySelector('.ferr');
    a(f,[
      {transform:'translateX(0px)', offset:0},
      {transform:'translateX(-11px)', offset:.1875},
      {transform:'translateX(21px)', offset:.375},
      {transform:'translateX(-18px)', offset:.5},
      {transform:'translateX(14px)', offset:.625},
      {transform:'translateX(-11px)', offset:.75},
      {transform:'translateX(9px)', offset:.875},
      {transform:'translateX(0px)', offset:1}
    ],{dur:320,ease:'linear'});
    a(f,[{borderColor:'#dcdcd6'},{borderColor:'#111112'}],{dur:200});
    a(err,[{opacity:0},{opacity:1}],{dur:200,delay:320});
    a(err,[{opacity:1},{opacity:0}],{dur:300,delay:1500});
    a(f,[{borderColor:'#111112'},{borderColor:'#dcdcd6'}],{dur:300,delay:1500});
  } },
    "counter": { html: "<div class=\"stage\"> <div class=\"numwrap\"> <div class=\"num\">¥<span class=\"cnt\">1,000</span></div> <div class=\"numcap\">今日已瓜分</div> </div> </div>", fx: (s) => {
    const el = s.querySelector('.cnt');
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) * Number(s.getRootNode().host.dataset.tempo || 1) - 400;
      let v;
      if (t <= 0) v = 1000;
      else if (t < 1000) v = 1000 + 3000 * (t / 1000);
      else if (t < 2900) v = 4000;
      else if (t < 3900) v = 4000 + 4000 * ((t - 2900) / 1000);
      else v = 8000;
      el.textContent = fmt(v);
      if (t < 4000 && s.isConnected) s._raf = requestAnimationFrame(tick);
    };
    el.textContent = '1,000';
    s._raf = requestAnimationFrame(tick);
  } },
    "coins": { html: "<div class=\"stage\"> <div class=\"wallet\"><i>¥</i><b>1,280</b></div> <div class=\"coins\"> <span class=\"coin\" style=\"--i:0\"></span><span class=\"coin\" style=\"--i:1\"></span> <span class=\"coin\" style=\"--i:2\"></span><span class=\"coin\" style=\"--i:3\"></span> <span class=\"coin\" style=\"--i:4\"></span><span class=\"coin\" style=\"--i:5\"></span> </div> </div>", fx: (s) => {
    const sr = s.getBoundingClientRect();
    const w = s.querySelector('.wallet').getBoundingClientRect();
    const tx = w.left + w.width / 2 - sr.left;
    const ty = w.top + w.height / 2 - sr.top;
    s.querySelectorAll('.coin').forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const dx = (tx - (r.left + r.width / 2 - sr.left)) * s.offsetWidth/sr.width;
      const dy = (ty - (r.top + r.height / 2 - sr.top)) * s.offsetHeight/sr.height;
      const d = i * 100;
      a(c,[{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(.7)'}],{dur:100,delay:d});
      a(c,[{transform:'translate(0,0) scale(.7)'},{transform:`translate(${dx}px,${dy}px) scale(.7)`}],{dur:500,delay:d});
      a(c,[{opacity:1,transform:`translate(${dx}px,${dy}px) scale(.7)`},
           {opacity:0,transform:`translate(${dx}px,${dy}px) scale(.8)`}],{dur:400,delay:d+500});
    });
  } },
    "slide": { html: "<div class=\"stage\"> <div class=\"slidebox\"> <div class=\"sl a\"> <div class=\"pgp\"> <div class=\"phd\"><span class=\"kick\">Share Now</span><div class=\"hd\">今日合拍</div><div class=\"sub\">和好友拍一段 15 秒的合拍</div></div> <div class=\"hero\"><b>Live</b></div> <div class=\"rows\"> <div class=\"row\"><i></i><b>合拍广场</b><em>12 个新作品</em></div> <div class=\"row\"><i></i><b>我的合拍</b><em>3 个草稿</em></div> <div class=\"row\"><i></i><b>合拍教程</b><em>4 集</em></div> </div> </div> <div class=\"nav\"><span class=\"nav-i on\"></span><span class=\"nav-i\"></span><span class=\"nav-i\"></span><span class=\"nav-i\"></span></div> </div> <div class=\"sl b\"> <div class=\"pgp\"> <div class=\"phd\"><span class=\"kick\">Share Now</span><div class=\"hd\">合拍</div><div class=\"sub\">选一个模板开始</div></div> <div class=\"tiles\"> <div class=\"tile\"><i></i><b>双人合拍</b></div> <div class=\"tile\"><i></i><b>接龙</b></div> <div class=\"tile\"><i></i><b>跟拍</b></div> <div class=\"tile\"><i></i><b>对话</b></div> <div class=\"tile\"><i></i><b>变装</b></div> <div class=\"tile\"><i></i><b>合唱</b></div> </div> </div> <div class=\"nav\"><span class=\"nav-i\"></span><span class=\"nav-i on\"></span><span class=\"nav-i\"></span><span class=\"nav-i\"></span></div> </div> </div> </div>", fx: (s) => {
    const A = s.querySelector('.sl.a'), B = s.querySelector('.sl.b');
    a(B,[{transform:'translateX(100%)',opacity:1},{transform:'translateX(0%)',opacity:1}],{dur:250,ease:'cubic-bezier(.25,0,.25,1)'});
    a(A,[{transform:'translateX(0%)'},{transform:'translateX(-100%)'}],{dur:250,ease:'cubic-bezier(.25,0,.25,1)'});
  } },
    "tint": { html: "<div class=\"stage\"> <div class=\"tagbar\"> <span class=\"tag\">全部</span><span class=\"tag\">我的</span><span class=\"tag\">收藏</span> </div> </div>", fx: (s) => {
    const tags = s.querySelectorAll('.tag');
    a(tags[1],[{backgroundColor:'#efefeb',color:'#5a5a55'},{backgroundColor:'#111112',color:'#ffffff'}],{dur:250});
    a(tags[1],[{transform:'scale(1)'},{transform:'scale(1.04)'}],{dur:250,ease:E.pop});
    a(tags[2],[{backgroundColor:'#efefeb'},{backgroundColor:'#e2e2dc'}],{dur:250,delay:80});
  } },
    "blur": { html: "<div class=\"stage\"> <div class=\"blurcard\"><b>阅读模式</b><div class=\"bb\"></div><div class=\"bb s\"></div><div class=\"bb\"></div></div> </div>", fx: (s) => {
    const c = s.querySelector('.blurcard');
    a(c,[{filter:'blur(10px)',opacity:0},{filter:'blur(0px)',opacity:1}],{dur:600,ease:E.out});
  } },
    "spin": { html: "<div class=\"stage\"> <div class=\"ring\"></div> </div>", fx: (s) => {
    const r = s.querySelector('.ring');
    a(r,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{dur:2000,ease:'linear'});
    a(r,[{transform:'rotate(360deg)'},{transform:'rotate(720deg)'}],{dur:2000,ease:'linear',delay:2000});
  } },
    "hardcut": { html: "<div class=\"stage\"> <div class=\"cells\"> <span class=\"cell\"></span><span class=\"cell\"></span><span class=\"cell\"></span> <span class=\"cell\"></span><span class=\"cell\"></span><span class=\"cell\"></span> </div> </div>", fx: (s) => {
    const cells = [...s.querySelectorAll('.cell')];
    cells.forEach((c, i) => {
      const at = 200 + i * 83;
      a(c,[{backgroundColor:'#ffffff',borderColor:'#e3e3dd'},{backgroundColor:'#111112',borderColor:'#111112'}],{dur:83,ease:'linear',delay:at});
      if (i < cells.length - 1) {
        a(c,[{backgroundColor:'#111112',borderColor:'#111112'},{backgroundColor:'#ffffff',borderColor:'#e3e3dd'}],{dur:83,ease:'linear',delay:at + 83});
      }
    });
  } },
    "jitter": { html: "<div class=\"stage\"> <div class=\"bag\"></div> </div>", fx: (s) => {
    const b = s.querySelector('.bag');
    a(b,[{transform:'scale(1)'},{transform:'scale(1.1)'}],{dur:100});
    let t = 100;
    for (let i = 0; i < 12; i++) {
      const from = i % 2 === 0 ? 1.1 : 1.05;
      const to = i % 2 === 0 ? 1.05 : 1.1;
      a(b,[{transform:`scale(${from})`},{transform:`scale(${to})`}],{dur:50,delay:t,ease:'linear'});
      t += 50;
    }
    a(b,[{transform:'scale(1.1)'},{transform:'scale(1)'}],{dur:100,delay:t});
  } },
    "lottery": { html: "<div class=\"stage tall\"> <div class=\"wheel-wrap\"> <div class=\"wheel\"></div> <span class=\"pointer\"></span> <span class=\"hub\"></span> </div> <div class=\"result\">今日小事：出门走 10 分钟</div> </div>", fx: (s) => {
    const w = s.querySelector('.wheel'), ptr = s.querySelector('.pointer'), hub = s.querySelector('.hub'), res = s.querySelector('.result');
    a(w,[{transform:'rotate(0deg)'},{transform:'rotate(720deg)'}],{dur:2000});
    a(hub,[{transform:'scale(1)'},{transform:'scale(.9)'}],{dur:100,delay:600});
    a(hub,[{transform:'scale(.9)'},{transform:'scale(1)'}],{dur:100,delay:700});
    [[2,200,2000],[-1,160,2200],[1,120,2360]].forEach(([deg,dur,delay]) => {
      a(ptr,[{transform:`rotate(${deg}deg)`},{transform:'rotate(0deg)'}],{dur,delay,ease:'ease-in-out'});
    });
    a(res,[{opacity:0,transform:'translateX(-50%) translateY(16px)'},
           {opacity:1,transform:'translateX(-50%) translateY(0)'}],{dur:400,delay:3200,ease:E.pop});
  } },
    "checkin": { html: "<div class=\"stage tall\"> <div class=\"signin\"> <div class=\"days\"> <span class=\"day on\"></span><span class=\"day on\"></span><span class=\"day on\"></span> <span class=\"day\"></span><span class=\"day\"></span><span class=\"day\"></span><span class=\"day\"></span> </div> <div class=\"scta\">签到</div> </div> <div class=\"confetti\"> <span class=\"conf\"></span><span class=\"conf\"></span><span class=\"conf\"></span><span class=\"conf\"></span> <span class=\"conf\"></span><span class=\"conf\"></span><span class=\"conf\"></span><span class=\"conf\"></span> </div> <div class=\"checkbig\"><svg viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M5 10.5l3.2 3.2L15 7\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></div> </div>", fx: (s) => {
    const panel = s.querySelector('.signin'), ck = s.querySelector('.checkbig'), cta = s.querySelector('.scta');
    const colors = ['#111112','#4a4a46','#8a8a84','#c9c9c3'];
    a(panel,[{transform:'translateY(123px)',opacity:0},{transform:'translateY(0)',opacity:1}],{dur:500,delay:333,ease:'cubic-bezier(.33,0,.67,1)'});
    a(cta,[{backgroundColor:'#efefeb',color:'#5a5a55'},{backgroundColor:'#111112',color:'#ffffff'}],{dur:267,delay:833});
    a(ck,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.5)'}],{dur:267,delay:1033,ease:'cubic-bezier(.33,0,.22,1)'});
    a(ck,[{transform:'scale(1.5)'},{transform:'scale(.9)'}],{dur:167,delay:1300});
    a(ck,[{transform:'scale(.9)'},{transform:'scale(1)'}],{dur:133,delay:1467});
    s.querySelectorAll('.conf').forEach((c, i) => {
      const ang = (-150 + i * 24) * Math.PI / 180;
      const dist = 62 + (i % 4) * 22;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      c.style.background = colors[i % colors.length];
      a(c,[{opacity:0,transform:'translate(0,0) rotate(0deg)'},
           {opacity:1,transform:`translate(${dx*0.55}px,${dy*0.55}px) rotate(80deg)`,offset:.35},
           {opacity:0,transform:`translate(${dx}px,${dy+42}px) rotate(220deg)`}],
        {dur:2400,delay:833 + i * 45,ease:'cubic-bezier(.2,.6,.3,1)'});
    });
  } },
    "match": { html: "<div class=\"stage tall\"> <div class=\"matchwrap\"> <div class=\"avatars\"><span class=\"av\"></span><span class=\"heart\">♥</span><span class=\"av b\"></span></div> <div class=\"matchcopy\">两个人的恋爱空间已就绪</div> </div> </div>", fx: (s) => {
    const av = s.querySelectorAll('.av'), h = s.querySelector('.heart'), copy = s.querySelector('.matchcopy');
    a(av[0],[{transform:'translateX(-26px)',opacity:0},{transform:'translateX(0)',opacity:1}],{dur:600,ease:E.pop});
    a(av[1],[{transform:'translateX(26px)',opacity:0},{transform:'translateX(0)',opacity:1}],{dur:600,ease:E.pop});
    a(h,[{opacity:0,transform:'scale(0)'},{opacity:1,transform:'scale(1)'}],{dur:650,delay:200,ease:'cubic-bezier(.34,1.56,.64,1)'});
    a(h,[{transform:'scale(1)'},{transform:'scale(1.18)'}],{dur:300,delay:850,ease:'ease-in-out'});
    a(h,[{transform:'scale(1.18)'},{transform:'scale(1)'}],{dur:300,delay:1150,ease:'ease-in-out'});
    a(copy,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{dur:450,delay:300});
  } },
    "birthday": { html: "<div class=\"stage tall\"> <div class=\"cake\"> <div class=\"candles\"> <span class=\"candle\"><i class=\"flame\"></i></span> <span class=\"candle\"><i class=\"flame\"></i></span> <span class=\"candle\"><i class=\"flame\"></i></span> </div> <div class=\"top\"></div> <div class=\"body\"></div> </div> <div class=\"wish\">许个愿吧</div> </div>", fx: (s) => {
    const cake = s.querySelector('.cake'), wish = s.querySelector('.wish');
    a(cake,[{opacity:0,transform:'translateY(120px) scale(.33)'},{opacity:1,transform:'translateY(0) scale(1)'}],{dur:717,delay:400,ease:'cubic-bezier(.34,1.56,.64,1)'});
    a(wish,[{opacity:0},{opacity:1}],{dur:283,delay:900});
    s.querySelectorAll('.flame').forEach((f, i) => {
      a(f,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.4) translateY(-8px)'}],{dur:267,delay:2000 + i * 70,ease:'linear'});
    });
  } },
    "stash": { html: "<div class=\"stage tall\"> <div class=\"cabinet\"></div> <div class=\"jar\"></div> </div>", fx: (s) => {
    const jar = s.querySelector('.jar'), cab = s.querySelector('.cabinet');
    a(cab,[{transform:'translateX(-50%) scale(.4)'},{transform:'translateX(-50%) scale(1.02)'}],{dur:400,ease:'ease-in-out'});
    a(cab,[{transform:'translateX(-50%) scale(1.02)'},{transform:'translateX(-50%) scale(1)'}],{dur:200,delay:400,ease:'ease-in-out'});
    a(jar,[{transform:'translateX(-50%) scale(1)'},{transform:'translateX(-50%) translateY(-10px) scale(1.05)'}],{dur:100,delay:100});
    a(jar,[{transform:'translateX(-50%) translateY(-10px) scale(1.05)'},
           {transform:'translateX(-50%) translateY(70px) scale(.3)',opacity:0}],{dur:200,delay:300,ease:'cubic-bezier(.4,0,.6,1)'});
    a(jar,[{opacity:0,transform:'translateX(-50%) translateY(70px) scale(.3)'},
           {opacity:1,transform:'translateX(-50%) translateY(0) scale(1)'}],{dur:300,delay:1900,ease:E.out});
  } },
    "confetti": { html: "<div class=\"stage tall\"> <div class=\"burst\"><span class=\"piece\" data-dx=\"58\" data-dy=\"24\" data-rot=\"40\" style=\"background: rgb(17, 17, 18); width: 4px; height: 12px; transform: translate(58px, 24px) rotate(40deg);\"></span><span class=\"piece\" data-dx=\"69\" data-dy=\"55\" data-rot=\"77\" style=\"background: rgb(59, 59, 63); width: 5px; height: 8px; transform: translate(69px, 55px) rotate(77deg);\"></span><span class=\"piece\" data-dx=\"63\" data-dy=\"94\" data-rot=\"114\" style=\"background: rgb(106, 106, 101); width: 5px; height: 8px; transform: translate(63px, 94px) rotate(114deg);\"></span><span class=\"piece\" data-dx=\"84\" data-dy=\"98\" data-rot=\"151\" style=\"background: rgb(168, 168, 162); width: 4px; height: 8px; transform: translate(84px, 98px) rotate(151deg);\"></span><span class=\"piece\" data-dx=\"54\" data-dy=\"142\" data-rot=\"188\" style=\"background: rgb(17, 17, 18); width: 5px; height: 12px; transform: translate(54px, 142px) rotate(188deg);\"></span><span class=\"piece\" data-dx=\"0\" data-dy=\"82\" data-rot=\"225\" style=\"background: rgb(59, 59, 63); width: 5px; height: 8px; transform: translate(0px, 82px) rotate(225deg);\"></span><span class=\"piece\" data-dx=\"9\" data-dy=\"99\" data-rot=\"262\" style=\"background: rgb(106, 106, 101); width: 4px; height: 8px; transform: translate(9px, 99px) rotate(262deg);\"></span><span class=\"piece\" data-dx=\"-28\" data-dy=\"114\" data-rot=\"299\" style=\"background: rgb(168, 168, 162); width: 5px; height: 8px; transform: translate(-28px, 114px) rotate(299deg);\"></span><span class=\"piece\" data-dx=\"-74\" data-dy=\"108\" data-rot=\"336\" style=\"background: rgb(17, 17, 18); width: 5px; height: 12px; transform: translate(-74px, 108px) rotate(336deg);\"></span><span class=\"piece\" data-dx=\"-74\" data-dy=\"131\" data-rot=\"73\" style=\"background: rgb(59, 59, 63); width: 4px; height: 8px; transform: translate(-74px, 131px) rotate(73deg);\"></span><span class=\"piece\" data-dx=\"-50\" data-dy=\"54\" data-rot=\"110\" style=\"background: rgb(106, 106, 101); width: 5px; height: 8px; transform: translate(-50px, 54px) rotate(110deg);\"></span><span class=\"piece\" data-dx=\"-75\" data-dy=\"33\" data-rot=\"147\" style=\"background: rgb(168, 168, 162); width: 5px; height: 8px; transform: translate(-75px, 33px) rotate(147deg);\"></span><span class=\"piece\" data-dx=\"-91\" data-dy=\"46\" data-rot=\"184\" style=\"background: rgb(17, 17, 18); width: 4px; height: 12px; transform: translate(-91px, 46px) rotate(184deg);\"></span><span class=\"piece\" data-dx=\"-110\" data-dy=\"4\" data-rot=\"221\" style=\"background: rgb(59, 59, 63); width: 5px; height: 8px; transform: translate(-110px, 4px) rotate(221deg);\"></span><span class=\"piece\" data-dx=\"-107\" data-dy=\"-50\" data-rot=\"258\" style=\"background: rgb(106, 106, 101); width: 5px; height: 8px; transform: translate(-107px, -50px) rotate(258deg);\"></span><span class=\"piece\" data-dx=\"-51\" data-dy=\"-3\" data-rot=\"295\" style=\"background: rgb(168, 168, 162); width: 4px; height: 8px; transform: translate(-51px, -3px) rotate(295deg);\"></span><span class=\"piece\" data-dx=\"-47\" data-dy=\"-36\" data-rot=\"332\" style=\"background: rgb(17, 17, 18); width: 5px; height: 12px; transform: translate(-47px, -36px) rotate(332deg);\"></span><span class=\"piece\" data-dx=\"-23\" data-dy=\"-67\" data-rot=\"69\" style=\"background: rgb(59, 59, 63); width: 5px; height: 8px; transform: translate(-23px, -67px) rotate(69deg);\"></span><span class=\"piece\" data-dx=\"-40\" data-dy=\"-81\" data-rot=\"106\" style=\"background: rgb(106, 106, 101); width: 4px; height: 8px; transform: translate(-40px, -81px) rotate(106deg);\"></span><span class=\"piece\" data-dx=\"8\" data-dy=\"-106\" data-rot=\"143\" style=\"background: rgb(168, 168, 162); width: 5px; height: 8px; transform: translate(8px, -106px) rotate(143deg);\"></span><span class=\"piece\" data-dx=\"27\" data-dy=\"-27\" data-rot=\"180\" style=\"background: rgb(17, 17, 18); width: 5px; height: 12px; transform: translate(27px, -27px) rotate(180deg);\"></span><span class=\"piece\" data-dx=\"27\" data-dy=\"-47\" data-rot=\"217\" style=\"background: rgb(59, 59, 63); width: 4px; height: 8px; transform: translate(27px, -47px) rotate(217deg);\"></span><span class=\"piece\" data-dx=\"66\" data-dy=\"-43\" data-rot=\"254\" style=\"background: rgb(106, 106, 101); width: 5px; height: 8px; transform: translate(66px, -43px) rotate(254deg);\"></span><span class=\"piece\" data-dx=\"105\" data-dy=\"-16\" data-rot=\"291\" style=\"background: rgb(168, 168, 162); width: 5px; height: 8px; transform: translate(105px, -16px) rotate(291deg);\"></span><span class=\"piece\" data-dx=\"115\" data-dy=\"-36\" data-rot=\"328\" style=\"background: rgb(17, 17, 18); width: 4px; height: 12px; transform: translate(115px, -36px) rotate(328deg);\"></span><span class=\"piece\" data-dx=\"58\" data-dy=\"20\" data-rot=\"65\" style=\"background: rgb(59, 59, 63); width: 5px; height: 8px; transform: translate(58px, 20px) rotate(65deg);\"></span></div> </div>", fx: (s) => {
    [...s.querySelectorAll('.piece')].forEach((p, i) => {
      const dx = +p.dataset.dx, dy = +p.dataset.dy, rot = +p.dataset.rot;
      a(p, [
        {opacity:0, transform:'translate(0,0) scale(.35) rotate(0deg)'},
        {opacity:.95, offset:.55, transform:`translate(${dx}px,${dy}px) scale(1) rotate(${rot}deg)`},
        {opacity:.3, transform:`translate(${dx}px,${dy}px) scale(1) rotate(${rot}deg)`}
      ], {dur: 900 + (i % 4) * 160, delay: i * 16, ease:'cubic-bezier(.15,.6,.4,1)'});
    });
  } },
    "star-pop": { html: "<div class=\"stage\"> <div class=\"stars3\"><span class=\"star\"></span><span class=\"star\"></span><span class=\"star\"></span></div> </div>", fx: (s) => {
    s.querySelectorAll('.star').forEach((el, i) => {
      const d = i * 200;
      a(el, [{opacity:0, transform:'scale(0) rotate(-40deg)'}, {opacity:1, transform:'scale(1) rotate(0deg)'}],
        {dur:300, delay:d, ease:'cubic-bezier(.25,.15,.25,1)'});
      a(el, [{transform:'rotate(0deg)'}, {transform:'rotate(14deg)'}], {dur:600, delay:d, ease:'linear'});
    });
  } },
    "sparkle": { html: "<div class=\"stage\"> <div class=\"sparkles\"><span class=\"spk\" style=\"left: 14%; top: 16%; width: 14px; height: 14px;\"></span><span class=\"spk\" style=\"left: 40%; top: 9%; width: 10px; height: 10px;\"></span><span class=\"spk\" style=\"left: 68%; top: 20%; width: 10px; height: 10px;\"></span><span class=\"spk\" style=\"left: 24%; top: 40%; width: 14px; height: 14px;\"></span><span class=\"spk\" style=\"left: 56%; top: 46%; width: 10px; height: 10px;\"></span><span class=\"spk\" style=\"left: 84%; top: 34%; width: 10px; height: 10px;\"></span><span class=\"spk\" style=\"left: 12%; top: 66%; width: 14px; height: 14px;\"></span><span class=\"spk\" style=\"left: 46%; top: 74%; width: 10px; height: 10px;\"></span><span class=\"spk\" style=\"left: 79%; top: 62%; width: 10px; height: 10px;\"></span></div> </div>", fx: (s) => {
    [...s.querySelectorAll('.spk')].forEach((el, i) => {
      for (let k = 0; k < 3; k++) {
        a(el, [
          {opacity:.75, transform:'scale(.9)'},
          {opacity:1, transform:'scale(1.15)'},
          {opacity:.75, transform:'scale(.9)'}
        ], {dur:1200, delay:i * 120 + k * 1200, ease:'ease-in-out'});
      }
    });
  } },
    "glow": { html: "<div class=\"stage\"> <div class=\"glow\"></div> <div class=\"glowcore\"></div> </div>", fx: (s) => {
    const g = s.querySelector('.glow'), c = s.querySelector('.glowcore');
    a(g, [{opacity:.12, transform:'scale(.85)'}, {opacity:1, transform:'scale(1)'}], {dur:350, ease:'linear'});
    a(g, [
      {opacity:1, transform:'scale(1)'},
      {opacity:.55, transform:'scale(1.12)'},
      {opacity:.12, transform:'scale(.85)'}
    ], {dur:2333, delay:350, ease:'ease-in-out'});
    a(c, [{opacity:.2, transform:'scale(.6)'}, {opacity:1, transform:'scale(1)'}], {dur:350, ease:'linear'});
    a(c, [{opacity:1, transform:'scale(1)'}, {opacity:.2, transform:'scale(.6)'}], {dur:1300, delay:350, ease:'ease-in-out'});
  } }
  };

  const CSS2 = `
  /* 16 - full-page panel for the horizontal slide (status 34 / home 24 kept clear) */
  .sl{display:block;background:#fbfbf8;overflow:hidden}
  .sl.b{background:#f4f4f0}
  .sl .pgp{position:absolute;inset:0;padding:50px 20px 76px;display:flex;flex-direction:column;gap:16px}
  .sl .phd{flex:none}
  .sl .kick{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#8f8f89}
  .sl .hd{margin:10px 0 0;font-size:23px;line-height:1.15;letter-spacing:-.025em;color:#111112;font-weight:500}
  .sl .sub{margin:7px 0 0;font-size:11.5px;line-height:1.5;color:#5f5f5a}
  .sl .hero{flex:1 1 auto;min-height:0;max-height:300px;margin:0;border-radius:12px;position:relative;overflow:hidden;
    background:linear-gradient(150deg,#e6e6df 0%,#cdcdc6 62%,#b6b6af 100%)}
  .sl .hero b{position:absolute;left:16px;top:14px;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:#4a4a46;font-weight:500}
  .sl .hero:after{content:"";position:absolute;left:16px;bottom:15px;width:124px;height:8px;border-radius:4px;background:rgba(255,255,255,.86)}
  .sl .rows{margin:auto 0 0;display:flex;flex-direction:column;gap:9px;flex:none}
  .sl .row{display:flex;align-items:center;gap:11px;padding:13px 14px;border-radius:10px;background:#fff;border:1px solid #e8e8e2}
  .sl .row i{width:30px;height:30px;border-radius:8px;background:#ececE6;flex:none}
  .sl .row b{font-size:12.5px;font-weight:500;color:#1b1b1d;letter-spacing:-.005em}
  .sl .row em{margin-left:auto;font-style:normal;font-size:10.5px;color:#8a8a84}
  .sl .tiles{margin:0;flex:1 1 auto;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,minmax(0,1fr));gap:11px}
  .sl .tile{border-radius:12px;background:#fff;border:1px solid #e8e8e2;position:relative;overflow:hidden}
  .sl .tile i{position:absolute;left:12px;top:12px;right:12px;bottom:38px;border-radius:8px;background:#ececE6}
  .sl .tile b{position:absolute;left:13px;bottom:13px;font-size:12px;font-weight:500;color:#1b1b1d}

  /* 19 - progress bar at page scale: 10px thick, 70% of 390 = 273 */
  .prog{width:100%;display:flex;flex-direction:column;align-items:center;gap:14px}
  .prog .track{width:273px;height:10px;border-radius:5px;background:#dcdcd6}
  .prog .fill{border-radius:5px}
  .prog .pcap{font-size:13px}
  .prog .plabel{font-size:11px;letter-spacing:.06em}
  `;

  const CSS3 = `
  /* 21 coins - wallet up top, coins fly up from a pile near the middle */
  .wallet{left:50%;right:auto;top:96px;transform:translateX(-50%);width:138px;height:64px;border-radius:14px;
    background:#fff;border:1px solid #e2e2dd;display:flex;align-items:center;gap:10px;padding:0 15px;
    box-shadow:0 20px 44px -36px rgba(0,0,0,.85)}
  .wallet i{width:28px;height:28px;border-radius:50%;background:#111112;color:#fff;font-style:normal;
    font-size:13px;display:grid;place-items:center;flex:none}
  .wallet b{font:500 15px ui-monospace,Menlo,monospace;letter-spacing:-.02em;color:#111112}
  .coins{left:calc(50% - 18px);right:auto;bottom:210px;width:1px;height:1px}
  .coin{width:26px;height:26px}
  /* 22 spin */
  .ring{width:236px;height:236px}
  /* 23 confetti pieces are sized in prepare() */
  /* 24 star-pop */
  .stars3{gap:30px}
  .star{width:46px;height:46px}
  /* 25 sparkle spreads over the page (positions live in the markup) */
  .sparkles{position:absolute;inset:0;width:auto;height:auto}
  .spk{border-radius:0;background:#111112;
    clip-path:polygon(50% 0%,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0% 50%,40% 40%)}
  /* 26 glow */
  .glow{width:264px;height:264px}
  .glowcore{width:42px;height:42px}
  /* 27 reward */
  .chest{top:260px;width:76px;height:68px}
  .chest:after{top:23px}
  .chest:before{top:30px;width:13px;height:13px}
  .prizes{top:346px;width:172px;left:calc(50% - 86px);right:auto;flex-wrap:wrap;gap:12px}
  .prize{width:44px;height:44px}
  .bonus{top:466px;font-size:17px}
  .r-cta{bottom:36px;width:132px;height:38px;font-size:12px}
  /* 28 onboarding */
  .ob{width:300px;align-items:stretch;gap:11px}
  .ob-t{font-size:23px;line-height:1.2;letter-spacing:-.025em;font-weight:500;color:#111112;margin-bottom:5px}
  .ob .line{height:auto;width:100%;background:none;border-radius:0;font-size:13px;line-height:1.5;color:#3b3b3f;text-align:left}
  .ob-cta{width:100%;height:44px;margin-top:24px;font-size:12px}
  .tap{top:auto;bottom:2px}
  /* 29 transition - two real pages */
  .screens{position:absolute;inset:0;width:auto;height:auto}
  .scr{position:absolute;inset:0;border:0;border-radius:0;padding:52px 20px 42px;background:#fbfbf8}
  .scr b{font-size:23px;line-height:1.2;letter-spacing:-.025em;font-weight:500;margin-bottom:18px}
  .scr .bar{height:10px;border-radius:5px;background:#ececE6;margin-bottom:10px}
  .scr .bar.s{width:62%}
  .scrB{background:#f4f4f0}
  /* 30 loading */
  .load-box{width:264px;height:186px;border-radius:8px}
  .load-box span{font-size:12px}
  .sweep{height:2px}
  .check{width:46px;height:46px}
  .check svg{width:21px;height:21px}
  /* 31 lottery (also lifts 20 wheel to phone scale) */
  .wheel-wrap{width:236px;height:236px;transform:translateY(-26px)}
  .wheel{width:214px;height:214px}
  .hub{width:42px;height:42px}
  .pointer{top:4px;margin-left:-8px;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:16px solid var(--ink)}
  .result{bottom:64px;padding:9px 16px;font-size:12.5px}
  /* 32 checkin */
  .signin{top:280px}
  .checkbig{top:410px;width:52px;height:52px;margin-left:-26px}
  .checkbig svg{width:21px;height:21px}
  /* 33 match */
  .avatars{gap:22px}
  .av{width:84px;height:84px}
  .heart{font-size:30px;line-height:1;letter-spacing:0}
  .matchcopy{font-size:13px;margin-top:26px}
  /* 34 birthday */
  .cake{bottom:190px;width:152px;height:104px}
  .cake .body{height:70px}
  .cake .top{bottom:66px;height:15px}
  .candles{top:-18px;gap:14px}
  .candle{width:6px;height:24px}
  .flame{width:8px;height:13px;margin-left:-4px;top:-12px}
  .wish{bottom:152px;font-size:12px}
  /* 35 stash */
  .cabinet{bottom:150px;width:212px;height:132px}
  .jar{bottom:206px;width:62px;height:80px;border-radius:4px 4px 8px 8px}
  `;

  const SHADES = ['#111112', '#3b3b3f', '#6a6a65', '#a8a8a2'];

  function prepare(id, sr) {
    if (id === 'confetti') {
      const box = sr.querySelector('.burst');
      if (!box) return;
      box.innerHTML = '';
      for (let i = 0; i < 26; i++) {
        const ang = (i / 26) * Math.PI * 2 + (i % 3) * 0.18;
        const dist = 78 + (i % 5) * 26;
        const dx = Math.round(Math.cos(ang) * dist);
        const dy = Math.round(Math.sin(ang) * dist) + 30;
        const rot = 40 + (i * 37) % 300;
        const p = document.createElement('span');
        p.className = 'piece';
        p.style.background = SHADES[i % SHADES.length];
        p.style.width = (i % 3 === 0 ? 7 : 9) + 'px';
        p.style.height = (i % 4 === 0 ? 16 : 11) + 'px';
        p.dataset.dx = dx; p.dataset.dy = dy; p.dataset.rot = rot;
        p.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + rot + 'deg)';
        box.appendChild(p);
      }
    }
    if (id === 'sparkle') {
      const box = sr.querySelector('.sparkles');
      if (!box || box.children.length) return;
      const pos = [[18, 22], [62, 12], [104, 26], [36, 58], [86, 64], [128, 50], [22, 88], [70, 96], [118, 88]];
      pos.forEach(([x, y], i) => {
        const el = document.createElement('span');
        el.className = 'spk';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        const size = (i % 3 === 0 ? 6 : 4) + 'px';
        el.style.width = size;
        el.style.height = size;
        box.appendChild(el);
      });
    }
  }

  function kill(sr) {
    sr.querySelectorAll('*').forEach((el) => {
      if (el.getAnimations) el.getAnimations().forEach((an) => { try { an.cancel(); } catch (e) {} });
    });
  }

  function render(id, host) {
    const def = DEFS[id];
    if (!def || !host) return null;
    const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });
    sr.innerHTML = '<style>' + CSS + CSS2 + CSS3 + '</style>' + def.html;
    const polish=document.createElement('style');
    polish.textContent=`
      .stage{border:0;border-radius:18px;font-family:system-ui,sans-serif}
      .dlg,.field,.thumb,.blurcard,.pane,.ls-row,.load-box,.signin,.sheet,.press-btn,.mini,.r-cta,.ob-cta{border-radius:12px}
      .press-btn{width:150px;height:46px;letter-spacing:.04em;font-size:15px}
      .sw .chip{min-width:144px;height:46px;font-size:16px;border-radius:14px}.sw-line{font-size:16px}.sw-area{height:105px}
      .num,.pu-num{font-size:34px;letter-spacing:-.04em}
      .dlg-t,.blurcard b{font-size:16px;font-weight:600}
      .dlg,.field,.load-box,.signin,.blurcard{box-shadow:0 12px 30px -14px #15152533}
      .pu{background:white;padding:18px 26px;border:1px solid #e1e1e4;border-radius:20px;box-shadow:0 9px 22px -16px #16161b40}
      .pu-ico{display:none}.pu-ico:first-child{display:grid;border-radius:50%;background:#1b1b1e;color:white}
      .pu-ico i{display:none}.pu-ico:first-child:after{content:'★';font-size:18px}
      .cake .body{border:0;border-radius:9px;background:linear-gradient(#29292f 0 24%,#f9f9fc 24% 34%,#6c6c76 34% 56%,#eeeef3 56% 68%,#414149 68%);box-shadow:0 10px 15px #10101616}
      .cake .top{height:18px;bottom:61px;border-radius:50%;background:#80808a;border:0}
      .candles{z-index:2}.candle{height:26px;width:7px;background:repeating-linear-gradient(135deg,#e2e2e6 0 4px,#383844 4px 8px)}
      .flame{height:16px;width:12px;top:-19px;border-radius:80% 15% 60% 50%;background:#292930;rotate:-20deg}
      .wish{font-size:16px;font-weight:600;letter-spacing:.06em}
      .cabinet{border:9px solid #35353a;border-radius:14px;background:repeating-linear-gradient(90deg,#fff 0 58px,#dddde1 58px 64px);box-shadow:inset 0 12px 20px #19191d1a,0 10px 10px #14141a11}
      .jar{border:2px solid #26262a;border-radius:8px;background:linear-gradient(#fff 0 42%,#83838b 42%);display:grid;place-items:center}
      .jar:before{content:'';position:absolute;top:-9px;width:90%;height:12px;background:#242428;border-radius:4px}
      .jar:after{content:'✦';padding-top:24px;font-size:24px;color:white}
      .prize,.prize i,.chest{border-radius:10px}.prize i{width:17px;height:17px;rotate:45deg;border-radius:4px}
      .prize:nth-child(even) i{background:#8b8b99;border-radius:50%}
      .chest{background:linear-gradient(90deg,#222228 0 16%,#787884 16% 25%,#222228 25% 75%,#787884 75% 84%,#222228 84%)}
      .day{display:grid;place-items:center;border-radius:7px}.day.on{background:#1c1c20;color:white}.day.on:after{content:'✓'}
      .bag:after{content:'✦';display:grid;place-items:center;height:100%;font-size:24px;color:white}
      .av{background:radial-gradient(circle at 50% 38%,#fff 0 18%,transparent 19%),radial-gradient(circle at 50% 100%,#fff 0 32%,transparent 33%),#afafb4}
      .av.b{background-image:radial-gradient(circle at 50% 38%,#fff 0 18%,transparent 19%),radial-gradient(circle at 50% 100%,#fff 0 32%,transparent 33%);background-color:#54545d}
      .wallet{top:54px}.coins{bottom:120px}.coin{display:grid;place-items:center}.coin:after{content:'¥'}
      .chest{top:42px}.prizes{top:132px}.bonus{top:256px}
      .signin{top:120px}.checkbig{top:56px;margin-left:-26px}.cake{bottom:126px}.wish{bottom:76px}
      .cabinet{bottom:76px}.jar{bottom:132px}
      .glowcore{width:70px;height:70px;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}
      .spk{scale:1.7}
      .nav-i,.ph,.ls-row i{border-radius:8px}
      .ls-row,.mini,.chip,.tag,.sw-line{font-size:14px}
      .tag{height:38px}.thumb.big{left:50%;top:50%;margin:-66px 0 0 -98px}
      .field{border-color:#b7b7b9}

      .burst:before{content:'Well done!';position:absolute;inset:0;display:grid;place-items:center;font-size:23px;font-weight:650}
      .hub:after{content:'✦';display:grid;place-items:center;height:100%;font-size:20px}
      .star{background:#242427}
      .piece{border-radius:2px}
    `;
    sr.append(polish);
    prepare(id, sr);
    const stage = sr.querySelector('.stage');
    if (!stage) return null;
    const h = host.clientHeight;
    const w = host.clientWidth;
    if (h) stage.style.height = h + 'px';
    if (w) stage.style.width = w + 'px';
    stage.style.maxWidth = '100%';
    stage.style.background = 'transparent';
    const ctx = { _timers: [], _open: false };
    const play = () => {
      kill(sr);
      (ctx._timers || []).forEach(clearTimeout);
      ctx._timers = [];
      try { def.fx(stage, ctx); } catch (e) { console.warn('motion', id, e); }
    };
    const raf=requestAnimationFrame(play);
    return { play, stage, root: sr, destroy(){ cancelAnimationFrame(raf); cancelAnimationFrame(stage._raf); ctx._timers.forEach(clearTimeout); kill(sr); } };
  }

  window.MOTION = { render, ids: Object.keys(DEFS) };
})();
