// Reference-based previews. Each timeline starts with the trigger visible.
window.Scenes = (() => {
  const make = (w,h,html,play) => ({w,h,html,play});
  const phone = (html,play) => make(300,608,html,play);
  const part = (html,play) => make(360,320,html,play);
  const list = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const paths = {
    time:'M12 3a9 9 0 1 1-8.6 6.3M3 3v6h6M12 7v5l3 2',
    tick:'m5 12 5 5 9-10', send:'M12 20V4m-7 7 7-7 7 7',
    star:'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',
    home:'M3 10 12 3l9 7v10h-6v-7H9v7H3z', heart:'M12 21S2 15 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5Q22 14 12 21Z',
    profile:'M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0Z',
    chart:'M5 20V10m7 10V4m7 16v-6',photo:'M3 4h18v16H3zM4 17l6-6 5 5 2-2 4 4M15 9h1',
    gift:'M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8C-1 8 8-5 12 8c4-13 13 0 0 0'
  };
  const icon = name => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  const sky = '<div class="sky"><div class="sun"></div><i></i><i></i></div>';
  const dashboard = '<div class="garden">'+sky+'<strong>✦ &nbsp; 2,480</strong><div class="paper">Today &nbsp; · &nbsp; 3 / 5</div></div>';
  const dim = '<div class="veil"></div>';
  const card = (title,body,cta)=>'<div class="paper center"><strong>'+title+'</strong>'+body+'<div class="cta">'+cta+'</div></div>';
  const bits=list(26,()=>'<i class="check-bit"></i>');
  function celebrate(go,t){
    go('.check-bit',i=>{
      const a=i*2.4,r=44+i%7*8,x=Math.cos(a)*r,y=Math.sin(a)*r;
      return {transform:['scale(.25)','translate('+x+'px,'+y+'px) rotate('+i*63+'deg)','translate('+x*1.18+'px,'+(y+46)+'px) rotate('+i*95+'deg)'],opacity:[0,1,1,0]};
    },1050,t,6,'cubic-bezier(.16,.68,.36,1)');
    go('.check-mark',{transform:['scale(.5)','scale(1.5)','scale(.9)','scale(1)'],offset:[0,.47,.765,1],opacity:[0,1,1,1]},567,t);
  }
  const jar='<div class="memory-jar">'+list(5,()=>'<i>✦</i>')+'</div>';
  const yearPage=(year,subtitle)=>'<div class="year-page"><small>✳ &nbsp; Year in review</small><section><strong>'+year+'</strong><p>'+subtitle+'</p><b>234</b><p>Days of learning</p><div>✦　✦　✦　✦　✦</div>'+sky+'</section>'+icon('send')+'</div>';
  const scenes = {
    confetti:part('<div class="check-focus"><span class="check-mark">'+icon('tick')+'</span>'+bits+'</div>',({go})=>celebrate(go,450)),
    stash:phone('<div class="memory-home"><strong>Good moments</strong>'+jar+'<div class="cta">Save this jar</div></div><div class="cab-view"><strong>Collection</strong><div class="shelves">'+list(4,i=>'<div class="shelf-slot">'+jar+'</div>')+'</div></div>',
      ({go,fade})=>{
        go('.memory-home .cta',{scale:[1,.95,1]},200,800);
        go('.memory-home .memory-jar',{transform:['none','translateY(-60px) scale(1.05)']},300,1000);
        go('.memory-home .memory-jar',{transform:['translateY(-60px) scale(1.05)','none']},400,4400);
        fade('.memory-home',1000,400,1,0);
        fade('.cab-view',1100,300);
        go('.shelves',{transform:['translate(90px,90px) scale(.4)','scale(1.02)','scale(1)'],offset:[0,.67,1]},600,1100);
        go('.shelf-slot:last-child',{opacity:[0,1,1,1],transform:['translate(-84px,142px) scale(2.7)','translate(-84px,142px) scale(2.85)','scale(.92)','scale(1)'],offset:[0,.36,.84,1]},300,1400);
        go('.shelf-slot:last-child .memory-jar',{filter:['brightness(1)','brightness(2.2)','brightness(1)']},520,1700);
        fade('.memory-home .memory-jar i,.memory-home .cta',2600,1,1,0);
        go('.shelves',{transform:['none','translate(90px,90px) scale(.4)']},400,4000);
        fade('.cab-view',4000,400,1,0);fade('.memory-home',4400,400);
      }),
    'dd-scroll-up-turn':phone(yearPage('2023','Your first chapter')+yearPage('2024','A new milestone'),
      ({go,fade})=>{
        fade('.year-page:first-child section',740,300,1,0);
        fade('.year-page:first-child',740,1000,1,0);
        go('.year-page:last-child',{opacity:[0,1],transform:['translateY(40px)','none']},1000,940);
        [250,300,400,500,600,800].forEach((delay,i)=>go('.year-page:last-child section > :nth-child('+(i+1)+')',{opacity:[0,1],transform:['translateY(20px)','none']},1000,740+delay));
      }),
    'cz-entry-expand':phone('<div class="room">'+sky+'<div class="actions">'+['gift','profile','heart','photo'].map(k=>'<b>'+icon(k)+'</b>').join('')+'</div><div class="entry-key">'+icon('star')+'</div></div><div class="goals">'+['Shared goals','Today’s task'].map(t=>'<div>'+icon('tick')+t+'</div>').join('')+'</div>',
      ({go,fade})=>{
        go('.entry-key',{scale:[1,.8,1],offset:[0,.4,1]},500,340,'linear');
        go('.actions',{clipPath:['inset(0 0 100% 0 round 19px)','inset(0 0 0% 0 round 19px)']},400,840);
        go('.actions b',{opacity:[0,1]},200,840,5);
        go('.actions',{clipPath:['inset(0 0 0% 0 round 19px)','inset(0 0 100% 0 round 19px)']},300,2770);
      }),
    stack:phone(dashboard+dim+
      '<section class="tray first"><strong>Daily care</strong><span class="close">×</span><div class="token">'+icon('heart')+'</div><b>Feed your buddy</b><div class="cta">'+icon('time')+' History</div></section>'+
      '<section class="tray history"><strong>History</strong><span class="close">×</span><div class="dish"></div><b>No meals yet today</b></section>',
      ({go,lift})=>{
        go('.veil',{opacity:[0,1]},300,150);
        lift('.first',160,320,'105%');
        go('.first',{transform:['none','translateY(105%)']},100,1340);
        lift('.history',1440,300,'105%');
        go('.history',{transform:['none','translateY(105%)']},100,3160);
        lift('.first',3260,300,'105%');
      }),
    shake:part('<div class="paper center quiz"><strong>12 + 20</strong><div class="answer"><b>31</b><b>32</b></div><small>Check your answer</small></div>',
      ({go,fade})=>{
        go('.answer',{transform:[0,-11,21,-18,14,-11,9,0].map(x=>'translateX('+x+'px)')},320,480,'linear');
        go('.answer',{background:['#efeff6','#ffbbb6','#ffbbb6','#efeff6','#efeff6','#a6e6c7']},1800,440,'linear');
        fade('.answer b:first-child',960,140,1,0);fade('.answer b:last-child',1490,150);
      }),
    'card-expand':phone('<div class="album"><strong>Gallery</strong><div class="tiles">'+list(9,()=>sky)+'</div></div><div class="detail-bg"></div><div class="focus-pic">'+sky+'</div><div class="pic-title">Highlands</div><div class="cta pic-cta">Use photo</div>',
      ({go,fade})=>{
        const small='translate(-91px,-144px) scale(.3465)';
        go('.focus-pic',{transform:[small,'none']},400,540);
        fade('.detail-bg',540,600);fade('.pic-title,.pic-cta',800,300);
        fade('.pic-title,.pic-cta',2390,180,1,0);fade('.detail-bg',2460,410,1,0);
        go('.focus-pic',{transform:['none',small]},400,2460);
      }),
    progress:part('<div class="paper center"><strong>Daily progress</strong><div class="dial"><svg width="118" height="118" viewBox="0 0 120 120"><circle cx="60" cy="60" r="51"/><circle cx="60" cy="60" r="51" pathLength="100"/></svg>'+list(4,i=>'<b>'+[0,25,55,85][i]+'%</b>')+'</div><small>3 milestones</small></div>',
      ({go,fade})=>{
        [0,25,55].forEach((v,i)=>{
          const t=280+880*i;
          go('circle + circle',{strokeDashoffset:[100-v,100-[25,55,85][i]]},600,t);
          go('.dial',{scale:[1,1.06,1],filter:['brightness(1)','brightness(1.32)','brightness(1)']},200,t+600);
          fade('.dial b:nth-of-type('+(i+1)+')',t+360,120,1,0);
          fade('.dial b:nth-of-type('+(i+2)+')',t+480,120);
        });
      }),
    coins:part('<div class="paper wallet"><small>Balance</small><strong>✦ 1,240</strong><div class="cta">Collect + 50</div>'+list(6,()=>'<b>✦</b>')+'</div>',
      ({go})=>{
        go('.wallet b',i=>({transform:['translate(0,120px) scale(0)','translate('+((i-2.5)*18)+'px,90px) scale(1)','translate('+((i-2.5)*24)+'px,28px)','translate(0,0) scale(.6)'],opacity:[0,1,1,0]}),600,360,100);
        go('.wallet strong',{scale:[1,1.15,1]},400,1150);
      }),
    lottery:part('<div class="spin-wheel"><div>✦</div></div>'+card('You won!','<b>✦ &nbsp; 50 points</b>','Collect'),
      ({go,fade,lift})=>{
        go('.spin-wheel div',{rotate:['0deg','720deg']},2000,200,'cubic-bezier(.24,.04,.14,1)');
        go('.spin-wheel',{rotate:['0deg','-7deg','4deg','-2deg','0deg']},360,2000);
        fade('.spin-wheel',2370,260,1,0);fade('.paper',2480,400);lift('.paper',2480,400);
      }),
    checkin:phone(dashboard+dim+'<div class="calendar paper"><strong>30 days</strong><small>Daily check-in</small><div>'+list(30,i=>'<b>'+(i<2?'✓':i===2?'<span>3</span><span class="check-mark">✓</span>'+bits:i+1)+'</b>')+'</div><div class="cta">Check in</div></div>',
      ({go,fade,lift})=>{
        fade('.veil',240,350);lift('.calendar',260,500,'130%');
        go('.calendar .cta',{scale:[1,.93,1]},267,1140);
        fade('.calendar span:first-child',1330,90,1,0);celebrate(go,1390);
        go('.calendar b:nth-child(3)',{background:['#eeeef6','#7961ec'],color:['#222','#fff']},180,1340);
      }),
    'dd-badge-stagger':part('<div class="paper center"><strong>Milestones</strong><div class="medals">'+['star','heart','chart','gift','tick'].map(n=>'<b>'+icon(n)+'</b>').join('')+'</div><div class="cta">Continue</div></div>',
      ({go,fade})=>{
        go('.medals b',{scale:[1.6,1],opacity:[0,1]},233,280,66,'linear');
        go('.medals',{filter:['brightness(1)','brightness(1.35)','brightness(1)']},380,1233);fade('.cta',1370,260);
      }),
    'dd-dialog-stagger':phone(dashboard+dim+'<div class="award"><div class="token">'+icon('star')+'</div><strong>Goal reached!</strong><div class="paper">✦ &nbsp; 120 points</div><div class="cta">Collect</div></div>',
      ({go,fade})=>{fade('.veil',160,350);go('.award > *',{transform:['translateY(30px)','none'],opacity:[0,1]},600,380,100)}),
    'l8-letter-turn':part('<div class="paper letter"><strong>Dear friend,</strong><span>Greetings from the valley.</span><span>Wish you were here.</span>'+sky+'</div>',
      ({go})=>{go('.letter',{transform:['translateX(120%)','none']},400,120);go('.letter > :not(.sky)',{transform:['translateY(10px)','none'],opacity:[0,1]},500,320,100);go('.sky',{scale:[1.3,1],opacity:[0,1]},480,920)}),
    'l8-camera-enter':phone(dashboard+'<div class="camera">'+sky+'<b>×</b><div class="shutter"></div></div>',
      ({go,lift})=>{
        go('.garden',{transform:['none','translateY(20px) scale(.95)'],borderRadius:['0px','40px']},300,380);
        lift('.camera',580,520,'100%');go('.camera',{transform:['none','translateY(100%)']},360,2330);
        go('.garden',{transform:['translateY(20px) scale(.95)','none'],borderRadius:['40px','0px']},300,2450);
      }),
    'l8-disc-spin':phone(dashboard+dim+'<section class="tray turntable"><div class="vinyl">'+sky+'</div><div class="arm"></div><strong>Afterglow</strong><div class="cta">Ⅱ &nbsp; Now playing</div></section>',
      ({go,lift,fade})=>{fade('.veil',120,300);lift('.turntable',150,400,'100%');go('.vinyl',{rotate:['0deg','360deg']},9000,560,'linear',Infinity);go('.arm',{rotate:['-24deg','0deg']},500,580)}),
    'l8-loading-success':part('<div class="send">'+sky+'<div class="send-key">'+icon('send')+'<i></i>'+icon('tick')+'</div></div>',
      ({go,fade})=>{
        go('.send-key',{scale:[1,.85,1],offset:[0,.25,1]},400,350);fade('svg:first-child',450,200,1,0);
        go('.send-key i',{rotate:['0deg','540deg'],opacity:[0,1,1,0],offset:[0,.12,.9,1]},1130,550,'linear');
        go('svg:last-child',{scale:[0,1.22,.95,1],opacity:[0,1,1,1]},430,1630);
      }),
    'ic-tab-cross-scale':part('<div class="tabbar">'+['home','chart','heart','profile'].map((n,i)=>'<div>'+icon(n)+icon(n)+'<small>'+['Home','Stats','Likes','Me'][i]+'</small></div>').join('')+'</div>',
      ({go})=>{for(let i=0;i<4;i++){const sel='.tabbar > div:nth-child('+(i+1)+') svg';const change=(on,t)=>go(sel,j=>({scale:[+(j!==on),+(j===on)]}),200,t,'cubic-bezier(0,0,0,1)');if(i)change(1,i*740);if(i<3)change(0,(i+1)*740)}}),
    'mg-card-spin':part('<div class="shine"></div>'+card('Bonus pass','<div class="token">'+icon('gift')+'</div>','Unlock'),
      ({go,fade})=>{go('.paper',{scale:[0,1]},500,200);go('.paper',{transform:['perspective(650px) rotateY(0deg)','perspective(650px) rotateY(360deg)']},800,200);go('.shine',{scale:[0,1],opacity:[0,.8]},820,190);fade('.cta',980,240)}),
    'mg-task-expand':phone(dashboard+dim+'<div class="task paper"><b>Today’s task</b><div><div class="token">'+icon('tick')+'</div><strong>Daily walk</strong><small>Walk for 20 minutes</small><div class="cta">Start task</div></div></div>',
      ({go,fade})=>{fade('.veil',460,300);go('.task',{height:['64px','292px']},300,460);fade('.task > b',460,300,1,0);fade('.task > div',460,300);go('.task',{height:['292px','64px']},300,2310);fade('.task > b',2310,300);fade('.task > div,.veil',2310,300,1,0)}),
    'mg-cloud-drift':part('<div class="land">'+sky+list(3,()=>'<div class="cloud"></div>')+'</div>',
      ({go})=>[5,10,15].forEach((s,i)=>go('.cloud:nth-of-type('+(i+2)+')',{translate:['0px','-340px']},s*1000,0,'linear',Infinity)))
  };
  const zh={
    'Good moments':'美好时光','Save this jar':'收藏这一罐','Collection':'收藏柜','✳   Year in review':'年度回顾','Your first chapter':'第一次相遇','A new milestone':'新的一年','Days of learning':'天的学习时光','Shared goals':'共同目标',
    'Today   ·   3 / 5':'今日进度 · 3 / 5','Daily care':'日常照顾','Feed your buddy':'喂食小伙伴','History':'历史记录','No meals yet today':'今天还没有喂食记录',
    'Check your answer':'检查答案','Gallery':'照片库','Highlands':'山谷','Use photo':'使用照片','Daily progress':'今日进度','3 milestones':'三个阶段',
    'Balance':'积分余额','Collect + 50':'领取 50 积分','You won!':'恭喜中奖','✦   50 points':'✦  50 积分','Collect':'领取','30 days':'30 天签到','Daily check-in':'每日打卡','Check in':'签到',
    'Milestones':'成就徽章','Continue':'继续','Welcome home!':'欢迎回来！','Let’s set up your space.':'一起布置你的小家吧','Next':'下一步','Goal reached!':'完成目标！','✦   120 points':'✦  120 积分',
    'Dear friend,':'亲爱的朋友，','Greetings from the valley.':'从山谷给你寄来问候。','Wish you were here.':'期待与你重逢。','Afterglow':'落日余晖','Ⅱ   Now playing':'Ⅱ  正在播放',
    'Home':'首页','Stats':'统计','Likes':'收藏','Me':'我的','Bonus pass':'奖励卡','Unlock':'解锁','Today’s task':'今日任务','Daily walk':'每日步行','Walk for 20 minutes':'步行 20 分钟','Start task':'开始任务'
  };
  const travelPage=(kind,en,cn)=>'<section class="travel-'+kind+'"><strong>'+(LMK.isZh()?cn:en)+'</strong>'+
    Array.from({length:6},(_,i)=>'<div class="travel-row"><i></i><span style="width:'+(98+i*31%55)+'px"></span></div>').join('')+'</section>';
  scenes.transition={w:300,h:608,
    get html(){return travelPage('old','Itinerary','行程')+travelPage('new','Destinations','目的地')},
    play({go,fade}){
      go('.travel-old .travel-row',{opacity:[1,0],transform:['none','translateY(-16px)']},400,0,100,'ease-out');
      fade('.travel-old strong',700,300,1,0);
      fade('.travel-new',900,1);
      go('.travel-new .travel-row',{opacity:[0,1],transform:['translateY(18px)','none']},600,900,100,'ease-out');
      go('.travel-new strong',{opacity:[0,1],transform:['translateY(12px)','none']},600,900,0,'ease-out');
    }
  };
function playFan(root, hold = 1250) {
  // 360 × 320. Four .fan-tile elements and a .fan-key share the same centre.
  // Two .fan-neck SVGs, rotated ±17° by their wrappers, link the inner tiles.
  const key = root.querySelector('.fan-key');
  const moves = [];
  const run = (el, frames, duration, delay) => {
    moves.push(el.animate(frames, {duration, delay, fill:'both', easing:'linear'}));
  };
  const start = 320, close = start + 520 + hold;
  const spring = 'cubic-bezier(.22,.65,.32,1)';
  run(key, [
    {transform:'scale(1) rotate(0deg)',offset:0},
    {transform:'scale(.9) rotate(0deg)',offset:90/360},
    {transform:'scale(1.06) rotate(51deg)',offset:260/360},
    {transform:'scale(1) rotate(45deg)'}
  ],360,start-90);
  moves.push(key.animate({transform:['rotate(45deg)','rotate(0deg)']},
    {delay:close+60,duration:250,easing:'ease-in-out',fill:'forwards'}));
  const targets = [[-108,-76],[-37,-120],[37,-120],[108,-76]];
  root.querySelectorAll('.fan-tile').forEach((tile,i)=>{
    const [x,y] = targets[i], inner = i===1 || i===2;
    const pos = (p,s) => 'translate('+x*p+'px,'+y*p+'px) scale('+s+')';
    run(tile, [
      {transform:pos(0,.26),offset:0,easing:'cubic-bezier(.4,0,.55,1)'},
      {transform:pos(.63,.85),offset:.5,easing:spring},
      {transform:pos(1.05,1.04),offset:.78,easing:'ease-in-out'},
      {transform:pos(1,1)}
    ],420,start+(inner?0:100));
    run(tile.querySelector('svg'),{opacity:[0,1]},120,start+(inner?130:230));
    moves.push(tile.animate({transform:[pos(1,1),pos(0,.26)]},
      {delay:close+(inner?60:0),duration:250,easing:'ease-in',fill:'forwards'}));
  });
  root.querySelectorAll('.fan-neck').forEach(neck=>{
    run(neck,[
      {transform:'scale(.95,.1)',offset:0,easing:'ease-in'},
      {transform:'scale(1,.63)',offset:.52},
      {transform:'scale(.76,.86)',offset:.72},
      {transform:'scale(.22,.84)',offset:.85,easing:'ease-in'},
      {transform:'scale(0,.2)'}
    ],290,start);
  });
  return moves;
}
  scenes['fj-anniversary'] = part(
    '<div class="fan-stage">'+[-17.14,17.14].map(deg=>
      '<div class="fan-axis" style="transform:rotate('+deg+'deg)"><svg class="fan-neck" width="58" height="100" viewBox="0 0 58 100"><path fill="currentColor" d="M0 100V82C0 71 18 70 18 50S3 32 3 18V0H55V18C55 32 40 30 40 50S58 71 58 82V100Z"/></svg></div>').join('')+
    ['time','heart','gift','star'].map(k=>'<div class="fan-tile">'+icon(k)+'</div>').join('')+
    '<div class="fan-key"><svg width="28" height="28" viewBox="0 0 28 28" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M14 4V24M4 14H24"/></svg></div></div>',
    ({stage})=>playFan(stage)
  );
  function mount(host,id) {
    const scene=scenes[id];
    const stage=document.createElement('div');
    stage.className='ref-scene ref-'+id;
    stage.innerHTML=scene.html;
    if(LMK.isZh()){
      const nodes=document.createTreeWalker(stage,NodeFilter.SHOW_TEXT);
      while(nodes.nextNode()){
        const node=nodes.currentNode, key=node.data.trim();
        if(zh[key])node.data=zh[key];
      }
    }
    host.append(stage);
    const destroy=()=>stage.getAnimations({subtree:true}).forEach(a=>a.cancel());
    function go(selector,frames,duration,delay=0,step=0,easing='cubic-bezier(.25,.1,.25,1)',iterations=1){
      if(typeof step==='string'){iterations=typeof easing==='number'?easing:1;easing=step;step=0}
      stage.querySelectorAll(selector).forEach((el,i)=>{
        const keys=typeof frames==='function'?frames(i):frames;
        const follows=el.getAnimations().some(a=>Object.keys(keys).some(k=>k!=='offset' && k in a.effect.getKeyframes()[0]));
        el.animate(keys,{duration,delay:delay+step*i,easing,iterations,fill:follows?'forwards':'both'});
      });
    }
    const fade=(sel,t,d,a=0,b=1)=>go(sel,{opacity:[a,b]},d,t);
    const lift=(sel,t,d,y='20px')=>go(sel,{transform:['translateY('+y+')','none']},d,t);
    const play=()=>{destroy();scene.play({go,fade,lift,stage})};
    play();
    return {play,destroy};
  }
  return {scenes,mount};
})();
