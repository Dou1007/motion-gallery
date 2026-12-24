/* DingTalk-sourced demos: black & white recreations rendered on demand. */
(function () {
  const CSS = `
  .dd-stage{position:absolute;inset:0;display:grid;place-items:center;background:#f4f4f4;overflow:hidden}
  .dd-title{font:600 15px/1 -apple-system,"PingFang SC",sans-serif;letter-spacing:-.01em;color:#0e0e10;opacity:0}
  .dd-opts{display:flex;flex-direction:column;gap:10px;width:286px}
  .dd-opt{height:44px;border-radius:2px;background:#fff;border:1px solid #deded8;font:12px/1 -apple-system,"PingFang SC",sans-serif;display:flex;align-items:center;padding:0 9px;color:#6b6b66}
  .dd-panel{width:252px;height:150px;border-radius:3px;background:#fff;border:1px solid #deded8;padding:12px}
  .dd-bar{height:9px;border-radius:1px;background:#e9e9e4;margin-bottom:7px}
  .dd-bar.s{width:56%}
  .dd-badges{display:flex;gap:9px;align-items:center}
  .dd-badge{width:46px;height:46px;border-radius:50%;background:#0e0e10;opacity:0;transform:scale(.6)}
  .dd-page{width:200px;height:120px;border:1px solid #deded8;background:#fff;padding:12px;display:flex;flex-direction:column;gap:7px;justify-content:center}
  .dd-line{height:6px;background:#e4e4de;border-radius:1px;opacity:0;transform:translateY(10px)}
  .dd-line.a{width:78%}.dd-line.b{width:64%}.dd-line.c{width:70%}.dd-line.d{width:52%}
  .dd-bubble{position:absolute;width:96px;height:34px;border-radius:16px;background:#0e0e10;opacity:0;transform:translateY(10px)}
  .dd-bubble.i{left:26px;bottom:76px}
  .dd-bubble.ii{right:20px;top:46px}
  .dd-dot{width:18px;height:18px;border-radius:50%;background:#fff;border:1px solid #0e0e10;opacity:0;position:absolute}
  .dd-mask{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-dialog{position:relative;width:268px;height:176px;border-radius:4px;background:#fff;border:1px solid #d8d8d2;box-shadow:0 10px 26px rgba(0,0,0,.12);padding:12px;opacity:0}
  .dd-dialog .dd-bar{background:#e9e9e4}
  .dd-dialog .dd-bar.s{width:44%}
  .dd-toast{position:absolute;bottom:26px;width:110px;height:26px;border-radius:14px;background:#0e0e10;opacity:0;transform:translateY(8px)}
  .dd-scale{width:70px;height:70px;border-radius:12px;background:#0e0e10}
  .dd-block{width:130px;height:16px;border-radius:2px;background:#deded8}
  .dd-btn{position:relative;width:150px;height:40px;border-radius:4px;background:#fff;border:1px solid #cfcec8;display:grid;place-items:center;overflow:hidden}
  .dd-btn i{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-btn b{position:relative;font:12px/1 -apple-system,"PingFang SC",sans-serif;font-weight:500;color:#0e0e10}
  .dd-float{width:44px;height:44px;border-radius:50%;background:#0e0e10}
  .dd-dlg2{width:268px;height:168px;border-radius:4px;background:#fff;border:1px solid #d8d8d2;padding:12px;display:flex;flex-direction:column;gap:7px;align-items:center}
  .dd-ico{width:26px;height:26px;border-radius:50%;background:#0e0e10;margin-bottom:2px}
  .dd-t2{width:70px;height:8px;border-radius:1px;background:#e2e2dc}
  .dd-card2{width:130px;height:34px;border-radius:3px;background:#f0f0eb;border:1px solid #e2e2dc}
  .dd-star{width:46px;height:46px;border-radius:10px;background:#0e0e10;opacity:0;transform:scale(.5)}
  .dd-chest{width:96px;height:78px;border-radius:6px;background:#0e0e10;opacity:0}
  .dd-breathe{width:190px;height:52px;border-radius:6px;background:#0e0e10}
  .dd-deck{position:relative;width:300px;height:210px}
  .dd-pcard{position:absolute;left:60px;top:60px;width:180px;height:120px;border-radius:4px;background:#fff;border:1px solid #d8d8d2;box-shadow:0 6px 14px rgba(0,0,0,.08);opacity:0}
  .dd-pcard.b{left:26px;top:22px;transform:rotate(-5deg)}
  .dd-pcard.c{left:78px;top:14px;transform:rotate(6deg)}
  .dd-tag{width:86px;height:8px;border-radius:1px;background:#e2e2dc}
  .dd-toastbox{width:240px;height:58px;border-radius:6px;background:#0e0e10;opacity:0}
  .dd-sel{width:74px;height:74px;border-radius:50%;background:#fff;border:2px solid #0e0e10}
  .dd-pulse{width:34px;height:34px;border-radius:50%;background:#0e0e10}
  .dd-bricks{position:relative;width:200px;height:132px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px}
  .dd-brick{width:120px;height:20px;border-radius:3px;background:#d9d9d3}
  .dd-brick.y{background:#0e0e10}
  .dd-glow{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(0,0,0,.16),rgba(0,0,0,0) 68%);opacity:0;position:absolute;top:14px}
  .dd-h{display:block;font:600 15px/1.3 -apple-system,"PingFang SC",sans-serif;color:#0e0e10;margin:2px 0 12px}
.dd-cta{display:block;height:38px;border-radius:8px;background:#0e0e10;color:#fff;font:12px/38px -apple-system,"PingFang SC",sans-serif;text-align:center;font-style:normal;margin-top:14px}
.dd-prize{width:64px;height:64px;border-radius:10px;background:#0e0e10;opacity:0;position:absolute;top:44px}
  .dd-letter{position:relative;width:286px;height:196px;background:#fff;border:1px solid #deded8;border-radius:3px;padding:12px;display:flex;flex-direction:column;gap:7px;overflow:hidden}
  .dd-letter .ph{width:100%;height:42px;background:#e9e9e4;border-radius:2px;transform-origin:center}
  .dd-letter .ln{height:6px;border-radius:1px;background:#e4e4de;opacity:0;transform:translateY(10px)}
  .dd-giftbox{width:96px;height:82px;border-radius:5px;background:#0e0e10;opacity:0}
  .dd-burst{position:absolute;width:8px;height:8px;background:#0e0e10;border-radius:1px;opacity:0}
  .dd-ring{width:96px;height:96px;border-radius:50%;border:6px solid #0e0e10;border-top-color:transparent;opacity:0}
  .dd-morph{width:300px;height:180px;border-radius:0;background:#fff;border:1px solid #deded8;opacity:0}
  .dd-disc{width:104px;height:104px;border-radius:50%;background:repeating-radial-gradient(circle,#0e0e10 0 6px,#2b2b2b 6px 7px);position:relative}
  .dd-arm{position:absolute;right:-16px;top:-14px;width:4px;height:56px;background:#0e0e10;transform-origin:top center;transform:rotate(-24deg)}
  .dd-env{width:76px;height:52px;border-radius:3px;background:#fff;border:1px solid #d8d8d2;position:relative;transform-origin:50% 0%}
  .dd-env::after{content:'';position:absolute;inset:0;border-top:1px solid #d8d8d2;transform:rotate(0deg)}
  .dd-screen{position:absolute;inset:0;background:#0e0e10;opacity:1}
  .dd-screen.b{background:#3a3a3e;opacity:0}
  .dd-lbtn{width:120px;height:38px;border-radius:6px;background:#0e0e10;display:grid;place-items:center;color:#fff;font:12px/1 -apple-system,sans-serif}
  .dd-check{width:26px;height:26px;border-radius:50%;background:#0e0e10;transform:scale(0)}
  .dd-flame{width:46px;height:58px;border-radius:50% 50% 45% 45%;background:#0e0e10}
  .dd-num{font:600 26px/1 -apple-system,sans-serif;color:#0e0e10;transform:scale(2);opacity:0}
  .dd-egg{width:76px;height:96px;border-radius:50% 50% 48% 48%;background:#0e0e10;transform-origin:50% 100%}
  .dd-entry{width:52px;height:52px;border-radius:12px;background:#0e0e10;position:relative}
  .dd-menu{position:absolute;width:150px;height:0;overflow:hidden;background:#fff;border:1px solid #deded8;border-radius:4px;top:60px;left:-49px}
  .dd-menu i{display:block;height:22px;border-bottom:1px solid #eee;opacity:0}
  .dd-mus{display:flex;gap:8px}
  .dd-mitem{width:46px;height:46px;border-radius:8px;background:#fff;border:1px solid #deded8;display:grid;place-items:center;font:12px/1 -apple-system,sans-serif;color:#6b6b66}
  .dd-mitem.on{background:#0e0e10;color:#fff;border-color:#0e0e10;transform:scale(1.2)}
  .dd-gift{width:48px;height:48px;border-radius:8px;background:#0e0e10}
  .dd-stars{display:flex;gap:8px}
  .dd-star2{width:16px;height:16px;background:#0e0e10;transform:rotate(45deg) scale(0)}
  .dd-prog{width:150px;height:6px;border-radius:3px;background:#e2e2dc;overflow:hidden}
  .dd-prog i{display:block;height:100%;width:0;background:#0e0e10}
  .dd-book{width:268px;height:168px;border-radius:4px;background:#fff;border:1px solid #deded8;padding:12px;opacity:0}
  .dd-book .l{height:7px;border-radius:1px;background:#e6e6e0;margin-bottom:7px;opacity:0}
  .dd-tabs{display:flex;gap:14px}
  .dd-tab{width:34px;height:34px;border-radius:10px;background:#e4e4de;display:grid;place-items:center;font:12px/1 -apple-system,sans-serif;color:#6b6b66;position:relative}
  .dd-tab.on{background:#0e0e10;color:#fff}
  .dd-side{width:112px;height:120px;background:#fff;border:1px solid #deded8;border-radius:3px;position:absolute;left:0;top:0;box-shadow:6px 0 18px rgba(0,0,0,.08)}
  .dd-scroll{width:150px;height:110px;background:#fff;border:1px solid #deded8;border-radius:3px;position:relative;overflow:hidden}
  .dd-scroll .bar2{position:absolute;right:3px;top:6px;width:4px;height:44px;border-radius:2px;background:#0e0e10;opacity:0}
  .dd-tint{width:150px;height:40px;border-radius:6px;border:1px solid #cfcec8;background:#fff;display:grid;place-items:center;font:12px/1 -apple-system,sans-serif;color:#0e0e10}
  .dd-sk{width:170px;display:flex;flex-direction:column;gap:8px}
  .dd-sk i{display:block;height:12px;border-radius:2px;background:#e6e6e0}
  .dd-sk i:first-child{width:70%;height:34px}
  .dd-spincard{width:120px;height:150px;border-radius:6px;background:#fff;border:1px solid #deded8;box-shadow:0 10px 24px rgba(0,0,0,.1);transform-style:preserve-3d}
  .dd-task{width:170px;height:40px;border-radius:5px;background:#fff;border:1px solid #deded8;overflow:hidden}
  .dd-task .in{height:96px;padding:10px}
  .dd-task .in b{display:block;height:8px;border-radius:1px;background:#e6e6e0;margin-bottom:8px}
  .dd-clouds{position:relative;width:190px;height:110px;overflow:hidden}
  .dd-cloud{position:absolute;height:14px;border-radius:8px;background:#e9e9e4}
  .dd-invite{width:190px;height:52px;border-radius:19px;background:#0e0e10}
  /* ---- ShopSpark 商业化 (2026-12-10) ---- */
  .dd-spw{position:relative;width:100%;height:100%;display:grid;place-items:center}
  .dd-gift2{position:relative;width:150px;height:126px}
  .dd-gift2 .box{position:absolute;left:0;right:0;bottom:0;height:96px;border-radius:8px;background:linear-gradient(160deg,#2b2b2b,#0e0e10)}
  .dd-gift2 .lid{position:absolute;left:-7px;right:-7px;top:6px;height:34px;border-radius:6px;background:#1b1b1d}
  .dd-gift2 .tag{position:absolute;right:-16px;top:-8px;padding:4px 9px;border-radius:999px;background:#fff;color:#0e0e10;
    font:600 9px/1 -apple-system,sans-serif;letter-spacing:.12em;border:1px solid #0e0e10}
  .dd-coupon{position:absolute;width:236px;height:138px;border-radius:12px;background:#fff;border:1px solid #0e0e10;
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;opacity:0;
    box-shadow:0 26px 54px -36px rgba(0,0,0,.6)}
  .dd-coupon:before{content:"";position:absolute;left:18px;right:18px;bottom:52px;border-top:1px dashed #cfcfc9}
  .dd-coupon .cl{font:600 22px/1 -apple-system,sans-serif;letter-spacing:.02em;color:#0e0e10}
  .dd-coupon .cs{margin-top:16px;font:12px/1 -apple-system,sans-serif;color:#6b6b66}
  .dd-coupon .ct{position:absolute;right:16px;bottom:14px;font:600 11px/1 ui-monospace,Menlo,monospace;color:#0e0e10}
  .dd-claim{position:absolute;bottom:104px;width:212px;height:44px;border-radius:10px;background:#0e0e10;color:#fff;
    font:500 12px/44px -apple-system,sans-serif;letter-spacing:.14em;text-align:center;opacity:0}
  .dd-rain{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .dd-coin2{position:absolute;top:-30px;width:26px;height:26px;border-radius:50%;
    background:linear-gradient(150deg,#3b3b3f,#0e0e10);opacity:0}
  .dd-bigcoin{position:absolute;top:206px;width:124px;height:124px;border-radius:50%;opacity:0;
    background:radial-gradient(circle at 40% 34%,#3b3b3f,#0e0e10);color:#fff;
    font:600 22px/124px ui-monospace,Menlo,monospace;text-align:center;letter-spacing:-.02em}
  .dd-price{position:absolute;top:372px;display:flex;align-items:baseline;gap:12px;opacity:0}
  .dd-price s{font:13px ui-monospace,Menlo,monospace;color:#8a8a84}
  .dd-price b{font:600 25px/1 ui-monospace,Menlo,monospace;color:#0e0e10;letter-spacing:-.02em}
  .dd-get{position:absolute;bottom:112px;width:224px;height:46px;border-radius:10px;background:#0e0e10;color:#fff;
    font:500 12px/46px -apple-system,sans-serif;letter-spacing:.12em;text-align:center;opacity:0}
  .dd-crown{position:absolute;top:244px;width:104px;height:82px;background:#0e0e10;opacity:0;
    clip-path:polygon(50% 0%,64% 36%,100% 24%,84% 78%,16% 78%,0% 24%,36% 36%)}
  .dd-spark{position:absolute;width:8px;height:8px;border-radius:50%;background:#0e0e10;opacity:0}
  .dd-ok{position:absolute;top:370px;font:600 19px/1.2 -apple-system,sans-serif;color:#0e0e10;letter-spacing:-.01em;opacity:0}
  .dd-oksub{position:absolute;top:400px;font:12px/1.5 -apple-system,sans-serif;color:#6b6b66;opacity:0}
  .dd-okbtn{position:absolute;bottom:118px;width:224px;height:46px;border-radius:10px;background:#0e0e10;color:#fff;
    font:500 12px/46px -apple-system,sans-serif;letter-spacing:.12em;text-align:center;opacity:0}
  /* Popmaker · 地图进入/退出 */
  .dd-map{position:absolute;inset:0;background:linear-gradient(180deg,#f2f2ee,#e7e7e1);overflow:hidden}
  .dd-map i{position:absolute;background:#dedeD8;border-radius:3px}
  .dd-map .rd1{left:-30px;top:210px;width:460px;height:14px;transform:rotate(-8deg)}
  .dd-map .rd2{left:120px;top:-40px;width:12px;height:520px;transform:rotate(12deg)}
  .dd-map .rd3{left:-20px;top:430px;width:440px;height:10px;transform:rotate(6deg)}
  .dd-map .pin{left:178px;top:300px;width:34px;height:34px;border-radius:50% 50% 50% 4px;background:#0e0e10;transform:rotate(45deg)}
  .dd-flash{position:absolute;inset:0;background:#fff;opacity:0}
  .dd-mtop{position:absolute;left:22px;right:22px;top:56px;opacity:0}
  .dd-mtop b{display:block;font:500 18px/1.2 -apple-system,sans-serif;color:#0e0e10;letter-spacing:-.01em}
  .dd-mtop u{display:block;margin-top:8px;width:120px;height:8px;border-radius:4px;background:#dcdcd6}
  .dd-mcard{position:absolute;left:22px;right:22px;height:66px;border-radius:12px;background:#fff;border:1px solid #e4e4de;opacity:0;
    box-shadow:0 18px 40px -34px rgba(0,0,0,.5)}
  .dd-mcard.a{top:150px}
  .dd-mcard.b{top:228px}
  .dd-mcard.c{top:306px}
  .dd-mcard:before{content:"";position:absolute;left:14px;top:16px;width:34px;height:34px;border-radius:9px;background:#ececE6}
  .dd-mcard:after{content:"";position:absolute;left:58px;top:20px;right:80px;height:9px;border-radius:4px;background:#ececE6}
  /* HiNoter · 全屏试用弹窗 / 录音按钮展开 */
  .dd-tp{position:absolute;inset:0;background:#fff}
  .dd-tp .tp-t{position:absolute;left:0;right:0;top:150px;text-align:center;font:600 24px/1.2 -apple-system,sans-serif;
    color:#0e0e10;letter-spacing:-.02em}
  .dd-tp .tp-l{position:absolute;left:0;right:0;top:330px;text-align:center;font:13px/1.4 -apple-system,sans-serif;color:#6b6b66;opacity:0}
  .dd-steps{position:absolute;left:44px;right:44px;top:380px;display:flex;justify-content:space-between;opacity:0}
  .dd-steps i{width:74px;height:74px;border-radius:16px;background:#0e0e10}
  .dd-steps i:nth-child(2){opacity:.55}
  .dd-steps i:nth-child(3){opacity:.85}
  .dd-tp-cta{position:absolute;left:32px;right:32px;bottom:120px;height:50px;border-radius:12px;background:#0e0e10;color:#fff;
    font:500 13px/50px -apple-system,sans-serif;text-align:center;letter-spacing:.1em;opacity:0}
  .dd-tp .burst2{position:absolute;left:50%;top:300px;width:1px;height:1px}
  .dd-conf2{position:absolute;width:7px;height:7px;border-radius:1px;background:#0e0e10;opacity:0}
  .dd-rec{position:absolute;inset:0;display:grid;place-items:center}
  .dd-veil{position:absolute;inset:0;background:rgba(14,14,16,.92)}
  .dd-grad{position:absolute;width:230px;height:230px;border-radius:50%;
    background:radial-gradient(circle at 42% 36%,#eeeEe8,#b9b9b3 74%)}
  .dd-dot{position:absolute;width:46px;height:46px;border-radius:50%;background:#0e0e10;z-index:3;box-shadow:0 0 0 4px #fff;opacity:1}
  .dd-ring2{position:absolute;width:150px;height:150px;border-radius:50%;border:10px solid #fff;opacity:0;z-index:4}
  /* TalkChinese · 圆形展开开场 / 角色轮播 */
  .dd-splashbg{position:absolute;inset:0;background:#0e0e10}
  .dd-circle{position:absolute;left:50%;top:52%;width:1040px;height:1040px;margin:-520px 0 0 -520px;
    border-radius:50%;background:#fff;transform:scale(0)}
  .dd-intro{position:absolute;left:0;right:0;top:290px;text-align:center}
  .dd-intro .logo{width:66px;height:66px;border-radius:18px;background:#0e0e10;margin:0 auto 20px;opacity:0}
  .dd-intro .bline{font:600 23px/1.2 -apple-system,sans-serif;color:#0e0e10;letter-spacing:-.02em;opacity:0}
  .dd-intro .tline{height:10px;border-radius:5px;background:#e2e2dc;margin:16px auto 0;opacity:0}
  .dd-intro .t1{width:250px}.dd-intro .t2{width:290px}.dd-intro .t3{width:210px}.dd-intro .t4{width:265px}
  .dd-notice{position:absolute;left:0;right:0;top:40%;display:flex;justify-content:center;gap:18px}
  .dd-role{width:196px;height:290px;border-radius:20px;background:#0e0e10;position:relative}
  .dd-role:after{content:"";position:absolute;left:22px;right:22px;bottom:22px;height:12px;border-radius:6px;background:rgba(255,255,255,.5)}
  .dd-role.b{background:#3b3b3f}
  .dd-mask2{position:absolute;inset:0;background:#0e0e10}
  /* TalkChinese · 课程卡展开+文字轮播 / 星星点击换 IP；HiNoter · 首次录音引导 */
  .dd-cc{position:absolute;left:26px;right:26px;top:330px;border-radius:16px;background:#fff;border:1px solid #e4e4de;overflow:hidden}
  .dd-cc .h{display:flex;align-items:center;gap:12px;height:64px;padding:0 16px}
  .dd-cc .h i{width:34px;height:34px;border-radius:9px;background:#0e0e10}
  .dd-cc .h b{flex:1;font:500 14px/1 -apple-system,sans-serif;color:#0e0e10}
  .dd-cc .h u{width:16px;height:16px;border-right:2px solid #0e0e10;border-bottom:2px solid #0e0e10;
    transform:rotate(45deg);margin-right:4px;text-decoration:none}
  .dd-cc .body{position:relative;height:0;overflow:hidden}
  .dd-cc .ln{position:absolute;left:16px;right:16px;height:52px;display:flex;align-items:center;
    font:500 17px/1 -apple-system,sans-serif;color:#9a9a93;letter-spacing:-.01em;transform-origin:left center}
  .dd-cc .ln.a{top:0}
  .dd-cc .ln.b{top:52px;transform:scale(1.2);color:#0e0e10}
  .dd-cc .ln.c{top:104px}
  .dd-ip{position:absolute;left:50%;bottom:170px;width:120px;height:120px;margin-left:-60px;border-radius:26px;background:#0e0e10}
  .dd-ip.b{background:#c9c9c3;transform:scale(0)}
  .dd-starrow{position:absolute;left:0;right:0;top:360px;display:flex;justify-content:center;gap:12px}
  .dd-starrow i{width:34px;height:34px;background:#0e0e10;
    clip-path:polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}
  .dd-starrow i:nth-child(n+4){background:#dedeD8}
  .dd-cap{position:absolute;left:0;right:0;top:300px;text-align:center;font:500 16px/1.4 -apple-system,sans-serif;color:#0e0e10}
  .dd-cap.b{opacity:0}
  .dd-guide{position:absolute;left:0;right:0;top:300px;display:flex;flex-direction:column;align-items:center;gap:14px}
  .dd-guide .tx{width:250px;height:11px;border-radius:6px;background:#e4e4de}
  .dd-guide .arw{width:0;height:0;margin-top:16px;border-left:11px solid transparent;border-right:11px solid transparent;border-top:15px solid #0e0e10}
  .dd-guide .rip{width:44px;height:44px;border-radius:50%;border:2px solid #0e0e10;margin-top:-14px}
  /* OtterSleep · 引导内容切换（旧内容 40pt 上飞、新内容 20pt 上浮、气泡 ±10° 漂浮） */
  .dd-os{position:absolute;inset:0}
  .dd-os .grp{position:absolute;inset:0}
  .dd-os .grp.b{opacity:0}
  .dd-os .bub{position:absolute;border-radius:40px;background:#e9e9e3}
  .dd-os .b1{left:34px;top:190px;width:132px;height:78px}
  .dd-os .b2{right:38px;top:250px;width:110px;height:68px;background:#dedeD8}
  .dd-os .b3{left:88px;top:330px;width:150px;height:84px}
  .dd-os .hd{position:absolute;left:30px;right:30px;top:470px;font:600 23px/1.3 -apple-system,sans-serif;color:#0e0e10;letter-spacing:-.02em}
  .dd-os .sub{position:absolute;left:30px;right:30px;top:548px;font:13px/1.6 -apple-system,sans-serif;color:#6b6b66}
  .dd-os .cta{position:absolute;left:30px;right:30px;bottom:132px;height:50px;border-radius:13px;background:#0e0e10;color:#fff;
    font:500 13px/50px -apple-system,sans-serif;text-align:center;letter-spacing:.12em}
  .dd-os .wave{position:absolute;left:30px;top:610px;right:30px;height:3px;background:repeating-linear-gradient(90deg,#c9c9c3 0 10px,transparent 10px 18px)}
  /* HeyStar · 手势引导 / ShouXie · 促销卡高光 / Riding · 纪录切换 */
  .dd-scrim{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-g{position:absolute;left:0;right:0;top:40%;display:flex;flex-direction:column;align-items:center;gap:22px;opacity:0}
  .dd-g .gi{width:88px;height:88px;border-radius:50%;border:2px solid #fff;position:relative}
  .dd-g .gi:after{content:"";position:absolute;inset:26px;border-radius:50%;background:#fff}
  .dd-g .gtx{font:13px/1.5 -apple-system,sans-serif;color:#fff;letter-spacing:.02em}
  .dd-g.b{opacity:0}
  .dd-promo{position:absolute;left:34px;right:34px;top:280px;height:200px;border-radius:18px;background:#0e0e10;overflow:hidden;
    display:grid;place-items:center}
  .dd-promo .shine{position:absolute;top:-40px;bottom:-40px;width:70px;background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 100%);
    transform:translateX(-240px) rotate(8deg)}
  .dd-promo .price{position:relative;font:600 44px/1 ui-monospace,Menlo,monospace;color:#fff;letter-spacing:-.03em}
  .dd-promo .tag{position:absolute;top:22px;left:0;right:0;text-align:center;font:12px/1 -apple-system,sans-serif;
    color:rgba(255,255,255,.65);letter-spacing:.16em;text-transform:uppercase}
  .dd-rec2{position:absolute;left:0;right:0;top:300px;height:200px}
  .dd-rec2 .val{position:absolute;left:0;right:0;top:0;text-align:center}
  .dd-rec2 .val b{font:600 46px/1 ui-monospace,Menlo,monospace;color:#0e0e10;letter-spacing:-.03em}
  .dd-rec2 .val em{display:block;margin-top:8px;font:11px/1 -apple-system,sans-serif;font-style:normal;color:#8a8a84;letter-spacing:.16em}
  .dd-rec2 .val.n{opacity:0}
  .dd-bars{position:absolute;left:44px;right:44px;bottom:0;height:86px;display:flex;align-items:flex-end;justify-content:space-between}
  .dd-bars i{width:22px;height:100%;border-radius:4px 4px 0 0;background:#0e0e10;transform-origin:bottom}
  .dd-bars i:nth-child(2){height:70%}.dd-bars i:nth-child(3){height:88%}.dd-bars i:nth-child(4){height:56%}
  /* MaiBao · 镜头入场 / ShouXie · 弹窗收回入口 */
  .dd-lens{position:absolute;left:50%;top:300px;width:250px;height:250px;margin-left:-125px;border-radius:28px;
    border:2px solid #0e0e10;display:grid;place-items:center;opacity:0}
  .dd-lens .ring3{width:170px;height:170px;border-radius:50%;border:2px dashed #c9c9c3}
  .dd-lens-tx{position:absolute;left:30px;right:30px;top:610px;text-align:center;font:13px/1.5 -apple-system,sans-serif;color:#6b6b66;opacity:0}
  .dd-mask3{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-tut{position:absolute;left:34px;right:34px;top:280px;height:190px;border-radius:14px;background:#fff;border:1px solid #e4e4de;
    padding:18px;opacity:0}
  .dd-tut b{display:block;font:600 17px/1.2 -apple-system,sans-serif;color:#0e0e10;margin-bottom:14px}
  .dd-tut .bar{height:9px;border-radius:5px;background:#ececE6;margin-bottom:10px}
  .dd-tut .bar.s{width:58%}
  .dd-entry{position:absolute;right:40px;bottom:150px;width:58px;height:58px;border-radius:16px;background:#0e0e10}
  /* Leona · 文字模糊轮播 / tab 下划线 / 九宫格解冻 */
  .dd-car{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:0 34px}
  .dd-car b{position:absolute;left:34px;right:34px;font:600 30px/1.25 -apple-system,sans-serif;color:#0e0e10;
    letter-spacing:-.03em;opacity:0}
  .dd-tabs2{position:absolute;left:30px;right:30px;top:360px;display:flex;justify-content:space-between;
    border-bottom:1px solid #e4e4de;padding-bottom:14px}
  .dd-tabs2 span{font:500 14px/1 -apple-system,sans-serif;color:#9a9a93;letter-spacing:.02em}
  .dd-tabs2 span.on{color:#0e0e10}
  .dd-tabs2 .ul{position:absolute;bottom:-1px;left:0;height:3px;border-radius:2px;background:#0e0e10;width:42px}
  .dd-grid9{position:absolute;left:50%;top:250px;width:258px;height:258px;margin-left:-129px;
    display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .dd-grid9 i{display:grid;place-items:center;border-radius:14px;background:#0e0e10;color:#fff;
    font:600 17px/1 ui-monospace,Menlo,monospace;filter:blur(0)}
  .dd-grid9 i:nth-child(1){background:#dcdcd6}
  .dd-grid9 i:nth-child(5){background:#dcdcd6}
  .dd-grid9 i:nth-child(9){background:#dcdcd6}
  /* Love8 · 原来是 Lottie / 序列帧，这里用 SVG / CSS 重画 */
  .dd-ecg{position:absolute;left:30px;right:30px;top:330px;height:130px}
  .dd-ecg svg{position:absolute;inset:0;width:100%;height:100%}
  .dd-ecg path{stroke:#0e0e10;stroke-width:2.4;fill:none;stroke-linejoin:round;stroke-linecap:round}
  .dd-ecg .dot{position:absolute;left:0;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:#0e0e10}
  .dd-ecgcap{position:absolute;left:0;right:0;top:480px;text-align:center;font:12px/1 -apple-system,sans-serif;
    color:#6b6b66;letter-spacing:.16em;text-transform:uppercase}
  .dd-wave{position:absolute;left:34px;right:34px;top:340px;height:110px;border-radius:16px;background:#f0f0ec;
    display:flex;align-items:center;gap:5px;padding:0 16px}
  .dd-wave i{flex:1;height:56px;border-radius:3px;background:#0e0e10;transform:scaleY(.25);transform-origin:center}
  .dd-lsheet{position:absolute;left:28px;right:28px;top:250px;height:340px;border-radius:14px;background:#fff;
    border:1px solid #e4e4de;box-shadow:0 30px 60px -40px rgba(0,0,0,.55);padding:22px;transform:translateY(320px)}
  .dd-lsheet b{display:block;font:600 18px/1.3 -apple-system,sans-serif;color:#0e0e10;margin-bottom:16px}
  .dd-lsheet .ln{height:9px;border-radius:5px;background:#ececE6;margin-bottom:10px}
  .dd-lsheet .ln.s{width:62%}
  .dd-lcover{position:absolute;inset:0;background:#f4f4f0}
  .dd-door{position:absolute;top:0;bottom:0;width:50%;background:#e2e2dc;border:1px solid #d0d0ca}
  .dd-door.l{left:0}.dd-door.r{right:0}
  .dd-door:after{content:"";position:absolute;top:46%;width:10px;height:10px;border-radius:50%;background:#8a8a84}
  .dd-door.l:after{right:14px}.dd-door.r:after{left:14px}
  .dd-room{position:absolute;left:50%;top:46%;width:120px;height:120px;margin-left:-60px;border-radius:50%;background:#0e0e10;opacity:0}
  .dd-pet{position:absolute;left:50%;top:400px;width:180px;height:120px;margin-left:-90px;border-radius:60px 60px 46px 46px;
    background:#0e0e10;transform-origin:50% 100%}
  .dd-pet:after{content:"ᴗ  ·  ᴗ";display:block;text-align:center;color:white;font:600 30px/104px system-ui;white-space:pre}
  .save-action .dd-check,.save-action .save-spinner{opacity:0}
  .dd-zzz{position:absolute;left:calc(50% + 62px);top:300px}
  .dd-zzz i{position:absolute;font:700 16px/1 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  /* FamJoy / Voiceday / NoteeUp */
  .dd-bub2{position:absolute;left:44px;right:44px;top:320px;padding:22px 20px;border-radius:18px;background:#0e0e10;color:#fff;
    font:500 15px/1.4 -apple-system,sans-serif;box-shadow:0 24px 48px -34px rgba(0,0,0,.8);transform-origin:50% 100%}
  .dd-bub2:after{content:"";position:absolute;left:34px;bottom:-10px;width:0;height:0;border-left:10px solid transparent;
    border-right:10px solid transparent;border-top:12px solid #0e0e10}
  .dd-fam{position:absolute;left:0;right:0;top:330px;display:flex;justify-content:center;align-items:flex-end;gap:16px}
  .dd-av2{width:64px;height:64px;border-radius:50%;background:#d2d2cc;opacity:0}
  .dd-av2:nth-child(2){background:#bdbdb6}
  .dd-av2:nth-child(3){background:#a8a8a2}
  .dd-av2:nth-child(4){background:#0e0e10}
  .dd-ring4{position:absolute;left:50%;top:360px;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;
    border:2px solid #0e0e10;opacity:0}
  .dd-okmark{position:absolute;left:50%;top:230px;width:64px;height:64px;margin-left:-32px;border-radius:50%;background:#0e0e10;opacity:0;
    display:grid;place-items:center}
  .dd-okmark:after{content:"";width:24px;height:13px;border-left:3px solid #fff;border-bottom:3px solid #fff;transform:rotate(-45deg);margin-top:-6px}
  .dd-famline{position:absolute;left:0;right:0;top:430px;text-align:center;font:500 14px/1.4 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  .dd-rev{position:absolute;left:50%;top:50%;width:200px;height:150px;border-radius:22px;background:#0e0e10;transform:translate(-50%,-50%)}
  .dd-revpage{position:absolute;inset:0;background:#f2f2ee;display:grid;place-items:center;transform-origin:50% 40%}
  .dd-revpage i{width:180px;height:14px;border-radius:7px;background:#dedeD8}
  .dd-scrim3{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-inbar{position:absolute;left:24px;right:24px;bottom:170px;height:54px;border-radius:27px;background:#fff;border:1px solid #e4e4de;
    display:flex;align-items:center;padding:0 8px 0 20px;gap:10px;box-shadow:0 20px 40px -30px rgba(0,0,0,.5)}
  .dd-inbar .ph{flex:1;font:13px/1 -apple-system,sans-serif;color:#9a9a93}
  .dd-inbar .cam{width:34px;height:34px;border-radius:50%;background:#ececE6}
  .dd-inbar .send{width:38px;height:38px;border-radius:50%;background:#0e0e10;display:grid;place-items:center;transform:scale(0)}
  .dd-inbar .send i{display:block;width:10px;height:10px;border-top:2px solid #fff;border-right:2px solid #fff;transform:rotate(45deg) translate(-2px,2px)}
  .dd-shinebtn{position:absolute;left:50%;top:360px;width:230px;height:56px;margin-left:-115px;border-radius:14px;background:#0e0e10;overflow:hidden;
    display:grid;place-items:center;color:#fff;font:500 13px/1 -apple-system,sans-serif;letter-spacing:.12em}
  .dd-shinebtn .sh{position:absolute;top:-20px;bottom:-20px;width:60px;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));
    transform:translateX(-280px) rotate(10deg)}
  .dd-shimmer{position:absolute;left:0;right:0;top:380px;text-align:center;font:600 30px/1.2 -apple-system,sans-serif;letter-spacing:-.02em;
    color:#c9c9c3;background:linear-gradient(100deg,#c9c9c3 0%,#c9c9c3 40%,#0e0e10 50%,#c9c9c3 60%,#c9c9c3 100%);
    background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
  /* 二轮：FamJoy 上拉弹窗 / 纪念日 / 首页收起；Voiceday 手表录音 / 首启引导 / 反馈滑动；NoteeUp 加载；Nomeet 会员弹窗 */
  .dd-scrim4{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-sheet3{position:absolute;left:16px;right:16px;bottom:36px;height:300px;border-radius:22px;background:#fff;border:1px solid #e4e4de;
    transform-origin:50% 100%;padding:20px}
  .dd-sheet3 b{display:block;font:600 17px/1.2 -apple-system,sans-serif;color:#0e0e10;margin-bottom:14px}
  .dd-sheet3 .ln{height:9px;border-radius:5px;background:#ececE6;margin-bottom:10px}
  .dd-sheet3 .ln.s{width:58%}
  .dd-anniv{position:absolute;inset:0}
  .dd-annivpage{position:absolute;inset:0;background:#f2f2ee;display:grid;place-items:center;filter:blur(0)}
  .dd-annivpage i{width:200px;height:14px;border-radius:7px;background:#dedeD8}
  .dd-annivc{position:absolute;left:50%;top:50%;padding:10px 16px;border-radius:14px;background:#0e0e10;color:#fff;
    font:500 13px/1 -apple-system,sans-serif;letter-spacing:.04em;transform:translate(-50%,-50%);opacity:0;white-space:nowrap}
  .dd-annivplus{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;opacity:0}
  .dd-annivplus:before,.dd-annivplus:after{content:"";position:absolute;left:50%;top:50%;background:#0e0e10;border-radius:3px}
  .dd-annivplus:before{width:44px;height:10px;margin:-5px 0 0 -22px}
  .dd-annivplus:after{width:10px;height:44px;margin:-22px 0 0 -5px}
  .dd-homecol{position:absolute;inset:0}
  .dd-hc-card{position:absolute;left:28px;right:28px;border-radius:16px;transform-origin:50% 0}
  .dd-hc-a{top:250px;height:140px;background:#0e0e10}
  .dd-hc-b{top:404px;height:190px;background:#fff;border:1px solid #e4e4de}
  .dd-hc-hint{position:absolute;left:28px;top:214px;font:500 12px/1 -apple-system,sans-serif;color:#6b6b66;letter-spacing:.08em;opacity:0}
  .dd-watch{position:absolute;left:0;right:0;top:280px;height:300px}
  .dd-watch svg{position:absolute;left:50%;top:0;width:150px;height:150px;margin-left:-75px;overflow:visible}
  .dd-watch circle{fill:none;stroke:#0e0e10;stroke-width:3}
  .dd-watch .bar{position:absolute;left:50%;top:150px;width:5px;height:110px;margin-left:-2.5px;border-radius:3px;background:#0e0e10;
    transform-origin:50% 100%}
  .dd-watch .dot2{position:absolute;left:50%;top:0;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#0e0e10}
  .dd-watch .solid{position:absolute;left:50%;top:120px;width:60px;height:60px;margin-left:-30px;border-radius:50%;background:#0e0e10;
    transform:scale(0);opacity:0}
  .dd-fg2{position:absolute;inset:0}
  .dd-fg2 .logo2{position:absolute;left:50%;top:50%;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:24px;background:#0e0e10}
  .dd-fg2 .ttl{position:absolute;left:0;right:0;top:360px;text-align:center;font:600 22px/1.2 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  .dd-fg2 .sub2{position:absolute;left:0;right:0;top:420px;text-align:center;font:13px/1.5 -apple-system,sans-serif;color:#6b6b66;opacity:0}
  .dd-fg2 .cta2{position:absolute;left:34px;right:34px;bottom:110px;height:48px;border-radius:12px;background:#0e0e10;color:#fff;
    font:500 13px/48px -apple-system,sans-serif;text-align:center;letter-spacing:.12em;opacity:0}
  .dd-fb{position:absolute;inset:0;transform-origin:50% 100%}
  .dd-fb .card3{position:absolute;left:26px;right:26px;top:300px;height:240px;border-radius:20px;background:#0e0e10}
  .dd-fb .card3.b{left:26px;background:#d8d8d2}
  .dd-loadprog{position:absolute;inset:0}
  .dd-lp-logo{position:absolute;left:50%;top:330px;width:70px;height:70px;margin-left:-35px;border-radius:18px;background:#0e0e10;opacity:0}
  .dd-lp-track{position:absolute;left:40px;right:40px;top:440px;height:6px;border-radius:3px;background:#e6e6e0;overflow:hidden;opacity:0}
  .dd-lp-bar{position:absolute;left:0;top:0;height:6px;width:90px;border-radius:3px;background:#0e0e10;transform:translateX(-30px)}
  .dd-mempop{position:absolute;left:36px;right:36px;top:260px;height:300px;border-radius:22px;background:#0e0e10;opacity:0;display:grid;place-items:center;
    color:#fff;font:600 20px/1.3 -apple-system,sans-serif;text-align:center;letter-spacing:.02em}
  /* 钉钉新知识库 · 元气伸展 / HyCleaner / Vokit / Nomeet / 微美颜 */
  .dd-rip{position:absolute;left:50%;top:360px;width:220px;height:56px;margin-left:-110px;border-radius:28px;background:#0e0e10;
    color:#fff;display:grid;place-items:center;overflow:hidden;font:500 14px/1 -apple-system,sans-serif;letter-spacing:.06em}
  .dd-rip .c{position:absolute;width:220px;height:220px;border-radius:50%;background:#000;opacity:.05;transform:scale(0)}
  .dd-rip b{position:relative}
  .dd-rpop{position:absolute;inset:0}
  .dd-rpop .halo{position:absolute;left:50%;top:46%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:1px solid #0e0e10;opacity:0;transform:scale(1)}
  .dd-rpop .ring{position:absolute;left:50%;top:46%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;border:2px dashed #0e0e10;opacity:0}
  .dd-rpop .cardp{position:absolute;left:50%;top:46%;width:250px;transform:translate(-50%,-50%);padding:22px 20px;border-radius:18px;background:#0e0e10;color:#fff;text-align:center;
    display:flex;flex-direction:column;gap:10px;align-items:center;opacity:0}
  .dd-rpop .cardp b{font:600 18px/1.2 -apple-system,sans-serif}
  .dd-rpop .cardp span{font:13px/1 -apple-system,sans-serif;opacity:.7}
  .dd-rpop .cardp .bp{width:170px;height:44px;border-radius:22px;background:#fff;color:#0e0e10;font:500 13px/44px -apple-system,sans-serif;margin-top:6px}
  .dd-chap{position:absolute;left:0;right:0;top:330px;display:flex;flex-direction:column;align-items:center;gap:18px}
  .dd-chap .mask{overflow:hidden;padding:6px 2px}
  .dd-chap span{display:block;font:600 26px/1.2 -apple-system,sans-serif;letter-spacing:-.02em;color:#0e0e10}
  .dd-chap .l1{font-size:13px;letter-spacing:.24em;color:#6b6b66}
  .dd-wel{position:absolute;inset:0}
  .dd-wel .scrim5{position:absolute;inset:0;background:#0e0e10;opacity:0}
  .dd-wel .fig{position:absolute;left:50%;top:300px;width:130px;height:170px;margin-left:-65px;border-radius:70px 70px 30px 30px;background:#0e0e10}
  .dd-wel .wtit{position:absolute;left:0;right:0;top:520px;text-align:center;font:600 22px/1.2 -apple-system,sans-serif;color:#fff;opacity:0}
  .dd-swing{position:absolute;left:50%;top:250px;width:96px;height:96px;margin-left:-48px;border-radius:26px;background:#0e0e10}
  .dd-swingd{position:absolute;left:0;right:0;top:390px;text-align:center;font:600 18px/1.2 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  .dd-swingb{position:absolute;left:50%;top:470px;width:180px;height:46px;margin-left:-90px;border-radius:12px;background:#0e0e10;opacity:0}
  .dd-nr{position:absolute;left:0;right:0;top:340px;text-align:center;font:600 54px/1 -apple-system,sans-serif;letter-spacing:-.04em;color:#0e0e10}
  .dd-nrcap{position:absolute;left:0;right:0;top:430px;text-align:center;font:12px/1 -apple-system,sans-serif;color:#6b6b66;letter-spacing:.18em;opacity:0}
  .dd-flipwrap{position:absolute;inset:0;perspective:800px}
  .dd-flipc{position:absolute;left:50%;top:50%;width:250px;height:230px;margin:-115px 0 0 -125px;border-radius:20px;background:#0e0e10;opacity:0}
  .dd-fs{position:absolute;inset:0;overflow:hidden}
  .dd-fs .cur{position:absolute;top:0;bottom:0;width:50%;background:#deded8}
  .dd-fs .cur.l{left:0}.dd-fs .cur.r{right:0}
  .dd-fs .gift{position:absolute;left:50%;top:300px;width:110px;height:110px;margin-left:-55px;border-radius:18px;background:#0e0e10}
  .dd-fs .glow{position:absolute;left:50%;top:255px;width:200px;height:200px;margin-left:-100px;border-radius:50%;
    background:radial-gradient(circle,rgba(0,0,0,.25),rgba(0,0,0,0) 65%);opacity:0}
  .dd-fs .ftxt{position:absolute;left:0;right:0;top:450px;text-align:center;font:600 20px/1.3 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  .dd-fs .fbtn{position:absolute;left:50%;top:520px;width:180px;height:46px;margin-left:-90px;border-radius:23px;background:#0e0e10;opacity:0}
  .dd-gc{position:absolute;inset:0;overflow:hidden}
  .dd-gc .gpage{position:absolute;inset:0;display:grid;place-items:center;font:600 20px/1 -apple-system,sans-serif;color:#0e0e10}
  .dd-gc .gc1,.dd-gc .gc2{position:absolute;top:280px;width:150px;height:110px;border-radius:14px;background:#0e0e10}
  .dd-gc .gc1{left:40px}.dd-gc .gc2{left:200px;background:#d8d8d2}
  .dd-gc .gstar{position:absolute;left:50%;top:430px;width:22px;height:22px;margin-left:-11px;background:#0e0e10;
    clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);opacity:0}
  .dd-gc .gphone{position:absolute;left:50%;top:470px;width:90px;height:150px;margin-left:-45px;border-radius:14px;background:#0e0e10;opacity:0}
  .dd-tr2{position:absolute;left:40px;right:40px;top:340px;display:flex;flex-direction:column;align-items:center;gap:16px}
  .dd-tr2 .tmask{overflow:hidden;padding:4px;max-width:100%}
  .dd-tr2 span{display:block;font:500 17px/1.4 -apple-system,sans-serif;color:#0e0e10;opacity:0}
  .dd-br{position:absolute;left:50%;top:360px;width:220px;height:56px;margin-left:-110px;border-radius:28px;background:#0e0e10;transform-origin:50% 50%}
  .dd-br b{display:grid;place-items:center;height:100%;color:#fff;font:500 14px/1 -apple-system,sans-serif;letter-spacing:.08em}

  /* ---- Second Level Sheet (l8-second-level): 二级页面板从下推入，tabbar 同时下沉 ---- */
  .dd-sl{position:absolute;inset:0;overflow:hidden;background:#eef1ea;font-family:-apple-system,"PingFang SC",sans-serif}
  .dd-sl-map{position:absolute;inset:0;background:linear-gradient(115deg,#eef1ea 0 32%,#e3e9dd 32% 34%,#eef1ea 34% 100%)}
  .dd-sl-map:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(112deg,transparent 0 89px,rgba(255,255,255,.7) 89px 96px),repeating-linear-gradient(20deg,transparent 0 136px,rgba(255,255,255,.55) 136px 142px)}
  .dd-sl-dot{position:absolute;width:7px;height:7px;border-radius:50%;background:#b7bcae}
  .dd-sl-dot.d1{left:22%;top:24%}.dd-sl-dot.d2{left:68%;top:31%}.dd-sl-dot.d3{left:40%;top:40%}
  .dd-sl-avatar{position:absolute;width:38px;height:38px;border-radius:50%;background:#d8dcd2;border:2px solid #fff}
  .dd-sl-avatar.a1{left:48%;top:29%}.dd-sl-avatar.a2{left:29%;top:45%}
  .dd-sl-pin{position:absolute;left:50%;top:36%;width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#0e0e10;box-shadow:0 4px 10px rgba(0,0,0,.2)}
  .dd-sl-fab{position:absolute;right:16px;width:36px;height:36px;border-radius:50%;background:#fff;border:1px solid #deded8}
  .dd-sl-fab.f1{top:48px}.dd-sl-fab.f2{top:92px}.dd-sl-fab.f3{top:136px}
  .dd-sl-card{position:absolute;left:12px;right:12px;bottom:84px;border-radius:18px;background:#fff;border:1px solid #e4e4de;padding:14px;box-shadow:0 12px 30px rgba(0,0,0,.06)}
  .dd-sl-card b{display:block;font:600 15px/1.3 -apple-system,"PingFang SC",sans-serif;color:#0e0e10;letter-spacing:-.01em}
  .dd-sl-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px}
  .dd-sl-grid i{display:block;height:40px;border-radius:9px;background:#f0f0ec;border:1px solid #e9e9e2}
  .dd-sl-tab{position:absolute;left:0;right:0;bottom:0;height:74px;background:#fff;border-top:1px solid #e6e6df;display:flex;align-items:center;justify-content:space-around;padding:0 28px;z-index:2}
  .dd-sl-tab i{width:28px;height:28px;border-radius:50%;background:#e9e9e3}
  .dd-sl-tab i:first-child{background:#0e0e10}
  .dd-sl-panel{position:absolute;left:10px;right:10px;bottom:14px;border-radius:22px;background:#fff;border:1px solid #e4e4de;padding:18px 16px;box-shadow:0 -16px 40px rgba(0,0,0,.10);transform:translateY(110%);z-index:3}
  .dd-sl-head{display:flex;align-items:center;gap:12px}
  .dd-sl-head b{font:600 18px/1 -apple-system,"PingFang SC",sans-serif;color:#0e0e10}
  .dd-sl-temp{font-size:11px;color:#6b6b66}
  .dd-sl-ring{width:46px;height:46px;border-radius:50%;border:1px solid #dcdcd5;margin-left:auto}
  .dd-sl-ref{font-size:16px;color:#0e0e10}
  .dd-sl-stats{display:flex;gap:14px;margin-top:12px;font-size:10px;color:#6b6b66}
  .dd-sl-addr{margin-top:12px;font-size:10px;line-height:1.45;color:#0e0e10;padding:10px 0;border-top:1px solid #f0f0ea;border-bottom:1px solid #f0f0ea}
  .dd-sl-row{margin-top:10px;font-size:10px;color:#8a8a83}
  .dd-sl-three{display:flex;gap:8px;margin-top:14px}
  .dd-sl-three i{flex:1;display:grid;place-items:center;height:52px;border-radius:10px;background:#f2f2ed;border:1px solid #e9e9e2;font-style:normal;font-size:10px;text-align:center;line-height:1.35;color:#3b3b3f}

  /* ---- Shutter Flash (l8-photo-shutter) ---- */
  .dd-shf{position:absolute;inset:0;background:#0e0e10;color:#fff;font-family:-apple-system,"PingFang SC",sans-serif;overflow:hidden}
  .dd-shf-view{position:absolute;left:0;right:0;top:0;bottom:160px;background:linear-gradient(160deg,#f4f4ef 0 45%,#d9ddd2 45% 70%,#c4c8bc 70% 100%)}
  .dd-shf-view:after{content:"";position:absolute;left:50%;top:42%;width:96px;height:96px;margin:-48px 0 0 -48px;border:1.5px solid rgba(255,255,255,.7);border-radius:16px}
  .dd-shf-flash{position:absolute;inset:0;background:#0e0e10;opacity:0;z-index:4}
  .dd-shf-ctr{position:absolute;left:0;right:0;bottom:44px;height:84px;display:flex;align-items:center;justify-content:space-between;padding:0 42px;z-index:5}
  .dd-shf-thumb{width:46px;height:46px;border-radius:10px;border:2px solid #fff;background:#d9ddd2}
  .dd-shf-shutter{width:74px;height:74px;border-radius:50%;border:4px solid #fff;display:grid;place-items:center;background:transparent}
  .dd-shf-shutter i{display:block;width:54px;height:54px;border-radius:50%;background:#fff}
  .dd-shf-send{width:46px;height:46px;border-radius:50%;background:#fff;color:#0e0e10;display:grid;place-items:center;font:600 20px/1 -apple-system,sans-serif;opacity:0;transform:scale(.7)}
  .dd-shf-undo{position:absolute;left:50%;top:56px;transform:translateX(-50%) scale(.9);width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.92);color:#0e0e10;display:grid;place-items:center;font-size:18px;opacity:0;z-index:5}

  /* ---- Input Overflow Alert (l8-input-overflow) ---- */
  .dd-io{position:absolute;inset:0;background:#f4f4f0;font-family:-apple-system,"PingFang SC",sans-serif;overflow:hidden}
  .dd-io-photo{position:absolute;left:0;right:0;top:0;height:56%;background:linear-gradient(160deg,#e7ebed 0 55%,#d5dbd3 55% 100%)}
  .dd-io-photo:after{content:"";position:absolute;left:18%;bottom:14%;width:64%;height:38%;border-radius:0 60% 0 0;background:#c8d0c4}
  .dd-io-bar{position:absolute;left:24px;bottom:196px;width:150px;height:74px;border-radius:14px;background:#f8fcfd;border:1px solid #e2e6e4;padding:12px 14px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.06)}
  .dd-io-text{display:block;font-size:13px;line-height:1.35;color:#6b6b66;white-space:normal;width:0;overflow:hidden}
  .dd-io-toast{position:absolute;left:50%;bottom:300px;transform:translate(-50%,20px);opacity:0;background:#0e0e10;color:#fff;font-size:12px;line-height:1;padding:10px 14px;border-radius:999px;white-space:nowrap}
  `;
  let done = false;
  function inject() {
    if (done) return;
    done = true;
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const E = {
    def: 'cubic-bezier(.25,.1,.25,1)',
    spring: 'cubic-bezier(.3,1.5,.5,1)'
  };
  // A delayed follow-up must not overwrite an earlier animation during its delay.
  function anim(el,kf,o) {
    const keys=Object.keys(kf[0]).filter(k=>!['offset','easing'].includes(k));
    const follows=o.delay && el.getAnimations().some(a=>a.effect.getKeyframes().some(f=>keys.some(k=>k in f)));
    return el.animate(kf,{fill:follows?'forwards':'both',...o});
  }

  const TEMPLATES = {
    title: '<div class="dd-stage"><div class="dd-title">Well done!</div></div>',
    answer: '<div class="dd-stage"><div class="dd-opts"><div class="dd-opt">A · king-size bed</div><div class="dd-opt">B · bathtub</div><div class="dd-opt">C · balcony</div></div></div>',
    panel: '<div class="dd-stage"><div class="dd-panel"><b>Project details</b><div class="dd-bar"></div><div class="dd-bar s"></div><div class="dd-bar"></div></div></div>',
    secondlevel: '<div class="dd-stage"><div class="dd-sl"><div class="dd-sl-map"><span class="dd-sl-dot d1"></span><span class="dd-sl-dot d2"></span><span class="dd-sl-dot d3"></span><span class="dd-sl-avatar a1"></span><span class="dd-sl-avatar a2"></span><span class="dd-sl-pin"></span><span class="dd-sl-fab f1"></span><span class="dd-sl-fab f2"></span><span class="dd-sl-fab f3"></span></div><div class="dd-sl-card"><b>Bring Your Closer Together</b><div class="dd-sl-grid"><i></i><i></i><i></i><i></i></div></div><div class="dd-sl-tab"><i></i><i></i><i></i><i></i></div><div class="dd-sl-panel"><div class="dd-sl-head"><b>MaxLee</b><span class="dd-sl-temp">15°C</span><span class="dd-sl-ring"></span><span class="dd-sl-ref">↻</span></div><div class="dd-sl-stats"><span>1h 23min</span><span>supermarket</span><span>100%</span></div><div class="dd-sl-addr">Hollywood Walk Of Fame, Hollywood Boulevard, Los Angeles, United States</div><div class="dd-sl-row">Keep updated in time, Check &gt;</div><div class="dd-sl-three"><i>Daily Route</i><i>Street View</i><i>Safety Protection</i></div></div></div></div>',
    shutterflash: '<div class="dd-stage"><div class="dd-shf"><div class="dd-shf-view"></div><div class="dd-shf-flash"></div><div class="dd-shf-undo">↶</div><div class="dd-shf-ctr"><div class="dd-shf-thumb"></div><div class="dd-shf-shutter"><i></i></div><div class="dd-shf-send">↑</div></div></div></div>',
    inputoverflow: '<div class="dd-stage"><div class="dd-io"><div class="dd-io-photo"></div><div class="dd-io-bar"><span class="dd-io-text">Add a message. Tell them what you think about this place.</span></div><div class="dd-io-toast">Text is too long</div></div></div>',
    badges: '<div class="dd-stage"><div class="dd-badges"><span class="dd-badge"></span><span class="dd-badge"></span><span class="dd-badge"></span><span class="dd-badge"></span><span class="dd-badge"></span></div></div>',
    scrollup: '<div class="dd-stage"><div class="dd-page"><span class="dd-line a"></span><span class="dd-line b"></span><span class="dd-line c"></span><span class="dd-line d"></span></div></div>',
    bubbles: '<div class="dd-stage"><div class="guide-doc"><b>New project</b><span>＋　Add files</span><span>Share　↗</span></div><span class="dd-bubble i"></span><span class="dd-bubble ii"></span></div>',
    sharepop: '<div class="dd-stage"><div class="dd-mask"></div><div class="dd-dialog"><b class="dd-h">Share</b><div class="dd-bar"></div><div class="dd-bar s"></div><i class="dd-cta">Send</i></div><div class="dd-toast"></div></div>',
    congrats: '<div class="dd-stage"><div class="dd-mask"></div><div class="dd-dialog"><b class="dd-h">Congrats</b><div class="dd-bar"></div><div class="dd-bar s"></div><i class="dd-cta">Claim</i></div></div>',
    studyscale: '<div class="dd-stage"><div class="dd-scale"></div></div>',
    fingerguide: '<div class="dd-stage"><div class="guide-doc"><b>Design notes</b><span>Save for later</span></div><div class="guide-action">＋　Save</div><div class="dd-dot"><svg viewBox="0 0 32 36" fill="#fff" stroke="#18181b" stroke-width="1.7" stroke-linejoin="round"><path d="M10 22V5a3 3 0 0 1 6 0v10q3-5 6 0 3-2 5 2 4-1 4 4v5l-5 8H12L2 22q-1-5 4-3z"/></svg></div></div>',
    pressflash: '<div class="dd-stage"><div class="dd-btn"><i></i><b>Roll dice</b></div></div>',
    floatloop: '<div class="dd-stage"><div class="dd-float"></div></div>',
    dialogstagger: '<div class="dd-stage"><div class="dd-mask"></div><div class="dd-dlg2"><span class="dd-ico"></span><span class="dd-t2"></span><span class="dd-card2"></span></div></div>',
    rewardpop: '<div class="dd-stage"><div class="dd-star"></div></div>',
    popdown: '<div class="dd-stage"><div class="dd-chest"></div></div>',
    breathe: '<div class="dd-stage"><div class="dd-breathe"></div></div>',
    deck: '<div class="dd-stage"><div class="dd-deck"><span class="dd-pcard b"></span><span class="dd-pcard c"></span><span class="dd-pcard a"></span></div></div>',
    labelpulse: '<div class="dd-stage"><div class="notice-card"><b>All caught up</b><div class="dd-pulse">Dismiss</div></div></div>',
    collapse: '<div class="dd-stage"><div class="dd-breathe"></div></div>',
    toastrise: '<div class="dd-stage"><div class="dd-toastbox"></div></div>',
    nod: '<div class="dd-stage"><div class="select-list"><div>Standard</div><div class="dd-sel">Express</div></div></div>',
    bricks: '<div class="dd-stage"><div class="dd-bricks"><span class="dd-glow"></span><span class="dd-prize"></span><span class="dd-brick"></span><span class="dd-brick y"></span><span class="dd-brick"></span></div></div>',
    letter: '<div class="dd-stage"><div class="dd-letter"><span class="ph"></span><span class="ln" style="width:70%"></span><span class="ln" style="width:58%"></span><span class="ln" style="width:64%"></span></div></div>',
    gift: '<div class="dd-stage"><div class="dd-mask"></div><div class="dd-gift2"><i class="box"></i><i class="lid"></i></div><div class="gift-reward"><span>✦</span><strong></strong><b></b></div></div>',
    spin: '<div class="dd-stage"><div class="dd-ring"></div></div>',
    morph: '<div class="dd-stage"><div class="dd-morph"></div></div>',
    disc: '<div class="dd-stage"><div class="dd-disc"><span class="dd-arm"></span></div></div>',
    swing: '<div class="dd-stage"><div class="dd-env"></div></div>',
    splash: '<div class="dd-stage"><div class="dd-screen"></div><div class="dd-screen b"></div></div>',
    loadstate: '<div class="dd-stage"><div class="save-action"><span class="dd-lbtn">Save changes</span><i class="save-spinner"></i><i class="dd-check"></i></div></div>',
    spark: '<div class="dd-stage"><div class="dd-flame"></div><div class="dd-num">7</div></div>',
    egg: '<div class="dd-stage"><div class="dd-egg"></div></div>',
    entry: '<div class="dd-stage"><div class="dd-entry"><div class="dd-menu"><i></i><i></i><i></i></div></div></div>',
    museum: '<div class="dd-stage"><div class="dd-mus"><span class="dd-mitem on">A</span><span class="dd-mitem">B</span><span class="dd-mitem">C</span></div></div>',
    blindbox: '<div class="dd-stage"><div class="dd-gift"></div></div>',
    tripprog: '<div class="dd-stage"><div class="dd-stars"><span class="dd-star2"></span><span class="dd-star2"></span><span class="dd-star2"></span></div><div class="dd-prog"><i></i></div></div>',
    answerbook: '<div class="dd-stage"><div class="dd-book"><div class="l" style="width:70%"></div><div class="l" style="width:88%"></div><div class="l" style="width:60%"></div></div></div>',
    tabswitch: '<div class="dd-stage"><div class="dd-tabs"><span class="dd-tab" data-i="1">A</span><span class="dd-tab" data-i="2">B</span><span class="dd-tab" data-i="3">C</span></div></div>',
    sidebar: '<div class="dd-stage"><div class="dd-side"></div></div>',
    scrollbar: '<div class="dd-stage"><div class="dd-scroll"><span class="bar2"></span></div></div>',
    buttontint: '<div class="dd-stage"><div class="dd-tint">Confirm</div></div>',
    skeleton: '<div class="dd-stage"><div class="sk-panel"><div class="dd-sk"><i></i><i></i><i></i><i></i></div><div class="sk-loaded"><strong>Studio notes</strong><span>March collection</span><span>12 photographs</span><span>Updated today</span></div></div></div>',
    cardspin: '<div class="dd-stage"><div class="dd-spincard"></div></div>',
    taskexpand: '<div class="dd-stage"><div class="dd-task"><b>Today <span>2 tasks　⌄</span></b><div class="tasks"><div>Review wireframes</div><div>Export icons</div></div></div></div>',
    clouds: '<div class="dd-stage"><div class="dd-clouds"><span class="dd-cloud" style="width:54px;top:16px"></span><span class="dd-cloud" style="width:74px;top:48px"></span><span class="dd-cloud" style="width:96px;top:80px"></span></div></div>',
    invite: '<div class="dd-stage"><div class="dd-invite"></div></div>',
    spcoupon: '<div class="dd-stage"><div class="dd-spw"><div class="dd-gift2"><i class="lid"></i><i class="box"></i><b class="tag">SALE</b></div><div class="dd-coupon"><span class="cl">试用券</span><span class="cs">高级皮肤 · 7 天</span><b class="ct">15s</b></div><div class="dd-claim">立即领取</div></div></div>',
    sprain: '<div class="dd-stage"><div class="dd-spw"><div class="dd-rain"></div><div class="dd-bigcoin">9000</div><div class="dd-price"><s>$7.99</s><b>$6.71</b></div><div class="dd-get">GET IT NOW</div></div></div>',
    spcrown: '<div class="dd-stage"><div class="dd-spw"><div class="dd-crown"></div><i class="dd-spark" style="left:285px;top:288px"></i><i class="dd-spark" style="left:259px;top:352px"></i><i class="dd-spark" style="left:195px;top:378px"></i><i class="dd-spark" style="left:131px;top:352px"></i><i class="dd-spark" style="left:105px;top:288px"></i><i class="dd-spark" style="left:131px;top:224px"></i><i class="dd-spark" style="left:195px;top:198px"></i><i class="dd-spark" style="left:259px;top:224px"></i><div class="dd-ok">Purchase Success!</div><div class="dd-oksub">Enjoy the feature, your plan is active.</div><div class="dd-okbtn">OK</div></div></div>',
    mapmove: '<div class="dd-stage"><div class="dd-spw"><div class="dd-map"><i class="rd1"></i><i class="rd2"></i><i class="rd3"></i><i class="pin"></i></div><div class="dd-mtop"><b>今日计划</b><u></u></div><div class="dd-mcard a"></div><div class="dd-mcard b"></div><div class="dd-mcard c"></div><div class="dd-flash"></div></div></div>',
    trialpop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-tp"><div class="burst2"></div><b class="tp-t">三天免费试用</b><div class="tp-l">解锁全部功能</div><div class="dd-steps"><i></i><i></i><i></i></div><div class="dd-tp-cta">开始试用</div></div></div></div>',
    recbtn: '<div class="dd-stage"><div class="dd-spw"><div class="dd-rec"><span class="dd-veil"></span><span class="dd-grad"></span><span class="dd-ring2"></span><span class="dd-dot"></span></div></div></div>',
    circleintro: '<div class="dd-stage"><div class="dd-spw"><div class="dd-splashbg"></div><div class="dd-circle"></div><div class="dd-intro"><div class="logo"></div><div class="bline">说说中文</div><div class="tline t1"></div><div class="tline t2"></div><div class="tline t3"></div><div class="tline t4"></div></div></div></div>',
    rolecarousel: '<div class="dd-stage"><div class="dd-spw"><div class="dd-notice"><div class="dd-role a"></div><div class="dd-role b"></div></div><div class="dd-mask2"></div></div></div>',
    coursecarousel: '<div class="dd-stage"><div class="dd-spw"><div class="dd-cc"><div class="h"><i></i><b>今日课程</b><u></u></div><div class="body"><div class="ln a">你好，很高兴认识你</div><div class="ln b">你叫什么名字？</div><div class="ln c">我来自中国</div></div></div></div></div>',
    ipswap: '<div class="dd-stage"><div class="dd-spw"><div class="dd-starrow"><i></i><i></i><i></i><i></i><i></i></div><div class="dd-cap">太棒了！</div><div class="dd-cap b">再练一次吧</div><div class="dd-ip"></div><div class="dd-ip b"></div></div></div>',
    firstguide: '<div class="dd-stage"><div class="dd-spw"><div class="dd-guide"><div class="tx"></div><div class="tx" style="width:200px"></div><div class="arw"></div><div class="rip"></div></div></div></div>',
    osguide: '<div class="dd-stage"><div class="dd-spw"><div class="dd-os"><div class="grp a"><i class="bub b1"></i><i class="bub b2"></i><i class="bub b3"></i><div class="hd">睡个好觉，<br>从今晚开始</div><div class="sub">记录你的睡眠，醒来看到完整的报告</div><div class="wave"></div><div class="cta">开始记录</div></div><div class="grp b"><i class="bub b1"></i><i class="bub b2"></i><div class="hd">已经准备好了</div><div class="sub">今晚 23:00 提醒你上床</div><div class="cta">好的</div></div></div></div></div>',
    gestureguide: '<div class="dd-stage"><div class="dd-spw"><div class="dd-scrim"></div><div class="dd-g a"><div class="gi"></div><div class="gtx">双指放大查看细节</div></div><div class="dd-g b"><div class="gi"></div><div class="gtx">按住拖动调整位置</div></div></div></div>',
    priceshine: '<div class="dd-stage"><div class="dd-spw"><div class="dd-promo"><span class="shine"></span><span class="tag">历史最低价</span><b class="price">¥9.9</b></div></div></div>',
    recordswap: '<div class="dd-stage"><div class="dd-spw"><div class="dd-rec2"><div class="val o"><b>28.4</b><em>AVG SPEED</em></div><div class="val n"><b>31.2</b><em>AVG SPEED</em></div><div class="dd-bars"><i></i><i></i><i></i><i></i></div></div></div></div>',
    lensin: '<div class="dd-stage"><div class="dd-spw"><div class="dd-lens"><span class="ring3"></span></div><div class="dd-lens-tx">把指尖放进框内，保持不动</div></div></div>',
    dialogcollapse: '<div class="dd-stage"><div class="dd-spw"><div class="dd-mask3"></div><div class="dd-tut"><b>三分钟上手</b><div class="bar"></div><div class="bar s"></div><div class="bar"></div></div><div class="dd-entry"></div></div></div>',
    textcarousel: '<div class="dd-stage"><div class="dd-spw"><div class="dd-car"><b class="l1">Let AI handle it</b><b class="l2">Capture every word</b></div></div></div>',
    tabunderline: '<div class="dd-stage"><div class="dd-spw"><div class="dd-tabs2"><span class="on">Transcript</span><span>Summary</span><span>Mind Map</span><span class="ul"></span></div></div></div>',
    gridunlock: '<div class="dd-stage"><div class="dd-spw"><div class="dd-grid9"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></div></div></div>',
    ecg: '<div class="dd-stage"><div class="dd-spw"><div class="dd-ecg"><svg viewBox="0 0 300 130" preserveAspectRatio="none"><path d="M0 70 H44 l9 -40 l11 76 l9 -36 H140 l7 -22 l9 44 l7 -22 H218 l8 -30 l10 56 l8 -26 H300"></path></svg><span class="dot"></span></div><div class="dd-ecgcap">HEARTBEAT · 72 BPM</div></div></div>',
    waveform: '<div class="dd-stage"><div class="dd-spw"><div class="dd-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>',
    lettersheet: '<div class="dd-stage"><div class="dd-spw"><div class="dd-lcover"></div><div class="dd-lsheet"><b>生日快乐</b><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div></div></div></div>',
    doortrans: '<div class="dd-stage"><div class="dd-spw"><div class="dd-room"></div><div class="dd-door l"></div><div class="dd-door r"></div></div></div>',
    sleeploop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-pet"></div><div class="dd-zzz"><i>z</i><i>z</i><i>z</i></div></div></div>',
    bubblepop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-bub2">今天的家庭任务完成啦，快去看看吧</div></div></div>',
    familyjoin: '<div class="dd-stage"><div class="dd-spw"><div class="dd-okmark"></div><div class="dd-fam"><span class="dd-av2"></span><span class="dd-av2"></span><span class="dd-av2"></span><span class="dd-av2"></span></div><div class="dd-ring4"></div><div class="dd-famline">欢迎加入家庭组</div></div></div>',
    reviewexpand: '<div class="dd-stage"><div class="dd-spw"><div class="dd-revpage"><i></i></div><div class="dd-scrim3"></div><div class="dd-rev"></div></div></div>',
    sendmorph: '<div class="dd-stage"><div class="dd-spw"><div class="dd-inbar"><span class="ph">Message…</span><span class="new-msg">See you soon!</span><span class="cam"></span><span class="send"><i></i></span></div></div></div>',
    btnshine: '<div class="dd-stage"><div class="dd-spw"><div class="dd-shinebtn"><span class="sh"></span>立即开通会员</div></div></div>',
    textshimmer: '<div class="dd-stage"><div class="dd-spw"><div class="dd-shimmer">正在生成中…</div></div></div>',
    pullupsheet: '<div class="dd-stage"><div class="dd-spw"><div class="dd-scrim4"></div><div class="dd-sheet3"><b>选择家庭成员</b><div class="ln"></div><div class="ln s"></div><div class="ln"></div></div></div></div>',
    anniversary: '<div class="dd-stage"><div class="dd-spw"><div class="dd-anniv"><div class="dd-annivpage"><i></i></div><div class="dd-annivplus"></div><span class="dd-annivc c1">birthday</span><span class="dd-annivc c2">anniversary</span><span class="dd-annivc c3">holiday</span><span class="dd-annivc c4">other</span></div></div></div>',
    homecollapse: '<div class="dd-stage"><div class="dd-spw"><div class="dd-homecol"><div class="dd-hc-hint">TODAY</div><div class="dd-hc-card dd-hc-a"></div><div class="dd-hc-card dd-hc-b"></div></div></div></div>',
    watchrecord: '<div class="dd-stage"><div class="dd-spw"><div class="dd-watch"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="70"></circle></svg><span class="bar"></span><span class="solid"></span></div></div></div>',
    firstguide2: '<div class="dd-stage"><div class="dd-spw"><div class="dd-fg2"><div class="logo2"></div><div class="ttl">说一句，记一天</div><div class="sub2">每天三分钟，回顾你的今天</div><div class="cta2">开始体验</div></div></div></div>',
    feedbackslide: '<div class="dd-stage"><div class="dd-spw"><div class="dd-fb"><div class="card3 b"></div><div class="card3"></div></div></div></div>',
    progressload: '<div class="dd-stage"><div class="dd-spw"><div class="dd-loadprog"><div class="dd-lp-logo"></div><div class="dd-lp-track"><div class="dd-lp-bar"></div></div></div></div></div>',
    memberpop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-mempop">升级会员<br>解锁全部功能</div></div></div>',
    ripplebtn: '<div class="dd-stage"><div class="dd-spw"><div class="dd-rip"><span class="c"></span><b>立即开通</b></div></div></div>',
    retentionpop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-rpop"><span class="halo"></span><span class="ring"></span><div class="cardp"><b>限时优惠</b><span>¥9.9 / 月</span><div class="bp">立即开通</div></div></div></div></div>',
    chapterintro: '<div class="dd-stage"><div class="dd-spw"><div class="dd-chap"><div class="mask"><span class="l1">PART ONE</span></div><div class="mask"><span class="l2">元气伸展</span></div></div></div></div>',
    welcomepop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-wel"><div class="scrim5"></div><div class="fig"></div><div class="wtit">欢迎回来</div></div></div></div>',
    swinglogo: '<div class="dd-stage"><div class="dd-spw"><div class="dd-swing"></div><div class="dd-swingd">元气伸展</div><div class="dd-swingb"></div></div></div>',
    numroll: '<div class="dd-stage"><div class="dd-spw"><div class="dd-nr">30.45</div><div class="dd-nrcap">SCANNING</div></div></div>',
    flippop: '<div class="dd-stage"><div class="dd-spw"><div class="dd-flipwrap"><div class="dd-flipc"></div></div></div></div>',
    failsave: '<div class="dd-stage"><div class="dd-spw"><div class="dd-fs"><span class="cur l"></span><span class="cur r"></span><span class="glow"></span><div class="gift"></div><div class="ftxt">支付失败？别急着走</div><div class="fbtn"></div></div></div></div>',
    guidecards: '<div class="dd-stage"><div class="dd-spw"><div class="dd-gc"><div class="gpage">TODAY</div><div class="gc1"></div><div class="gc2"></div><div class="gstar"></div><div class="gphone"></div></div></div></div>',
    textrise2: '<div class="dd-stage"><div class="dd-spw"><div class="dd-tr2"><div class="tmask"><span>你的账号已在新设备登录</span></div><div class="tmask"><span>如非本人操作，请及时修改密码</span></div></div></div></div>',
    breathebtn: '<div class="dd-stage"><div class="dd-spw"><div class="dd-br"><b>立即开通</b></div></div></div>'
  };

  function playTitle(host) {
    anim(host.querySelector('.dd-title'), [{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 340, easing: E.spring });
  }

  function playAnswer(host) {
    const opts = [...host.querySelectorAll('.dd-opt')];
    opts.forEach((o) => { o.style.opacity = 1; o.style.borderColor = '#deded8'; });
    anim(host.querySelector('.dd-opts'), [{ transform: 'translateY(8px)' }, { transform: 'translateY(0)' }], { duration: 300, easing: E.def });
    const delays = [300, 400, 600];
    opts[1].classList.add('best-answer');
    anim(opts[1],[{backgroundColor:'#fff',color:'#161618'},{backgroundColor:'#19191d',color:'#fff'}],{duration:180,delay:400});
    opts.forEach((o, i) => {
      anim(o, [{ opacity: 1 }, { opacity: i===1?1:.6 }], { duration: 200, delay: delays[i], easing: E.def });
      anim(o, [{ borderColor: '#deded8' }, { borderColor: '#0e0e10' }], { duration: 200, delay: delays[i] });
    });
    opts.forEach((o,i) => anim(o, [{ opacity: i===1?1:.6 }, { opacity: 0 }], { duration: 300, delay: 1900, easing: E.def }));

  }

  function playPanel(host) {
    const p = host.querySelector('.dd-panel');
    anim(p, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: E.def });
    [...p.querySelectorAll('.dd-bar')].forEach((b) => anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 120, easing: E.def }));
  }

  function playSecondLevel(host) {
    // l8-second-level 实测：Panel Y↑ 250ms cubic-bezier(.25,.1,.5,1) · Tabbar Y↓ 200ms · Exit reverse 200ms
    const p = host.querySelector('.dd-sl-panel'), t = host.querySelector('.dd-sl-tab');
    const e = 'cubic-bezier(.25,.1,.5,1)';
    anim(p, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 250, delay: 700, easing: e });
    anim(t, [{ transform: 'translateY(0)' }, { transform: 'translateY(120%)' }], { duration: 200, delay: 700, easing: e });
    anim(p, [{ transform: 'translateY(0)' }, { transform: 'translateY(110%)' }], { duration: 200, delay: 2100, easing: e, fill: 'forwards' });
    anim(t, [{ transform: 'translateY(120%)' }, { transform: 'translateY(0)' }], { duration: 200, delay: 2100, easing: e, fill: 'forwards' });
  }

  function playShutterFlash(host) {
    // l8-photo-shutter 实测：Shutter scale 1→.9 100ms default · Flash opacity 0→1 100ms → 1→0 200ms ·
    // Send btn scale .7→1 200ms [.13,.74][.67,.79] · Undo scale .9→1 300ms default
    const sh = host.querySelector('.dd-shf-shutter'), fl = host.querySelector('.dd-shf-flash'),
      send = host.querySelector('.dd-shf-send'), undo = host.querySelector('.dd-shf-undo');
    const e = E.def;
    anim(sh, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 100, delay: 400, easing: e });
    anim(fl, [{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: 400, easing: e });
    anim(fl, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 500, easing: e, fill: 'forwards' });
    anim(send, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 200, delay: 500, easing: 'cubic-bezier(.13,.74,.67,.79)' });
    anim(undo, [{ opacity: 0, transform: 'translateX(-50%) scale(.9)' }, { opacity: 1, transform: 'translateX(-50%) scale(1)' }], { duration: 300, delay: 500, easing: e });
  }

  function playInputOverflow(host) {
    // l8-input-overflow 实测：Bar width 0→1 · 1000ms linear · Text width 0→1 · 1000ms ·
    // Color #F8FCFD → #FA5A5A · 300ms @1000 · Toast Y↑ + opacity 300ms @1000
    const bar = host.querySelector('.dd-io-bar'), text = host.querySelector('.dd-io-text'), toast = host.querySelector('.dd-io-toast');
    const keys=document.createElement('div');
    keys.className='dd-keys';
    keys.innerHTML=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map(row=>[...row].map(ch=>'<i>'+ch+'</i>').join('')).join('<br>');
    host.querySelector('.dd-io').append(keys);
    if(LMK.isZh()){text.textContent='在这里输入一段描述，分享你在这片山谷中的所见所闻。';toast.textContent='字数已超出限制'}
    anim(bar, [{ width: '150px' }, { width: '330px' }], { duration: 1000, easing: 'linear' });
    anim(text, [{ width: '0px' }, { width: '100%' }], { duration: 1000, easing: 'linear' });
    anim(bar, [{ backgroundColor: '#f8fcfd' }, { backgroundColor: '#fa5a5a' }], { duration: 300, delay: 1000, easing: E.def });
    anim(toast, [{ opacity: 0, transform: 'translate(-50%,20px)' }, { opacity: 1, transform: 'translate(-50%,0)' }], { duration: 300, delay: 1000, easing: E.def });
  }

  function playBadges(host) {
    const bs = [...host.querySelectorAll('.dd-badge')];
    // 文档实测：间隔 66ms，单个 Scale 1.6→1 + Opacity 0→1 · 233ms · linear
    bs.forEach((b, i) => anim(b, [{ opacity: 0, transform: 'scale(1.6)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 233, delay: i * 66, easing: 'linear' }));
  }

  function playScrollUp(host) {
    const lines = [...host.querySelectorAll('.dd-line')];
    const offsets = [200, 300, 400, 500, 600];
    lines.forEach((l, i) => {
      anim(l, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 1000, delay: offsets[i], easing: E.def });
    });
    anim(host.querySelector('.dd-page'), [{ transform: 'translateY(24px)' }, { transform: 'translateY(0)' }], { duration: 1000, delay: 200, easing: E.def });
  }

  function playBubbles(host) {
    const b = [...host.querySelectorAll('.dd-bubble')];
    const seq = [
      [0, 300, 'translateY(10px)'],
      [1300, 200, 'translateY(-8px)'],
      [1700, 300, 'translateY(10px)']
    ];
    anim(b[0], [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 300, delay: seq[0][0], easing: E.def });
    anim(b[0], [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: seq[1][0], easing: E.def });
    anim(b[1], [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 500, delay: seq[2][0], easing: E.def });
  }

  function playSharePop(host) {
    const mask = host.querySelector('.dd-mask');
    const dlg = host.querySelector('.dd-dialog');
    const toast = host.querySelector('.dd-toast');
    anim(mask, [{ opacity: 0 }, { opacity: .7 }], { duration: 300, easing: 'cubic-bezier(.25,.1,.5,1)' });
    anim(dlg, [{ opacity: 0, transform: 'translateY(80px) scale(.7)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
      { duration: 700, delay: 100, easing: 'cubic-bezier(.52,-.02,.06,1.51)' });
    anim(toast, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 500, delay: 800, easing: E.def });
    anim(mask, [{ opacity: .7 }, { opacity: .7 }, { opacity: 0 }], { duration: 360, delay: 2040, fill: 'forwards' });
    anim(dlg, [{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(80px) scale(.9)' }],
      { duration: 360, delay: 2040, fill: 'forwards' });
    anim(toast, [{ opacity: 1 }, { opacity: 1 }, { opacity: 0 }], { duration: 360, delay: 2040, fill: 'forwards' });
  }

  function playCongrats(host) {
    const mask = host.querySelector('.dd-mask');
    const dlg = host.querySelector('.dd-dialog');
    anim(mask, [{ opacity: 0 }, { opacity: .7 }], { duration: 300, easing: E.def });
    anim(dlg, [{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 420, easing: E.spring });
    anim(mask, [{ opacity: .7 }, { opacity: .7 }, { opacity: 0 }], { duration: 360, delay: 2040, fill: 'forwards' });
    anim(dlg, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.94)' }],
      { duration: 360, delay: 2040, fill: 'forwards' });
  }

  function playStudyScale(host) {
    const s = host.querySelector('.dd-scale');
    anim(s, [
      { transform: 'scale(1)' }, { transform: 'scale(.85)' }, { transform: 'scale(1)' },
      { transform: 'scale(.85)' }, { transform: 'scale(1)' }
    ], { duration: 1100, easing: 'linear' });
  }

  function playFingerGuide(host) {
    const button=host.querySelector('.guide-action');
    anim(host.querySelector('.dd-dot'),[
      {opacity:0,transform:'translate(52px,38px)'},
      {opacity:1,transform:'translate(0,0)',offset:.36},
      {opacity:1,transform:'scale(.82)',offset:.48},
      {opacity:1,transform:'scale(1)',offset:.66},
      {opacity:0,transform:'translate(24px,22px)'}
    ],{duration:1500,delay:420});
    anim(button,[{transform:'none'},{transform:'scale(.94)'},{transform:'none'}],{duration:260,delay:1010});
  }

  function playPressFlash(host) {
    const bg = host.querySelector('.dd-btn i');
    const label = host.querySelector('.dd-btn b');
    anim(bg, [{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: 200, easing: E.def });
    anim(label, [{ transform: 'translateY(0)' }, { transform: 'translateY(2px)' }], { duration: 100, delay: 200, easing: E.def });
    anim(bg, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, delay: 500, easing: E.def });
    anim(label, [{ transform: 'translateY(2px)' }, { transform: 'translateY(0)' }], { duration: 100, delay: 500, easing: E.def });
  }

  function playFloatLoop(host) {
    const el = host.querySelector('.dd-float');
    anim(el, [{ transform: 'translateY(0)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0)' }],
      { duration: 1000, iterations: 3, easing: 'linear' });
  }

  function playDialogStagger(host) {
    const mask = host.querySelector('.dd-mask');
    const parts = [...host.querySelectorAll('.dd-ico, .dd-t2, .dd-card2')];
    anim(mask, [{ opacity: 0 }, { opacity: .7 }], { duration: 300, easing: E.def });
    parts.forEach((el, i) => {
      anim(el, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: 300 + i * 100, easing: 'cubic-bezier(.2,0,0,1)' });
    });
  }

  function playRewardPop(host) {
    const el = host.querySelector('.dd-star');
    anim(el, [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 200, delay: 320, easing: 'linear' });
  }

  function playPopDown(host) {
    const el = host.querySelector('.dd-chest');
    anim(el, [{ opacity: 0, transform: 'translateY(-20px) scale(1.2)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
      { duration: 400, delay: 200, easing: 'cubic-bezier(.25,.1,.5,1)' });
  }

  function playBreathe(host) {
    const el = host.querySelector('.dd-breathe');
    anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }],
      { duration: 1200, iterations: 2, easing: 'linear' });
  }

  function playDeck(host) {
    const cards = [...host.querySelectorAll('.dd-pcard')];
    const spec = [
      { y: 40, x: 0, rot: -5, d: 0 },
      { y: 88, x: 84, rot: -17, d: 60 },
      { y: 70, x: -60, rot: 9, d: 120 }
    ];
    cards.forEach((c, i) => {
      const s = spec[i];
      anim(c, [
        { opacity: 0, transform: 'translate(' + s.x + 'px,' + s.y + 'px) rotate(' + s.rot + 'deg) scale(1.04)' },
        { opacity: 1, transform: 'translate(0,0) rotate(0deg) scale(1)' }
      ], { duration: 620, delay: s.d, easing: 'cubic-bezier(.34,1.3,.64,1)' });
    });
  }

  function playLabelPulse(host) {
    const el=host.querySelector('.dd-pulse');
    const frames=Array.from({length:7},(_,i)=>({transform:'scale('+(i%2?1.1:1)+')',offset:i*.05}));
    frames.push({transform:'scale(1)',offset:1});
    anim(el,frames,{duration:2000,iterations:Infinity,easing:'linear'});
  }

  function playCollapse(host) {
    const el = host.querySelector('.dd-breathe');
    anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(.8)' }, { transform: 'scale(1)' }],
      { duration: 300, easing: 'cubic-bezier(.25,.1,.5,1)' });
  }

  function playToastRise(host) {
    const el = host.querySelector('.dd-toastbox');
    anim(el, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 420, easing: 'cubic-bezier(.34,1.24,.64,1)' });
    anim(el,[{transform:'none'},{transform:'translateY(-10px)'}],{duration:200,delay:1520});
    anim(el,[{opacity:1},{opacity:0}],{duration:100,delay:1620});
  }

  function playNod(host) {
    const el = host.querySelector('.dd-sel');
    anim(el, [{ transform: 'translateY(0)' }, { transform: 'translateY(5px)' }, { transform: 'translateY(0)' }],
      { duration: 800, easing: 'linear' });
  }

  function playBricks(host) {
    const bricks = [...host.querySelectorAll('.dd-brick')];
    const glow = host.querySelector('.dd-glow');
    const prize = host.querySelector('.dd-prize');
    bricks.forEach((b, i) => {
      const yellow = b.classList.contains('y');
      anim(b, [{ opacity: yellow ? 0 : 1, transform: 'translateY(' + (yellow ? 20 : -20) + 'px)' },
        { opacity: 1, transform: 'translateY(0)' }],
        { duration: yellow ? 500 : 320, delay: i * 60, easing: E.def });
    });
    anim(glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 260, easing: E.def });
    anim(prize, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.1)' }], { duration: 250, delay: 260, easing: E.def });
    anim(prize, [{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 350, delay: 510, easing: E.def });
    anim(glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 1400, easing: E.def });
  }

  function playLetter(host) {
    const page = host.querySelector('.dd-letter');
    const lines = [...host.querySelectorAll('.dd-letter .ln')];
    const photo = host.querySelector('.dd-letter .ph');
    anim(page, [{ transform: 'translateX(375px)' }, { transform: 'translateX(0)' }], { duration: 400, easing: E.def });
    lines.forEach((l, i) => anim(l, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 500, delay: 200 + i * 100, easing: E.def }));
    anim(photo, [{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 500, delay: 800, easing: 'cubic-bezier(.2,.7,.15,1.1)' });
  }

  function openGift(mask, gift, lid, dialog) {
    const run=(el,frames,duration,delay=0,easing='ease-out')=>
      el.animate(frames,{duration,delay,easing,fill:'both'});
    run(mask,{opacity:[0,.62]},300);
    run(gift,{opacity:[0,1],transform:['scale(.75)','scale(1)']},300,0,'cubic-bezier(.2,.8,.3,1.3)');
    run(gift,{scale:[1,.93,1.06,1]},300,700);
    run(lid,{transform:['none','translate(-12px,-54px) rotate(-16deg)'],opacity:[1,1,0]},320,940);
    gift.animate({transform:['none','translateY(74px) scale(.72)'],opacity:[1,0]},
      {duration:300,delay:1280,fill:'forwards'});
    run(dialog,{transform:['translateY(48px) scale(.65)','none'],opacity:[0,1]},520,1400,'cubic-bezier(.24,1.42,.48,1)');
  }
  function playGift(host) {
    const get=sel=>host.querySelector(sel);
    const dialog=get('.gift-reward');
    get('.gift-reward strong').textContent=LMK.isZh()?'获得奖励':'Reward unlocked';
    get('.gift-reward b').textContent=LMK.isZh()?'领取 100 积分':'Claim 100 points';
    openGift(get('.dd-mask'),get('.dd-gift2'),get('.lid'),dialog);
    anim(get('.box'),[{boxShadow:'0 0 0 #fff0'},{boxShadow:'0 -18px 36px #fff9'},{boxShadow:'0 -5px 18px #fff0'}],{duration:490,delay:980});
    for(const el of [dialog,get('.dd-mask')]){
      anim(el,[{opacity:el===dialog?1:.62},{opacity:0}],{duration:260,delay:2970,fill:'forwards'});
    }
  }

  function playSpin(host) {
    const ring = host.querySelector('.dd-ring');
    anim(ring, [{ opacity: 0, transform: 'rotate(0deg)' }, { opacity: 1, transform: 'rotate(180deg)' }, { opacity: 1, transform: 'rotate(360deg)' }],
      { duration: 5000, easing: 'linear' });
  }

  function playMorph(host) {
    const el = host.querySelector('.dd-morph');
    anim(el, [{ opacity: 0, transform: 'translateY(-20px) scale(1)', borderRadius: '0px' },
      { opacity: 1, transform: 'translateY(0) scale(.95)', borderRadius: '40px' }],
      { duration: 300, easing: E.def });
  }

  function playDisc(host) {
    const disc = host.querySelector('.dd-disc');
    const arm = host.querySelector('.dd-arm');
    anim(disc, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 9000, iterations: Infinity, easing: 'linear' });
    anim(arm, [{ transform: 'rotate(-24deg)' }, { transform: 'rotate(0deg)' }], { duration: 500, easing: E.def });
  }

  function playSwing(host) {
    const el = host.querySelector('.dd-env');
    anim(el, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(0deg)' }],
      { duration: 3500, iterations: Infinity, easing: 'linear' });
  }

  function playSplash(host) {
    const a = host.querySelector('.dd-screen');
    const b = host.querySelector('.dd-screen.b');
    anim(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 300, easing: 'cubic-bezier(.42,0,1,1)', fill: 'both' });
    anim(b, [{ opacity: 0 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0 }], { duration: 1400, delay: 500, easing: E.def, fill: 'both' });
  }

  function playLoadState(host) {
    const btn=host.querySelector('.dd-lbtn');
    const loader=host.querySelector('.save-spinner');
    const check=host.querySelector('.dd-check');
    anim(btn,[{transform:'scale(1)'},{transform:'scale(.95)'},{transform:'scale(1)'}],{duration:200});
    anim(btn,[{opacity:1,transform:'scaleX(1)'},{opacity:0,transform:'scaleX(.32)'}],{duration:200,delay:200});
    anim(loader,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.88},{opacity:0}],{duration:1000,delay:200});
    anim(loader,[{transform:'rotate(0)'},{transform:'rotate(540deg)'}],{duration:1000,delay:200,easing:'linear'});
    anim(check,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)'}],{duration:430,delay:1140,easing:E.spring});
  }

  function playSpark(host) {
    const flame = host.querySelector('.dd-flame');
    const num = host.querySelector('.dd-num');
    anim(flame, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: E.def });
    anim(num, [{ opacity: 0, transform: 'scale(2)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520, delay: 180, easing: 'cubic-bezier(.3,1.35,.6,1)' });
  }

  function playEgg(host) {
    anim(host.querySelector('.dd-egg'), [
      { transform: 'rotate(0deg)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(0deg)' },
      { transform: 'rotate(10deg)' }, { transform: 'rotate(0deg)' }
    ], { duration: 3000, iterations: Infinity, easing: 'linear' });
  }

  function playEntry(host) {
    const btn = host.querySelector('.dd-entry');
    const menu = host.querySelector('.dd-menu');
    const items = [...host.querySelectorAll('.dd-menu i')];
    anim(btn, [{ transform: 'scale(1)' }, { transform: 'scale(.8)' }], { duration: 200, easing: E.def });
    anim(btn, [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 300, delay: 200, easing: 'linear' });
    anim(menu, [{ height: '0px' }, { height: '66px' }], { duration: 400, delay: 500, easing: E.def });
    items.forEach((it, i) => anim(it, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 500 + i * 5, easing: E.def }));
  }

  function playMuseum(host) {
    const items = [...host.querySelectorAll('.dd-mitem')];
    anim(items[0], [{ transform: 'scale(1) rotate(0deg)' }, { transform: 'scale(1) rotate(24deg)' }], { duration: 300, easing: E.def });
    anim(items[1], [{ transform: 'scale(1) rotate(24deg)', opacity: .4 }, { transform: 'scale(1.2) rotate(0deg)', opacity: 1 }], { duration: 300, delay: 600, easing: E.def });
    anim(items[0], [{ transform: 'scale(1) rotate(24deg)', opacity: 1 }, { transform: 'scale(.9) rotate(24deg)', opacity: .4 }], { duration: 300, delay: 600, easing: E.def });
  }

  function playBlindBox(host) {
    const g = host.querySelector('.dd-gift');
    anim(g, [{ transform: 'translate(0,0) rotate(0deg) scale(1)' }, { transform: 'translate(-70px,-60px) rotate(-20deg) scale(2)' }],
      { duration: 500, easing: 'cubic-bezier(.42,0,.58,1)' });
    anim(g, [{ transform: 'translate(-70px,-60px) rotate(-20deg) scale(2)' }, { transform: 'translate(-70px,-60px) rotate(0deg) scale(2.4)' }],
      { duration: 400, delay: 900, easing: 'cubic-bezier(.42,0,.58,1)' });
  }

  function playTripProgress(host) {
    const stars = [...host.querySelectorAll('.dd-star2')];
    const bar = host.querySelector('.dd-prog i');
    stars.forEach((s, i) => anim(s, [{ transform: 'rotate(45deg) scale(0)' }, { transform: 'rotate(45deg) scale(1)' }],
      { duration: 420, delay: 100 + i * 150, easing: 'cubic-bezier(.34,1.4,.64,1)' }));
    anim(bar, [{ width: '0%' }, { width: '100%' }], { duration: 500, delay: 300, easing: 'linear' });
  }

  function playAnswerBook(host) {
    const book = host.querySelector('.dd-book');
    const lines = [...host.querySelectorAll('.dd-book .l')];
    anim(book, [{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 100, easing: E.def });
    lines.forEach((l, i) => anim(l, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, delay: 400 + i * 100, easing: E.def }));
  }

  function playTabSwitch(host) {
    const tabs=host.querySelectorAll('.dd-tab');
    tabs.forEach((el,i)=>{
      el.textContent=['⌂','✦','♡'][i];
      if(i===2)return;
      const on={backgroundColor:'#18181a',color:'#fff'},off={backgroundColor:'#e4e4df',color:'#555'};
      anim(el,[i?off:on,i?on:off],{duration:200,delay:350});
      anim(el,[{transform:'scale(1)'},{transform:'scale(.66)'},{transform:'scale(1)'}],{duration:400,delay:240});
    });
  }

  function playSidebar(host) {
    const el = host.querySelector('.dd-side');
    el.style.left = '0px'; el.style.top = '0px';
    anim(el, [{ transform: 'translateX(-112px)' }, { transform: 'translateX(0)' }], { duration: 300, easing: E.def });
    anim(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(-112px)' }], { duration: 300, delay: 1200, easing: E.def });
  }

  function playScrollbar(host) {
    const b = host.querySelector('.bar2');
    anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'linear' });
    anim(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 1300, easing: 'linear' });
  }

  function playButtonTint(host) {
    const el = host.querySelector('.dd-tint');
    anim(el, [{ backgroundColor: '#ffffff' }, { backgroundColor: '#aaddff' }], { duration: 100, easing: 'linear', fill: 'both' });
    anim(el, [{ opacity: 1 }, { opacity: 1 }, { opacity: 1 }], { duration: 600, fill: 'both' });
    anim(el,[{backgroundColor:'#aaddff'},{backgroundColor:'#fff'}],{duration:200,delay:800});
  }

  function playSkeleton(host) {
    const sk=host.querySelector('.dd-sk');
    anim(sk,[{opacity:.45},{opacity:1},{opacity:.45}],{duration:1400,easing:'ease-in-out'});
    anim(sk,[{opacity:.45},{opacity:0}],{duration:200,delay:1400});
    [...host.querySelector('.sk-loaded').children].forEach((row,i)=>
      anim(row,[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:200,delay:1500+i*60,easing:E.def}));
  }

  function playCardSpin(host) {
    const el = host.querySelector('.dd-spincard');
    anim(el, [{ opacity: 0, transform: 'perspective(600px) rotateY(0deg) scale(0)' },
      { opacity: 1, transform: 'perspective(600px) rotateY(360deg) scale(1)' }],
      { duration: 800, delay: 100, easing: E.def });
  }

  function playTaskExpand(host) {
    const el = host.querySelector('.dd-task');
    const tasks=el.querySelector('.tasks');
    anim(tasks,[{opacity:0},{opacity:1}],{duration:200,delay:100});
    anim(tasks,[{opacity:1},{opacity:0}],{duration:150,delay:1400});
    anim(el.querySelector('span'),[{color:'#808088'},{color:'#16161a'}],{duration:300});
    anim(el, [{ height: '40px' }, { height: '96px' }], { duration: 300, easing: E.def });
    anim(el, [{ height: '96px' }, { height: '40px' }], { duration: 300, delay: 1400, easing: E.def });
  }

  function playClouds(host) {
    const cs = [...host.querySelectorAll('.dd-cloud')];
    const dur = [5000, 10000, 15000];
    cs.forEach((c, i) => anim(c, [{ transform: 'translateX(210px)' }, { transform: 'translateX(-110px)' }],
      { duration: dur[i], delay: i * 400, iterations: Infinity, easing: 'linear' }));
  }

  function playInvite(host) {
    const el = host.querySelector('.dd-invite');
    anim(el, [
      { transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1.03)' },
      { transform: 'scale(.98)' }, { transform: 'scale(1)' }, { transform: 'scale(1)' }
    ], { duration: 1400, iterations: Infinity, easing: 'cubic-bezier(.42,0,.58,1)' });
  }

  /* ShopSpark · 商业化（礼盒 → 优惠券翻出 + 倒计时） */
  function playSpCoupon(host) {
    const gift = host.querySelector('.dd-gift2');
    const lid = host.querySelector('.dd-gift2 .lid');
    const box = host.querySelector('.dd-gift2 .box');
    const coupon = host.querySelector('.dd-coupon');
    const claim = host.querySelector('.dd-claim');
    const ct = host.querySelector('.dd-coupon .ct');
    anim(gift, [{ transform: 'scale(1)' }, { transform: 'scale(.93)' }, { transform: 'scale(1.06)' }],
      { duration: 300, delay: 900, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    anim(lid, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: 'translateY(-30px) rotate(-16deg)', opacity: 0 }],
      { duration: 320, delay: 1140, easing: 'cubic-bezier(.3,0,.7,1)' });
    anim(box, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 1320 });
    anim(gift, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: 1340 });
    anim(coupon, [
      { opacity: 0, transform: 'scale(.9) scaleX(.12)' },
      { opacity: 1, transform: 'scale(1.06) scaleX(1)', offset: .62 },
      { opacity: 1, transform: 'scale(1) scaleX(1)' }
    ], { duration: 420, delay: 1260, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    anim(claim, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 320, delay: 1620, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    anim(ct, [{ opacity: 1 }, { opacity: .35 }, { opacity: 1 }],
      { duration: 900, delay: 1700, iterations: Infinity, easing: 'ease-in-out' });
  }

  /* ShopSpark · 金币雨 + 大金币 + 改价 */
  function playSpRain(host) {
    const rain = host.querySelector('.dd-rain');
    if (rain && !rain.children.length) {
      for (let i = 0; i < 14; i++) {
        const c = document.createElement('i');
        c.className = 'dd-coin2';
        c.style.left = (10 + ((i * 27) % 330)) + 'px';
        rain.appendChild(c);
      }
    }
    const coins = rain ? [...rain.children] : [];
    coins.forEach((c, i) => {
      const dx = ((i % 3) - 1) * 14;
      const end = 430 + (i % 4) * 80;
      anim(c, [
        { opacity: 0, transform: 'translate(0px,-46px) rotate(0deg) scale(.8)' },
        { opacity: 1, offset: .12, transform: 'translate(' + dx + 'px,40px) rotate(80deg) scale(1)' },
        { opacity: 1, offset: .72, transform: 'translate(' + (-dx) + 'px,' + (end - 90) + 'px) rotate(260deg) scale(1)' },
        { opacity: 0, transform: 'translate(0px,' + end + 'px) rotate(340deg) scale(.95)' }
      ], { duration: 1000 + (i % 5) * 70, delay: 240 + i * 55, easing: 'cubic-bezier(.35,0,.65,1)' });
    });
    const big = host.querySelector('.dd-bigcoin');
    anim(big, [
      { opacity: 0, transform: 'scale(.5)' },
      { opacity: 1, transform: 'scale(1.08)', offset: .7 },
      { opacity: 1, transform: 'scale(1)' }
    ], { duration: 420, delay: 620, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    anim(big, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 166, delay: 1050 });
    anim(big, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 151, delay: 1216 });
    const price = host.querySelector('.dd-price');
    anim(price, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 300, delay: 1180, easing: 'cubic-bezier(0,0,0,1)' });
    anim(price.querySelector('b'), [{ transform: 'scale(1)' }, { transform: 'scale(1.16)' }, { transform: 'scale(1)' }],
      { duration: 300, delay: 1460, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    const get = host.querySelector('.dd-get');
    anim(get, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 320, delay: 1620, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }

  /* ShopSpark · 皇冠 + 星光 + 购买成功 */
  function playSpCrown(host) {
    const crown = host.querySelector('.dd-crown');
    anim(crown, [
      { opacity: 0, transform: 'translateY(-48px) scale(.55)' },
      { opacity: 1, transform: 'translateY(0) scale(1.12)', offset: .72 },
      { opacity: 1, transform: 'translateY(0) scale(1)' }
    ], { duration: 460, delay: 180, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    [...host.querySelectorAll('.dd-spark')].forEach((s, i) => {
      const x = parseFloat(s.style.left), y = parseFloat(s.style.top);
      const dx = 195 - x, dy = 288 - y;
      anim(s, [
        { opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2)' },
        { opacity: 1, offset: .45, transform: 'translate(' + (dx * .3) + 'px,' + (dy * .3) + 'px) scale(1.15)' },
        { opacity: 0, transform: 'translate(0,0) scale(.5)' }
      ], { duration: 640, delay: 260 + i * 28, easing: 'cubic-bezier(.2,.6,.3,1)' });
    });
    const ok = host.querySelector('.dd-ok'), sub = host.querySelector('.dd-oksub'), btn = host.querySelector('.dd-okbtn');
    anim(ok, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 380, delay: 380, easing: 'cubic-bezier(0,0,0,1)' });
    anim(sub, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 380, delay: 480, easing: 'cubic-bezier(0,0,0,1)' });
    anim(btn, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 300, delay: 660, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }

  /* Popmaker · 地图进入 / 退出（标注表：地图 1→.9 100 → 1 200 · 闪白 200/200 · 内容 x+20 错 20） */
  function playPmMap(host) {
    const plate = host.querySelector('.dd-map');
    const flash = host.querySelector('.dd-flash');
    const top = host.querySelector('.dd-mtop');
    const cards = [...host.querySelectorAll('.dd-mcard')];
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    anim(plate, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 100, easing: 'linear' });
    anim(plate, [{ transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 200, delay: 100, easing: DEF });
    anim(flash, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 200, easing: DEF });
    anim(flash, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 400, easing: DEF });
    anim(top, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 400, easing: DEF });
    cards.forEach((c, i) => {
      const d = 400 + i * 20;
      anim(c, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: d, easing: DEF });
      anim(c, [{ transform: 'translateX(20px)' }, { transform: 'translateX(0)' }], { duration: 400, delay: d, easing: 'cubic-bezier(0,0,0,1)' });
    });
    const OUT = 1600;
    // fill:'forwards' on the exit phase so its delay doesn't back-fill from frame 0
    anim(flash, [{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: OUT, easing: DEF, fill: 'forwards' });
    anim(plate, [{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 600, delay: OUT + 100, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'forwards' });
    anim(top, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, delay: OUT, easing: 'linear', fill: 'forwards' });
    cards.forEach((c, i) => anim(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, delay: OUT + i * 10, easing: 'linear', fill: 'forwards' }));
    anim(flash, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: OUT + 100, easing: DEF, fill: 'forwards' });
  }

  /* HiNoter · 全屏试用弹窗（标题 1→.95 200-400 →1 400-600 · 彩带 200-1800 · 文字/步骤图/按钮 阶梯上浮 20pt） */
  function playTrialPop(host) {
    const t = host.querySelector('.tp-t'), l = host.querySelector('.tp-l');
    const steps = host.querySelector('.dd-steps'), cta = host.querySelector('.dd-tp-cta');
    const burst = host.querySelector('.burst2');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', DEC = 'cubic-bezier(0,0,0,1)';
    if (burst && !burst.children.length) {
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('i');
        s.className = 'dd-conf2';
        s.dataset.ang = (i / 16) * 360 + (i % 3) * 12;
        s.dataset.d = 90 + (i % 5) * 34;
        s.dataset.rot = 60 + (i * 53) % 300;
        s.style.background = i % 3 === 0 ? '#0e0e10' : (i % 3 === 1 ? '#3b3b3f' : '#8a8a84');
        burst.appendChild(s);
      }
    }
    anim(t, [{ transform: 'scale(1)' }, { transform: 'scale(.95)' }], { duration: 200, delay: 200, easing: DEF });
    anim(t, [{ transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 200, delay: 400, easing: DEF });
    [...(burst ? burst.children : [])].forEach((s, i) => {
      const a = (+s.dataset.ang) * Math.PI / 180, d = +s.dataset.d;
      anim(s, [
        { opacity: 0, transform: 'translate(0,0) scale(.4) rotate(0deg)' },
        { opacity: 1, offset: .25, transform: 'translate(' + (Math.cos(a) * d * .5) + 'px,' + (Math.sin(a) * d * .5) + 'px) scale(1) rotate(' + (+s.dataset.rot * .5) + 'deg)' },
        { opacity: 0, transform: 'translate(' + (Math.cos(a) * d) + 'px,' + (Math.sin(a) * d + 26) + 'px) scale(.9) rotate(' + s.dataset.rot + 'deg)' }
      ], { duration: 1600, delay: 200, easing: 'linear' });
    });
    anim(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 300, easing: DEF });
    anim(l, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 300, easing: DEC });
    anim(steps, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 400, easing: DEF });
    anim(steps, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 400, easing: DEC });
    anim(cta, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 500, easing: DEF });
    anim(cta, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 500, easing: DEC });
  }

  /* HiNoter · 录音按钮：点开黑点放大、收起画一圈 70pt 描边 */
  function playRecBtn(host) {
    const veil = host.querySelector('.dd-veil'), dot = host.querySelector('.dd-dot');
    const grad = host.querySelector('.dd-grad'), ring = host.querySelector('.dd-ring2');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', DEC = 'cubic-bezier(0,0,0,1)';
    anim(dot, [{ transform: 'scale(.4)' }, { transform: 'scale(1.1)' }], { duration: 200, easing: DEF });
    anim(dot, [{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300, delay: 200, easing: DEF });
    anim(veil, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: DEF });
    const STOP = 1100;
    anim(grad, [{ transform: 'scale(1)' }, { transform: 'scale(.35)' }], { duration: 200, delay: STOP, easing: DEF, fill: 'forwards' });
    anim(grad, [{ transform: 'scale(.35)' }, { transform: 'scale(.4)' }], { duration: 300, delay: STOP + 200, easing: DEF, fill: 'forwards' });
    anim(veil, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: STOP, easing: DEF, fill: 'forwards' });
    anim(ring, [{ opacity: 1, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 1000, delay: STOP, easing: DEC, fill: 'forwards' });
    anim(ring, [{ borderWidth: '10px' }, { borderWidth: '0px' }], { duration: 1000, delay: STOP, easing: DEF, fill: 'forwards' });
  }

  /* TalkChinese · 圆形展开开场（白圆 0→1 300ms [.3,0][.8,.15]，logo/蓝字/4 行文字各 y+20 300ms decelerate，错 100ms） */
  function playCircleIntro(host) {
    const circle = host.querySelector('.dd-circle');
    const logo = host.querySelector('.dd-intro .logo');
    const blue = host.querySelector('.dd-intro .bline');
    const lines = [...host.querySelectorAll('.dd-intro .tline')];
    const DEC = 'cubic-bezier(0,0,0,1)';
    anim(circle, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,0,.8,.15)' });
    const rise = (el, start) => {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: start, easing: 'linear' });
      anim(el, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 300, delay: start, easing: DEC });
    };
    rise(logo, 200);
    rise(blue, 300);
    lines.forEach((l, i) => rise(l, 400 + i * 100));
  }

  /* TalkChinese · 角色轮播切换（旧卡 x-375pt + scale 1→.8 600ms，新卡 x+375pt→0 600ms，遮罩 300ms 淡出） */
  function playRoleCarousel(host) {
    const mask = host.querySelector('.dd-mask2');
    const a = host.querySelector('.dd-role.a'), b = host.querySelector('.dd-role.b');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', DEC = 'cubic-bezier(0,0,0,1)';
    anim(mask, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: DEF });
    anim(a, [{ transform: 'translateX(0) scale(1)' }, { transform: 'translateX(-150px) scale(.8)' }], { duration: 600, easing: DEF });
    anim(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 300, easing: 'linear' });
    anim(b, [{ transform: 'translateX(150px) scale(.85)' }, { transform: 'translateX(0) scale(1)' }], { duration: 600, easing: DEF });
    anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 0, easing: 'linear' });
  }

  /* TalkChinese · 课程卡展开 + 三行文字轮播（高度 0→300 展开、图标 90°、中间行放大变深、停留 1.5s） */
  function playCourseCarousel(host) {
    const body = host.querySelector('.dd-cc .body');
    const arrow = host.querySelector('.dd-cc .h u');
    const l1 = host.querySelector('.dd-cc .ln.a'), l2 = host.querySelector('.dd-cc .ln.b'), l3 = host.querySelector('.dd-cc .ln.c');
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    anim(body, [{ height: '0px' }, { height: '156px' }], { duration: 300, easing: DEF });
    anim(arrow, [{ transform: 'rotate(45deg)' }, { transform: 'rotate(135deg)' }], { duration: 200, easing: DEF });
    // 中间行原本放大，轮播一格后缩小变灰；下一行放大变深；上一行滑出
    anim(l2, [{ transform: 'translateY(0) scale(1.2)' }, { transform: 'translateY(-52px) scale(1)' }], { duration: 600, delay: 300, easing: DEF });
    anim(l2, [{ color: '#0e0e10' }, { color: '#9a9a93' }], { duration: 600, delay: 300, easing: 'linear' });
    anim(l3, [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-52px) scale(1.2)' }], { duration: 600, delay: 300, easing: DEF });
    anim(l3, [{ color: '#9a9a93' }, { color: '#0e0e10' }], { duration: 600, delay: 300, easing: 'linear' });
    anim(l1, [{ transform: 'translateY(0)' }, { transform: 'translateY(-52px)' }], { duration: 600, delay: 300, easing: DEF });
    anim(l1, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 300, easing: 'linear' });
  }

  /* TalkChinese · 星星点击：文案换新 + IP 换装（旧 1→0 100ms、新 0→1 100–200ms，原点在下方） */
  function playIpSwap(host) {
    const a = host.querySelector('.dd-ip'), b = host.querySelector('.dd-ip.b');
    const c1 = host.querySelector('.dd-cap'), c2 = host.querySelector('.dd-cap.b');
    const IO = 'cubic-bezier(.42,0,.58,1)';
    anim(c1, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'linear' });
    anim(c2, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 200, easing: 'linear' });
    anim(a, [{ transform: 'scale(1)' }, { transform: 'scale(0)' }], { duration: 100, easing: IO, fill: 'forwards' });
    anim(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: 'linear', fill: 'forwards' });
    anim(b, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 100, delay: 100, easing: IO, fill: 'forwards' });
    anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: 100, easing: 'linear', fill: 'forwards' });
    const stars = [...host.querySelectorAll('.dd-starrow i')];
    stars.forEach((s, i) => {
      anim(s, [{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
        { duration: 500, delay: i * 40, easing: 'linear' });
    });
  }

  /* HiNoter · 首次录音引导（内容 600ms 淡入、箭头 10pt 上下 300/300 循环、圆环 1→1.5 1000ms 扩散） */
  function playFirstGuide(host) {
    const guide = host.querySelector('.dd-guide');
    const arrow = host.querySelector('.dd-guide .arw');
    const rip = host.querySelector('.dd-guide .rip');
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    anim(guide, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: DEF });
    anim(arrow, [
      { transform: 'translateY(0)' },
      { transform: 'translateY(10px)' },
      { transform: 'translateY(0)' }
    ], { duration: 600, iterations: Infinity, easing: DEF });
    anim(rip, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }],
      { duration: 1000, delay: 300, iterations: Infinity, easing: DEF });
  }

  /* OtterSleep · 引导内容切换（标题/小字/按钮 20pt↑ 600 decelerate，气泡 ±10° + 10pt 漂浮 1s 往返，旧内容 40pt↑ 上飞） */
  function playOsGuide(host) {
    const g1 = host.querySelector('.dd-os .grp.a'), g2 = host.querySelector('.dd-os .grp.b');
    const DEC = 'cubic-bezier(0,0,0,1)', DEF = 'cubic-bezier(.25,.1,.25,1)';
    const rise = (el, d) => {
      anim(el, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: d, easing: DEC });
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: d, easing: DEF });
    };
    rise(g1.querySelector('.hd'), 0);
    rise(g1.querySelector('.sub'), 100);
    rise(g1.querySelector('.wave'), 100);
    rise(g1.querySelector('.cta'), 0);
    [...g1.querySelectorAll('.bub'), ...g2.querySelectorAll('.bub')].forEach((b, i) => {
      anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 100 + (i % 3) * 60, easing: DEF });
      anim(b, [
        { transform: 'rotate(-10deg) translateY(0)' },
        { transform: 'rotate(10deg) translateY(10px)' },
        { transform: 'rotate(-10deg) translateY(0)' }
      ], { duration: 2000, delay: (i % 3) * 260, iterations: Infinity, easing: 'ease-in-out' });
    });
    const OUT = 1500;
    anim(g1, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-40px)' }],
      { duration: 600, delay: OUT, easing: DEC, fill: 'forwards' });
    anim(g2, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 600, delay: OUT + 100, easing: DEC, fill: 'forwards' });
  }

  /* HeyStar · 两步手势引导（遮罩 0→.7 300ms，手势 1.5s / 2s 循环，文字错 100ms 淡入） */
  function playGestureGuide(host) {
    const scrim = host.querySelector('.dd-scrim');
    const g1 = host.querySelector('.dd-g.a'), g2 = host.querySelector('.dd-g.b');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', IO = 'cubic-bezier(.42,0,.58,1)';
    anim(scrim, [{ opacity: 0 }, { opacity: .7 }], { duration: 300, easing: DEF });
    const show = (g) => {
      anim(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 100, easing: DEF });
      const ic = g.querySelector('.gi');
      anim(ic, [
        { transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }
      ], { duration: 1500, iterations: 1, easing: 'ease-in-out' });
    };
    show(g1);
    anim(g1, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 1700, easing: DEF, fill: 'forwards' });
    anim(g2, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 2000, easing: DEF, fill: 'forwards' });
    const ic2 = g2.querySelector('.gi');
    anim(ic2, [{ transform: 'translateX(-26px)' }, { transform: 'translateX(26px)' }],
      { duration: 2000, delay: 2000, iterations: 1, direction: 'alternate', easing: 'ease-in-out' });
    anim(scrim, [{ opacity: .7 }, { opacity: 0 }], { duration: 300, delay: 3400, easing: DEF, fill: 'forwards' });
    anim(g2, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 3400, easing: DEF, fill: 'forwards' });
  }

  /* ShouXie · 促销卡：价格四段弹动 + 高光每 1.5s 扫过一次 */
  function playPriceShine(host) {
    const price = host.querySelector('.dd-promo .price');
    const shine = host.querySelector('.dd-promo .shine');
    const IO = 'cubic-bezier(.42,0,.58,1)';
    anim(price, [
      { transform: 'scale(1)' },
      { transform: 'scale(.9)', offset: .2 },
      { transform: 'scale(1.1)', offset: .4 },
      { transform: 'scale(.98)', offset: .56 },
      { transform: 'scale(1)', offset: .7 },
      { transform: 'scale(1)' }
    ], { duration: 1000, iterations: Infinity, easing: IO });
    anim(shine, [{ transform: 'translateX(-240px) rotate(8deg)' }, { transform: 'translateX(240px) rotate(8deg)' }],
      { duration: 1000, iterations: Infinity, easing: IO });
  }

  /* Riding · 最佳纪录切换（旧值左移 700 + 柱子塌下，新值左进 + 柱子错 100ms 升起 500） */
  function playRecordSwap(host) {
    const o = host.querySelector('.dd-rec2 .val.o'), n = host.querySelector('.dd-rec2 .val.n');
    const bars = [...host.querySelectorAll('.dd-bars i')];
    const DEF = 'cubic-bezier(.25,.1,.25,1)', DEC = 'cubic-bezier(0,0,0,1)';
    anim(o, [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(-150px)', opacity: 0 }], { duration: 700, easing: DEF, fill: 'forwards' });
    bars.forEach((b) => anim(b, [{ height: '100%' }, { height: '0%' }], { duration: 700, easing: DEF, fill: 'forwards' }));
    const T = 900;
    anim(n, [{ transform: 'translateX(-150px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 700, delay: T, easing: DEF, fill: 'forwards' });
    bars.forEach((b, i) => {
      const h = ['100%', '70%', '88%', '56%'][i];
      anim(b, [{ height: '0%' }, { height: h }], { duration: 500, delay: T + i * 100, easing: DEC, fill: 'forwards' });
    });
  }

  /* MaiBao · 镜头入场（scale 0→1.05 200–500 → 1 500–700，圆环同拍并 2s 脉动，文案 400–1000 上浮） */
  function playLensIn(host) {
    const lens = host.querySelector('.dd-lens');
    const ring = host.querySelector('.dd-lens .ring3');
    const tx = host.querySelector('.dd-lens-tx');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', DEC = 'cubic-bezier(0,0,0,1)';
    anim(lens, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 200, easing: DEF });
    anim(lens, [{ transform: 'scale(0)' }, { transform: 'scale(1.05)' }], { duration: 300, delay: 200, easing: DEF });
    anim(lens, [{ transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 200, delay: 500, easing: DEF });
    anim(ring, [{ transform: 'scale(.7)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
      { duration: 500, delay: 200, easing: DEF });
    anim(ring, [{ opacity: .45 }, { opacity: 1 }, { opacity: .45 }],
      { duration: 2000, delay: 700, iterations: Infinity, easing: 'linear' });
    anim(tx, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 400, easing: DEC });
    anim(tx, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 400, easing: DEF });
  }

  /* ShouXie · 教程弹窗收回（出现 scale .8→1 spring(300,18)，关闭 200ms 飞回入口并弹一下 1→.9→1） */
  function playDialogCollapse(host) {
    const mask = host.querySelector('.dd-mask3'), tut = host.querySelector('.dd-tut'), entry = host.querySelector('.dd-entry');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', POP = 'cubic-bezier(.3,1.5,.5,1)';
    anim(mask, [{ opacity: 0 }, { opacity: .55 }], { duration: 300, easing: DEF });
    anim(tut, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 100, easing: DEF });
    anim(tut, [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 340, delay: 100, easing: POP });
    const T = 1500;
    anim(mask, [{ opacity: .55 }, { opacity: 0 }], { duration: 200, delay: T, easing: DEF, fill: 'forwards' });
    anim(tut, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'translate(150px, 210px) scale(.2)' }],
      { duration: 200, delay: T, easing: DEF, fill: 'forwards' });
    anim(entry, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 100, delay: T + 200, easing: DEF });
    anim(entry, [{ transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 100, delay: T + 300, easing: DEF });
  }

  /* Leona · 登录页文字轮播：blur 20→0 + scale 1.1→1 + 淡入，退场反过来放大变糊 */
  function playTextCarousel(host) {
    const a = host.querySelector('.dd-car .l1'), b = host.querySelector('.dd-car .l2');
    const IN = 'cubic-bezier(.05,.7,.1,1)', OUT = 'cubic-bezier(.3,0,.8,.15)';
    const DEF = 'cubic-bezier(.25,.1,.25,1)', OUTF = 'cubic-bezier(.33,0,.25,1)';
    const enter = (el, d) => {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1000, delay: d, easing: DEF });
      anim(el, [{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 1000, delay: d, easing: IN });
      anim(el, [{ filter: 'blur(20px)' }, { filter: 'blur(0px)' }], { duration: 1000, delay: d, easing: IN });
    };
    const exit = (el, d) => {
      anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: d, easing: OUTF, fill: 'forwards' });
      anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }], { duration: 1000, delay: d, easing: OUT, fill: 'forwards' });
      anim(el, [{ filter: 'blur(0px)' }, { filter: 'blur(20px)' }], { duration: 1000, delay: d, easing: OUT, fill: 'forwards' });
    };
    enter(a, 0); exit(a, 1300);
    enter(b, 1300);
  }

  /* Leona · tab 下划线交接：旧条 width→0 / 新条 0→1，内容 X 横移 350ms，图标色 200ms */
  function playTabUnderline(host) {
    const tabs = [...host.querySelectorAll('.dd-tabs2 span')].slice(0, 3);
    const ul = host.querySelector('.dd-tabs2 .ul');
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    const to = (i) => {
      if (!host.isConnected) return;
      const el = tabs[i];
      const left = el.offsetLeft;
      const w = el.offsetWidth;
      anim(ul, [{ width: ul.offsetWidth + 'px', left: ul.offsetLeft + 'px' }, { width: w + 'px', left: left + 'px' }],
        { duration: 350, easing: DEF, fill: 'forwards' });
      tabs.forEach((t, k) => anim(t, [{ color: k === i ? '#0e0e10' : '#9a9a93' }, { color: k === i ? '#0e0e10' : '#9a9a93' }], { duration: 200, easing: DEF }));
      tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.style.color = k === i ? '#0e0e10' : '#9a9a93'; t.style.transition = 'color .2s'; });
    };
    setTimeout(() => to(1), 700);
    setTimeout(() => to(2), 1600);
    setTimeout(() => to(0), 2500);
  }

  /* Leona · 九宫格解冻：每格 blur 30→0，错 100ms，400ms */
  function playGridUnlock(host) {
    const tiles = [...host.querySelectorAll('.dd-grid9 i')];
    tiles.forEach((t, i) => {
      anim(t, [{ filter: 'blur(30px)', opacity: .35 }, { filter: 'blur(0px)', opacity: 1 }],
        { duration: 400, delay: 300 + i * 100, easing: 'cubic-bezier(.25,.03,.25,1)', fill: 'both' });
    });
  }

  /* Love8 · 心电图（原 Lottie 1300ms）→ SVG path 描边揭示 + 光点跟随 */
  function playEcg(host) {
    const path = host.querySelector('.dd-ecg path');
    const dot = host.querySelector('.dd-ecg .dot');
    const len = path.getTotalLength ? path.getTotalLength() : 460;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    anim(path, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1300, easing: 'linear' });
    // Both layers advance by arc length, including the narrow peaks.
    const coords=Array.from({length:161},(_,i)=>{
      const p=path.getPointAtLength(len*i/160);
      return {left:p.x/3+'%',top:p.y/1.3+'%'};
    });
    anim(dot,coords,{duration:1300,easing:'linear'});
  }

  /* Love8 · 语音波形（原 Lottie 1333ms）→ 20 根柱子错开缩放 */
  function playWaveform(host) {
    const bars = [...host.querySelectorAll('.dd-wave i')];
    bars.forEach((b, i) => {
      anim(b, [
        { transform: 'scaleY(.25)' }, { transform: 'scaleY(' + (0.5 + ((i * 37) % 50) / 100).toFixed(2) + ')' },
        { transform: 'scaleY(.35)' }, { transform: 'scaleY(1)' }, { transform: 'scaleY(.25)' }
      ], { duration: 1333, delay: i * 45, iterations: Infinity, easing: 'ease-in-out' });
    });
  }

  /* Love8 · 信纸升起（Y 874→112，300ms spring(200,24)，背景同时淡出 200ms） */
  function playLetterSheet(host) {
    const cover = host.querySelector('.dd-lcover');
    const sheet = host.querySelector('.dd-lsheet');
    anim(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 100, easing: 'cubic-bezier(.25,.1,.25,1)', fill: 'forwards' });
    anim(sheet, [{ transform: 'translateY(320px)' }, { transform: 'translateY(0px)' }],
      { duration: 300, easing: 'cubic-bezier(.3,1.42,.5,1)' });
  }

  /* Love8 · 开门转场（2000ms）：两扇门向两侧让开，房间亮起 */
  function playDoorTransition(host) {
    const l = host.querySelector('.dd-door.l'), r = host.querySelector('.dd-door.r'), room = host.querySelector('.dd-room');
    anim(l, [{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], { duration: 2000, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim(r, [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], { duration: 2000, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim(room, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 900, delay: 700, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }

  /* Love8 · 睡姿（原序列帧 4000ms）→ 呼吸缩放 + Zzz 漂移 */
  function playSleepLoop(host) {
    const pet = host.querySelector('.dd-pet');
    const zs = [...host.querySelectorAll('.dd-zzz i')];
    anim(pet, [{ transform: 'scale(1,.97)' }, { transform: 'scale(1.02,1)' }, { transform: 'scale(1,.97)' }],
      { duration: 4000, iterations: Infinity, easing: 'ease-in-out' });
    zs.forEach((z, i) => {
      anim(z, [
        { opacity: 0, transform: 'translate(0,0) scale(.6)' },
        { opacity: 1, offset: .25, transform: 'translate(6px,-16px) scale(1)' },
        { opacity: 0, transform: 'translate(14px,-40px) scale(1.1)' }
      ], { duration: 4000, delay: i * 1300, iterations: Infinity, easing: 'ease-out' });
    });
  }

  /* FamJoy · 气泡弹窗：scale 0→1.05 (233) → .97 (200) → 1 (233)，停到 2000 再放大淡出 */
  function playBubblePop(host) {
    const b = host.querySelector('.dd-bub2');
    const E = 'cubic-bezier(.33,0,.67,1)';
    anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 233, easing: E });
    anim(b, [{ transform: 'scale(0)' }, { transform: 'scale(1.05)' }], { duration: 233, easing: E });
    anim(b, [{ opacity: 1 }, { opacity: .9259 }], { duration: 200, delay: 233, easing: E });
    anim(b, [{ transform: 'scale(1.05)' }, { transform: 'scale(.97)' }], { duration: 200, delay: 233, easing: E });
    anim(b, [{ opacity: .9259 }, { opacity: 1 }], { duration: 233, delay: 433, easing: E });
    anim(b, [{ transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 233, delay: 433, easing: E });
    anim(b, [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }], { duration: 133, delay: 2000, easing: E, fill: 'forwards' });
    anim(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 2133, easing: E, fill: 'forwards' });
    anim(b, [{ transform: 'scale(1.05)' }, { transform: 'scale(0)' }], { duration: 200, delay: 2133, easing: E, fill: 'forwards' });
  }

  /* FamJoy · 加入家庭组成功：对号 33ms、波浪圈 167ms、头像 1000/1100/1200 逐个淡入、男孩 4 段弹跳、光圈 433ms */
  function playFamilyJoin(host) {
    const ok = host.querySelector('.dd-okmark');
    const avs = [...host.querySelectorAll('.dd-av2')];
    const ring = host.querySelector('.dd-ring4');
    const line = host.querySelector('.dd-famline');
    const E = 'cubic-bezier(.33,0,.67,1)', POP = 'cubic-bezier(.33,1.87,.67,1)';
    anim(ok, [{ opacity: 0 }, { opacity: 1 }], { duration: 33, delay: 200, easing: 'linear' });
    anim(ring, [{ opacity: 1, transform: 'scale(.96)' }, { opacity: 1, transform: 'scale(3.1)' }], { duration: 167, easing: E });
    anim(ring, [{ transform: 'scale(3.1)' }, { transform: 'scale(3)' }], { duration: 167, delay: 167, easing: E, fill: 'forwards' });
    avs.forEach((a, i) => {
      anim(a, [{ opacity: 0 }, { opacity: 1 }], { duration: i === 3 ? 200 : 233, delay: 1000 + i * 100, easing: E });
    });
    anim(line, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 600, easing: 'cubic-bezier(.17,.17,.67,1)' });
    // 男孩头像（最后一个）四段弹跳
    const boy = avs[3];
    anim(boy, [{ transform: 'scale(.8)' }, { transform: 'scale(1.263)' }], { duration: 200, delay: 1500, easing: E });
    anim(boy, [{ transform: 'scale(1.263)' }, { transform: 'scale(1.3)' }], { duration: 200, delay: 1700, easing: POP });
    anim(boy, [{ transform: 'scale(1.3)' }, { transform: 'scale(.9)' }], { duration: 200, delay: 1900, easing: E });
    anim(boy, [{ transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 233, delay: 2100, easing: E });
    anim(ring, [{ opacity: 0 }, { opacity: .6 }], { duration: 33, delay: 1867, easing: E });
    anim(ring, [{ transform: 'scale(.6)' }, { transform: 'scale(1.6)' }], { duration: 433, delay: 1900, easing: E });
    anim(ring, [{ opacity: .6 }, { opacity: 0 }], { duration: 233, delay: 2100, easing: 'cubic-bezier(.17,.17,.67,1)' });
  }

  /* Voiceday · 每日回顾卡片展开：X 370→402 / Y 260→874 Spring[219][26] 400ms，圆度 24→0，背景 scale 1→.9 */
  function playReviewExpand(host) {
    const card = host.querySelector('.dd-rev');
    const page = host.querySelector('.dd-revpage');
    const scrim = host.querySelector('.dd-scrim3');
    const SP = 'cubic-bezier(.34,1.35,.5,1)';
    anim(page, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 400, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(scrim, [{ opacity: 0 }, { opacity: .5 }], { duration: 400, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(card, [{ width: '200px', height: '150px', borderRadius: '22px' }, { width: '330px', height: '560px', borderRadius: '0px' }],
      { duration: 400, easing: SP });
  }

  /* NoteeUp · 输入框发送按钮变身：占位淡出 100ms，相机右移 300ms，发送 scale 0→1 + 箭头 X -86→0 */
  function playSendMorph(host) {
    const ph = host.querySelector('.dd-inbar .ph'), cam = host.querySelector('.dd-inbar .cam'), send = host.querySelector('.dd-inbar .send');
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    const arrow = send.querySelector('i');
    anim(host.querySelector('.new-msg'),[{opacity:0},{opacity:1}],{duration:150,delay:180});
    anim(cam,[{opacity:1},{opacity:0}],{duration:170,delay:200});
    anim(ph, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: DEF });
    anim(cam, [{ transform: 'translateX(0)' }, { transform: 'translateX(40px)' }], { duration: 300, delay: 100, easing: DEF });
    anim(send, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 300, delay: 200, easing: DEF });
    anim(arrow, [{ transform: 'translateX(-30px) rotate(45deg)' }, { transform: 'translateX(0) rotate(45deg)' }], { duration: 300, delay: 200, easing: DEF });
  }

  /* NoteeUp · 按钮扫光：X -252→1284 · 1200ms · (.4,.8)(.74,1) */
  function playBtnShine(host) {
    const sh = host.querySelector('.dd-shinebtn .sh');
    anim(sh, [{ transform: 'translateX(-280px) rotate(10deg)' }, { transform: 'translateX(300px) rotate(10deg)' }],
      { duration: 1200, iterations: Infinity, easing: 'cubic-bezier(.4,.8,.74,1)' });
  }

  /* NoteeUp · 文字渐变扫光（原 Lottie 1000ms）→ background-clip:text 渐变扫过 */
  function playTextShimmer(host) {
    const el = host.querySelector('.dd-shimmer');
    anim(el, [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }],
      { duration: 1000, iterations: Infinity, easing: 'linear' });
  }

  /* FamJoy · 上拉弹窗：scaleY .8→1.04 (167) 再 1，Y 三段回弹，遮罩 .2 */
  function playPullUpSheet(host) {
    const scrim = host.querySelector('.dd-scrim4'), sheet = host.querySelector('.dd-sheet3');
    const E = 'cubic-bezier(.33,0,.67,1)', IO = 'cubic-bezier(.17,0,.83,1)';
    anim(scrim, [{ opacity: 0 }, { opacity: .2 }], { duration: 167, easing: E });
    anim(sheet, [{ opacity: 0 }, { opacity: 1 }], { duration: 167, easing: E });
    anim(sheet, [{ transform: 'translateY(120px) scaleY(.8)' }, { transform: 'translateY(0) scaleY(1.04)' }], { duration: 167, easing: IO });
    anim(sheet, [{ transform: 'translateY(0) scaleY(1.04)' }, { transform: 'translateY(20px) scaleY(1)' }], { duration: 167, delay: 167, easing: IO });
    anim(sheet, [{ transform: 'translateY(20px) scaleY(1)' }, { transform: 'translateY(8px) scaleY(1)' }], { duration: 200, delay: 333, easing: IO });
    anim(sheet, [{ transform: 'translateY(8px) scaleY(1)' }, { transform: 'translateY(-12px) scaleY(1.01)' }], { duration: 167, delay: 2000, easing: IO, fill: 'forwards' });
    anim(sheet, [{ transform: 'translateY(-12px) scaleY(1.01)' }, { transform: 'translateY(120px) scaleY(.8)' }], { duration: 167, delay: 2167, easing: E, fill: 'forwards' });
    anim(sheet, [{ opacity: 1 }, { opacity: 0 }], { duration: 167, delay: 2167, easing: E, fill: 'forwards' });
    anim(scrim, [{ opacity: .2 }, { opacity: 0 }], { duration: 167, delay: 2167, easing: E, fill: 'forwards' });
  }

  /* FamJoy · 纪念日：4 张卡片从中心错 67ms 弹出 + 页面 blur 90（手机按 390/1080 折 32px） */
  function playAnniversary(host) {
    const page = host.querySelector('.dd-annivpage');
    const plus = host.querySelector('.dd-annivplus');
    const cards = [...host.querySelectorAll('.dd-annivc')];
    const E = 'cubic-bezier(.33,0,.67,1)', F = 'cubic-bezier(.17,0,.83,1)';
    anim(page, [{ filter: 'blur(0px)' }, { filter: 'blur(32px)' }], { duration: 167, easing: E });
    anim(page, [{ filter: 'blur(32px)' }, { filter: 'blur(0px)' }], { duration: 167, delay: 2400, easing: E, fill: 'forwards' });
    anim(plus, [{ opacity: 0 }, { opacity: 1 }], { duration: 167, easing: E });
    anim(plus, [{ transform: 'rotate(-45deg)' }, { transform: 'rotate(15deg)' }], { duration: 167, delay: 0, easing: E });
    anim(plus, [{ transform: 'rotate(15deg)' }, { transform: 'rotate(0deg)' }], { duration: 167, delay: 167, easing: E });
    const targets = [[-70, -150], [70, -70], [-70, 70], [70, 150]];
    cards.forEach((c, i) => {
      const d = i * 67;
      const tx = targets[i][0], ty = targets[i][1];
      anim(c, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(.25)' }, { opacity: 1, transform: 'translate(calc(-50% + ' + tx + 'px), calc(-50% + ' + ty + 'px)) scale(1)' }], { duration: 267, delay: d, easing: F });
      anim(c, [{ opacity: 1, transform: 'translate(calc(-50% + ' + tx + 'px), calc(-50% + ' + ty + 'px)) scale(1)' }, { opacity: 1, transform: 'translate(calc(-50% + ' + tx + 'px), calc(-50% + ' + (ty + 8) + 'px)) scale(.94)' }], { duration: 267, delay: d + 267, easing: F });
      anim(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 267, delay: 2200 + i * 33, easing: F, fill: 'forwards' });
    });
    anim(plus, [{ opacity: 1 }, { opacity: 0 }], { duration: 167, delay: 2000, easing: E, fill: 'forwards' });
  }

  /* FamJoy · 首页收起：橙色卡 scaleY 1→.2 + Y -264 (333ms)，下方计划卡上移 592，提示 167ms 淡入 */
  function playHomeCollapse(host) {
    const hint = host.querySelector('.dd-hc-hint');
    const a = host.querySelector('.dd-hc-a'), b = host.querySelector('.dd-hc-b');
    const E = 'cubic-bezier(.33,0,.67,1)', F = 'cubic-bezier(.17,.17,.67,1)';
    anim(hint, [{ opacity: 0 }, { opacity: 1 }], { duration: 167, easing: F });
    anim(a, [{ transform: 'scaleY(1) translateY(0)' }, { transform: 'scaleY(.2) translateY(-264px)' }], { duration: 333, easing: E });
    anim(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 100, delay: 233, easing: 'cubic-bezier(.33,0,.83,.83)', fill: 'forwards' });
    anim(b, [{ transform: 'translateY(0)' }, { transform: 'translateY(-236px)' }], { duration: 333, easing: E });
  }

  /* Voiceday · 手表录音：外圈圆环描边 500ms；竖线 240→96.67 (2067ms 线性) → 240 (2233ms) → 49.25 (450ms)，实心圆 @5200 */
  function playWatchRecord(host) {
    const circle = host.querySelector('.dd-watch circle');
    const bar = host.querySelector('.dd-watch .bar');
    const solid = host.querySelector('.dd-watch .solid');
    const len = 440;
    circle.style.strokeDasharray = len;
    circle.style.strokeDashoffset = len;
    anim(circle, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 500, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(circle, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 200, easing: 'cubic-bezier(.25,.1,.25,1)', fill: 'forwards' });
    anim(bar, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.4)' }], { duration: 2067, delay: 700, easing: 'linear' });
    anim(bar, [{ transform: 'scaleY(.4)' }, { transform: 'scaleY(1)' }], { duration: 2233, delay: 2767, easing: 'linear' });
    anim(bar, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.2)' }], { duration: 450, delay: 5200, easing: 'cubic-bezier(.25,0,.25,1)' });
    anim(solid, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, delay: 5200, easing: 'cubic-bezier(.25,.1,.25,1)' });
  }

  /* Voiceday · 首次进入引导：logo scale 1→.42 + 上移 240 (700ms @1700)，标题/正文/按钮 400ms 淡入 + Y -40 错 100 */
  function playFirstGuide2(host) {
    const logo = host.querySelector('.dd-fg2 .logo2');
    const ttl = host.querySelector('.dd-fg2 .ttl'), sub = host.querySelector('.dd-fg2 .sub2'), cta = host.querySelector('.dd-fg2 .cta2');
    anim(logo, [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-240px) scale(.42)' }], { duration: 700, delay: 1700, easing: 'cubic-bezier(.48,.04,.52,.96)' });
    const rise = (el, d) => {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: d, easing: 'linear' });
      anim(el, [{ transform: 'translateY(40px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: d, easing: 'cubic-bezier(.25,.1,.25,1)' });
    };
    rise(ttl, 3200); rise(sub, 3300); rise(cta, 3400);
  }

  /* Voiceday · 反馈滑动：X 586→201 / 201→-152（错 750ms 400ms），背景 scaleY .895→1 250ms */
  function playFeedbackSlide(host) {
    const cards = [...host.querySelectorAll('.dd-fb .card3')];
    const bg = host.querySelector('.dd-fb');
    anim(bg, [{ transform: 'scaleY(.8948)' }, { transform: 'scaleY(1)' }], { duration: 250, delay: 750, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(cards[1], [{ transform: 'translateX(0)' }, { transform: 'translateX(-200px)' }], { duration: 400, delay: 750, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(cards[0], [{ transform: 'translateX(200px)' }, { transform: 'translateX(0)' }], { duration: 400, delay: 750, easing: 'cubic-bezier(.25,.1,.25,1)' });
  }

  /* NoteeUp · 首次进入录音加载：logo/进度条 200ms 淡入 @800，进度条 X -30→562 2000ms (.3,0)(1,1)，@3100 淡出 200 */
  function playProgressLoad(host) {
    const logo = host.querySelector('.dd-lp-logo'), track = host.querySelector('.dd-lp-track'), bar = host.querySelector('.dd-lp-bar');
    anim(logo, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 120, easing: 'linear' });
    anim(track, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 120, easing: 'linear' });
    anim(bar, [{ transform: 'translateX(-30px)' }, { transform: 'translateX(280px)' }], { duration: 2000, delay: 1000, easing: 'cubic-bezier(.3,0,1,1)' });
    [logo, track].forEach((el) => anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 3100, easing: 'cubic-bezier(.25,.1,.25,1)', fill: 'forwards' }));
  }

  /* Nomeet · 会员弹窗：Scale 0→1.03 (500ms) → 1 (300ms) easeInOut，Opacity 300ms */
  function playMemberPop(host) {
    const m = host.querySelector('.dd-mempop');
    anim(m, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-in-out' });
    anim(m, [{ transform: 'scale(0)' }, { transform: 'scale(1.03)' }], { duration: 500, easing: 'ease-in-out' });
    anim(m, [{ transform: 'scale(1.03)' }, { transform: 'scale(1)' }], { duration: 300, delay: 500, easing: 'ease-in-out' });
  }

  /* 元气伸展 · 按钮点击：按钮 1→.95 (100ms) → 1 (100ms)，遮罩圆 0→1 400ms 线性 + 透明度 5%→0 */
  function playRippleBtn(host) {
    const b = host.querySelector('.dd-rip'), c = host.querySelector('.dd-rip .c');
    const E = 'cubic-bezier(.42,0,.58,1)';
    anim(b, [{ transform: 'scale(1)' }, { transform: 'scale(.95)' }], { duration: 100, easing: E });
    anim(b, [{ transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 100, delay: 100, easing: E });
    anim(c, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'linear' });
    anim(c, [{ opacity: .05 }, { opacity: 0 }], { duration: 200, delay: 200, easing: 'linear' });
  }

  /* 元气伸展 · 挽留弹窗：0.8→1.03 (300ms) → 1 (200ms)，光晕 1→15 (1200ms)，按钮 1↔.9 呼吸 */
  function playRetentionPop(host) {
    const pop = host.querySelector('.dd-rpop');
    const halo = pop.querySelector('.halo'), ring = pop.querySelector('.ring');
    const card = pop.querySelector('.cardp'), btn = pop.querySelector('.bp');
    const OUT = 'cubic-bezier(0,0,.58,1)', IN = 'cubic-bezier(.42,0,1,1)';
    anim(card, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'linear' });
    anim(card, [{ transform: 'translate(-50%,-50%) scale(.8)' }, { transform: 'translate(-50%,-50%) scale(1.03)' }], { duration: 300, easing: OUT });
    anim(card, [{ transform: 'translate(-50%,-50%) scale(1.03)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 200, delay: 300, easing: IN });
    anim(halo, [{ opacity: 0 }, { opacity: .35 }], { duration: 200, easing: 'linear' });
    anim(halo, [{ transform: 'scale(1)' }, { transform: 'scale(15)' }], { duration: 1200, easing: OUT, fill: 'forwards' });
    anim(ring, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'linear' });
    anim(ring, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 4300, iterations: Infinity, easing: 'linear' });
    anim(btn, [
      { transform: 'scale(1)', offset: 0 }, { transform: 'scale(.9)', offset: .18 }, { transform: 'scale(1)', offset: .36 },
      { transform: 'scale(.9)', offset: .55 }, { transform: 'scale(1)', offset: .73 }, { transform: 'scale(1)', offset: 1 }
    ], { duration: 1100, delay: 800, iterations: Infinity, easing: 'linear' });
  }

  /* 元气伸展 · 章节开场：文字1 Center Y 20pt↓ (100–700ms)，文字2 20pt↑ (200–800ms)，各 600ms */
  function playChapterIntro(host) {
    const l1 = host.querySelector('.dd-chap .l1'), l2 = host.querySelector('.dd-chap .l2');
    anim(l1, [{ transform: 'translateY(-20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 100, easing: 'cubic-bezier(.25,.1,.25,1)' });
    anim(l2, [{ transform: 'translateY(20px)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 200, easing: 'cubic-bezier(.25,.1,.25,1)' });
  }

  /* 元气伸展 · 欢迎弹窗：遮罩 0→.7 300ms 线性，人物上弹 100–500ms [0,0][0,1]，标题 scale .8→1 + 淡入 200–600ms */
  function playWelcomePop(host) {
    const scrim = host.querySelector('.dd-wel .scrim5'), fig = host.querySelector('.dd-wel .fig'), tit = host.querySelector('.dd-wel .wtit');
    anim(scrim, [{ opacity: 0 }, { opacity: .7 }], { duration: 300, easing: 'linear' });
    anim(fig, [{ transform: 'translateY(140px)' }, { transform: 'translateY(0)' }], { duration: 400, delay: 100, easing: 'cubic-bezier(0,0,0,1)' });
    anim(tit, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 200, easing: 'linear' });
    anim(tit, [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 400, delay: 200, easing: 'cubic-bezier(.25,.1,.25,1)' });
  }

  /* HyCleaner · logo 摆入：Scale 0→1 400ms，Angle -120→5 (400) → -3 (200) → 0 (200)；文字 scale .4→1 300–700 */
  function playSwingLogo(host) {
    const logo = host.querySelector('.dd-swing'), txt = host.querySelector('.dd-swingd'), btn = host.querySelector('.dd-swingb');
    const IO = 'cubic-bezier(.42,0,.58,1)', DEF = 'cubic-bezier(.25,.1,.25,1)';
    anim(logo, [{ transform: 'scale(0) rotate(-120deg)' }, { transform: 'scale(1) rotate(5deg)' }], { duration: 400, easing: DEF });
    anim(logo, [{ transform: 'scale(1) rotate(5deg)' }, { transform: 'scale(1) rotate(-3deg)' }], { duration: 200, delay: 400, easing: IO });
    anim(logo, [{ transform: 'scale(1) rotate(-3deg)' }, { transform: 'scale(1) rotate(0deg)' }], { duration: 200, delay: 600, easing: IO });
    anim(txt, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 300, easing: 'linear' });
    anim(txt, [{ transform: 'scale(.4)' }, { transform: 'scale(1)' }], { duration: 400, delay: 300, easing: DEF });
    anim(btn, [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.1)' }], { duration: 400, delay: 300, easing: IO });
    anim(btn, [{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300, delay: 700, easing: IO });
  }

  /* HyCleaner · 数字滚动：30.45→0，700ms，default 曲线 */
  function playNumRoll(host) {
    const num = host.querySelector('.dd-nr');
    const cap = host.querySelector('.dd-nrcap');
    anim(cap, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'linear' });
    const t0 = performance.now();
    const dur = 700;
    const E = (t) => { // cubic-bezier(.25,.1,.25,1) ≈ ease
      const p = Math.min(1, t / dur);
      return 1 - Math.pow(1 - p, 2);
    };
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const v = 30.45 * (1 - E(now - t0));
      num.textContent = v.toFixed(2);
      if (p < 1) requestAnimationFrame(tick); else num.textContent = '0';
    };
    requestAnimationFrame(tick);
  }

  /* Vokit · 3D 翻转弹窗：Angle Y 180° 400ms easeInOut，Scale 0→1.1 (400) → .95 (300) → 1 (250) */
  function playFlipPop(host) {
    const c = host.querySelector('.dd-flipc');
    const IO = 'cubic-bezier(.42,0,.58,1)';
    anim(c, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'linear' });
    anim(c, [{ transform: 'rotateY(180deg) scale(0)' }, { transform: 'rotateY(0deg) scale(1.1)' }], { duration: 400, easing: IO });
    anim(c, [{ transform: 'rotateY(0deg) scale(1.1)' }, { transform: 'rotateY(0deg) scale(.95)' }], { duration: 300, delay: 400, easing: 'linear' });
    anim(c, [{ transform: 'rotateY(0deg) scale(.95)' }, { transform: 'rotateY(0deg) scale(1)' }], { duration: 250, delay: 700, easing: 'linear' });
  }

  /* Vokit · 支付失败挽留：窗帘 ±130pt 200ms，文案/按钮 scale .4→1 200ms，礼盒 0→1 600ms，光效 1→1.8，按钮呼吸 1→.85→1 1000ms */
  function playFailSave(host) {
    const l = host.querySelector('.dd-fs .cur.l'), r = host.querySelector('.dd-fs .cur.r');
    const gift = host.querySelector('.dd-fs .gift'), glow = host.querySelector('.dd-fs .glow');
    const txt = host.querySelector('.dd-fs .ftxt'), btn = host.querySelector('.dd-fs .fbtn');
    const DEF = 'cubic-bezier(.25,.1,.25,1)', IO = 'cubic-bezier(.42,0,.58,1)';
    anim(l, [{ transform: 'translateX(0)' }, { transform: 'translateX(-190px)' }], { duration: 200, easing: DEF, fill: 'forwards' });
    anim(r, [{ transform: 'translateX(0)' }, { transform: 'translateX(190px)' }], { duration: 200, easing: DEF, fill: 'forwards' });
    anim(gift, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 600, easing: DEF });
    anim(glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'linear' });
    anim(glow, [{ transform: 'scale(1)' }, { transform: 'scale(1.8)' }], { duration: 600, easing: DEF });
    [txt, btn].forEach((el) => {
      anim(el, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 200, easing: DEF });
    });
    anim(btn, [{ transform: 'scale(1)' }, { transform: 'scale(.85)' }, { transform: 'scale(1)' }],
      { duration: 1000, delay: 1600, iterations: Infinity, easing: IO });
  }

  /* Nomeet · 新手引导：页面 X 375pt← 500ms，卡片 X 128pt→/138pt← ±10° 700ms，星星 10pt↑，手机 46pt↑，国家 900ms */
  function playGuideCards(host) {
    const gc = host.querySelector('.dd-gc');
    const page = host.querySelector('.dd-gc .gpage'), c1 = host.querySelector('.dd-gc .gc1'), c2 = host.querySelector('.dd-gc .gc2');
    const star = host.querySelector('.dd-gc .gstar'), phone = host.querySelector('.dd-gc .gphone');
    const DEF = 'cubic-bezier(.25,.1,.25,1)';
    anim(page, [{ transform: 'translateX(375px)' }, { transform: 'translateX(0)' }], { duration: 500, easing: DEF });
    anim(c1, [{ opacity: 0, transform: 'translateX(128px) rotate(-10deg)' }, { opacity: 1, transform: 'translateX(0) rotate(0deg)' }], { duration: 700, delay: 300, easing: DEF });
    anim(c2, [{ opacity: 0, transform: 'translateX(-138px) rotate(10deg)' }, { opacity: 1, transform: 'translateX(0) rotate(0deg)' }], { duration: 700, delay: 500, easing: DEF });
    anim(star, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 700, delay: 500, easing: DEF });
    anim(phone, [{ opacity: 0, transform: 'translateY(46px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 700, delay: 300, easing: DEF });
  }

  /* 微美颜 · 两段提示文字：Center Y 13pt↑ 750ms，第二段延后 150ms */
  function playTextRise2(host) {
    const spans = [...host.querySelectorAll('.dd-tr2 span')];
    spans.forEach((s, i) => {
      const d = i * 150;
      anim(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 750, delay: d, easing: 'cubic-bezier(.25,.1,.25,1)' });
      anim(s, [{ transform: 'translateY(13px)' }, { transform: 'translateY(0)' }], { duration: 750, delay: d, easing: 'cubic-bezier(.25,.1,.25,1)' });
    });
  }

  /* 按钮呼吸循环：1→.9→1（400ms 每段）+ 300ms 停顿；Vokit 版 1→.85→1 用 1000ms */
  function playBreatheBtn(host) {
    const b = host.querySelector('.dd-br');
    anim(b, [
      { transform: 'scale(1)', offset: 0 }, { transform: 'scale(.9)', offset: .364 },
      { transform: 'scale(1)', offset: .727 }, { transform: 'scale(1)', offset: 1 }
    ], { duration: 1100, iterations: Infinity, easing: 'linear' });
  }

  const PLAY = {
    title: playTitle, answer: playAnswer, panel: playPanel, secondlevel: playSecondLevel, shutterflash: playShutterFlash, inputoverflow: playInputOverflow, badges: playBadges,
    scrollup: playScrollUp, bubbles: playBubbles, sharepop: playSharePop,
    congrats: playCongrats, studyscale: playStudyScale, fingerguide: playFingerGuide,
    pressflash: playPressFlash, floatloop: playFloatLoop, dialogstagger: playDialogStagger,
    rewardpop: playRewardPop, popdown: playPopDown,
    breathe: playBreathe, deck: playDeck, labelpulse: playLabelPulse,
    collapse: playCollapse, toastrise: playToastRise, nod: playNod, bricks: playBricks,
    letter: playLetter, gift: playGift, spin: playSpin, morph: playMorph,
    disc: playDisc, swing: playSwing, splash: playSplash, loadstate: playLoadState, spark: playSpark,
    egg: playEgg, entry: playEntry, museum: playMuseum, blindbox: playBlindBox,
    tripprog: playTripProgress, answerbook: playAnswerBook,
    tabswitch: playTabSwitch, sidebar: playSidebar, scrollbar: playScrollbar,
    buttontint: playButtonTint, skeleton: playSkeleton,
    cardspin: playCardSpin, taskexpand: playTaskExpand, clouds: playClouds, invite: playInvite,
    spcoupon: playSpCoupon, sprain: playSpRain, spcrown: playSpCrown, mapmove: playPmMap,
    trialpop: playTrialPop, recbtn: playRecBtn, circleintro: playCircleIntro, rolecarousel: playRoleCarousel,
    coursecarousel: playCourseCarousel, ipswap: playIpSwap, firstguide: playFirstGuide, osguide: playOsGuide,
    gestureguide: playGestureGuide, priceshine: playPriceShine, recordswap: playRecordSwap,
    lensin: playLensIn, dialogcollapse: playDialogCollapse,
    textcarousel: playTextCarousel, tabunderline: playTabUnderline, gridunlock: playGridUnlock,
    ecg: playEcg, waveform: playWaveform, lettersheet: playLetterSheet,
    doortrans: playDoorTransition, sleeploop: playSleepLoop,
    bubblepop: playBubblePop, familyjoin: playFamilyJoin, reviewexpand: playReviewExpand,
    sendmorph: playSendMorph, btnshine: playBtnShine, textshimmer: playTextShimmer,
    pullupsheet: playPullUpSheet, anniversary: playAnniversary, homecollapse: playHomeCollapse,
    watchrecord: playWatchRecord, firstguide2: playFirstGuide2, feedbackslide: playFeedbackSlide,
    progressload: playProgressLoad, memberpop: playMemberPop,
    ripplebtn: playRippleBtn, retentionpop: playRetentionPop, chapterintro: playChapterIntro,
    welcomepop: playWelcomePop, swinglogo: playSwingLogo, numroll: playNumRoll,
    flippop: playFlipPop, failsave: playFailSave, guidecards: playGuideCards,
    textrise2: playTextRise2, breathebtn: playBreatheBtn
  };

  function render(kind, host, anchor) {
    inject();
    if (!host || !PLAY[kind]) return null;
    host.innerHTML='<div class="dd-stage"></div>';
    const stage=host.firstElementChild;
    const tpl = TEMPLATES[kind] || '';
    stage.innerHTML = tpl.replace(/^<div class="dd-stage">/, "").replace(/<\/div>$/, "");
    const play = () => {
      host.querySelectorAll('*').forEach((el) => el.getAnimations && el.getAnimations().forEach((an) => an.cancel()));
      PLAY[kind](stage);
    };
    const raf=requestAnimationFrame(play);
    return { play, host, destroy:()=>cancelAnimationFrame(raf) };
  }

  window.DDEMO = { full:kind=>TEMPLATES[kind].includes('class="dd-spw'), render, kinds: Object.keys(PLAY) };
})();
