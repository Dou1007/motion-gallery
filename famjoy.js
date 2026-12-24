// Compact grayscale studies of the FamJoy timelines. All lengths are artboard pixels.
(() => {
  const scene=(html,play,page=false)=>({w:page?300:360,h:page?608:320,html:'<div class="fj-study">'+html+'</div>',play});
  const label=(cn,en)=>'<span class="fj-cn">'+cn+'</span><span class="fj-en">'+en+'</span>';
  const row=(text,n='')=>'<div class="fj-row"><i></i>'+text+'<small>'+n+'</small></div>';
  const title=label('今日计划','Today');
  const food=label('购买食材','Pick up groceries');
  const walk=label('公园散步','Walk in the park');
  const dinner=label('家庭晚餐','Family dinner');
  const desk='<div class="fj-page"><strong>'+title+'</strong><div class="fj-week">22　 23　 <b>24</b>　 25　 26</div>'+row(food,'09:00')+row(walk,'16:00')+row(dinner,'19:00')+'</div>';
  const dim='<div class="fj-dim"></div>';
  const pill=text=>'<div class="fj-pill">'+text+'</div>';
  const panel=(large)=>'<section class="fj-sheet '+(large?'fj-large':'')+'"><em></em><strong>'+(large?label('编辑个人资料','Edit profile'):dinner)+'</strong>'+(large?'<b class="fj-avatar"></b>'+row(label('昵称','Name'),'Alex')+'<div class="fj-colors">'+Array.from({length:12},(_,i)=>'<i style="background:hsl(0 0% '+(16+i*6)+'%)"></i>').join('')+'</div>':'<p>19:00 – 20:30</p>')+pill(large?label('保存','Save'):label('知道了','Got it'))+'</section>';
  const swap=(selector,from,to,d,t,back,go,prop='transform')=>{
    go(selector,{[prop]:[from,to]},d,t);
    go(selector,{[prop]:[to,from]},d,back);
  };
  const tabs=(fill)=>scene('<div class="fj-tabs '+(fill?'fj-fill':'')+'"><header><i></i><b>'+title+'</b><b>'+label('明天','Tomorrow')+'</b></header><div class="fj-strip"><div>'+row(food)+row(dinner)+'</div><div>'+row(walk)+row(label('整理房间','Clean the room'))+'</div></div></div>',({go})=>{
    swap('.fj-strip','translateX(0)','translateX(-50%)',300,470,1470,go);
    if(fill){
      for(const [i,on] of [[1,true],[2,false]])swap('header b:nth-of-type('+i+')',on?'#dedede':'#fff',on?'#fff':'#dedede',100,470,1470,go,'backgroundColor');
    }else swap('header i','translateX(0)','translateX(100%)',300,470,1470,go);
  });
  Object.assign(Scenes.scenes,{
    f01:scene('<div class="fj-pin"><strong>'+label('输入家庭邀请码','Enter family code')+'</strong><div>'+[5,4,2,8,1,6].map(n=>'<b>'+n+'</b>').join('')+'</div><small>'+label('邀请码有误，请重试','Incorrect code. Try again.')+'</small></div>',({go,fade})=>{
      go('.fj-pin div',[0,-10,9,-6,4,-2,0].map((x,i)=>({transform:'translateX('+x+'px)',offset:[0,45,130,210,285,350,420][i]/420,easing:i?'ease-in-out':'ease-out'})),420,520,'linear');fade('small',520,180);
    }),
    f02:scene('<div class="fj-picker"><strong>'+title+' ﹀</strong><section>'+title+'<br>'+label('明天','Tomorrow')+'<br>'+label('本周','This week')+'</section></div>',({go})=>{
      go('section',{scale:[0,1.05,.97,1],opacity:[0,1,.93,1],offset:[0,.35,.65,1]},666,230);
      go('section',{scale:[1,1.05,0],opacity:[1,1,0],offset:[0,.4,1]},333,2000);
    }),
    f03:scene(desk+dim+panel(true),({go,fade})=>{
      fade('.fj-dim',270,300,0,.36);go('section',{transform:['translateY(100%)','none']},400,270,'cubic-bezier(.05,.7,.1,1)');
      go('section',{transform:['none','translateY(100%)']},200,1270,'ease-in');fade('.fj-dim',1270,200,.36,0);
    },true),
    f04:scene(desk+dim+panel(false),({go,fade})=>{
      fade('.fj-dim',220,300,0,.2);go('section',{transform:['translateY(252px) scaleY(.8)','translateY(-12px) scaleY(1.04)','translateY(8px) scaleY(.98)','none'],offset:[0,.313,.626,1]},534,220);
      go('section',{transform:['none','translateY(-12px)','translateY(252px)'],offset:[0,.44,1]},300,2080);fade('.fj-dim',2200,180,.2,0);
    },true),
    f05:scene('<div class="fj-done"><div><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 6" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><b>'+food+'<i></i></b></div>',({go})=>{
      go('.fj-done',{scale:[1,.98,1]},200,400);
      go('.fj-done div',{backgroundColor:['#fff','#181818'],scale:[.5,1.039,1]},300,410);
      go('path',{strokeDashoffset:[26,0]},300,410);go('i',{scale:['0 1','1 1']},300,410);go('b',{opacity:[1,.7]},300,410);
    }),
    f06:scene(desk+'<aside>✓　'+label('已保存修改','Changes saved')+'</aside>',({go,fade})=>{
      swap('aside','translateY(-24px)','none',250,200,4450,go);fade('aside',200,150);fade('aside',4450,200,1,0);
    },true),
    f07:scene('<div class="fj-options">'+[label('加入家庭','Join a family'),label('创建家庭','Create a family')].map(s=>'<section>'+s+'<i></i></section>').join('')+'</div>',({go})=>{
      go('section:last-child',{scale:[1,.98,1]},200,300);
      for(const [i,on] of [[1,true],[2,false]]){
        const q='section:nth-child('+i+')';
        swap(q,on?'#191919':'#ddd',on?'#ddd':'#191919',on?100:200,400,1270,go,'borderColor');
        swap(q+' i',on?1:0,on?0:1,on?100:200,400,1270,go,'opacity');
      }
    }),
    f08:scene(desk+dim+'<div class="fj-tools">'+[label('生日','Birthday'),label('纪念日','Anniversary'),label('提醒','Reminder'),label('其他','Other')].map(s=>'<b>'+s+'</b>').join('')+'</div><div class="fj-add">+</div>',({go,fade})=>{
      fade('.fj-dim',320,300,0,.4);fade('.fj-dim',2320,320,.4,0);
      go('.fj-add',{rotate:['0deg','60deg','45deg']},350,310);
      go('.fj-add',{rotate:['45deg','-15deg','0deg']},330,2320);
      go('.fj-tools b',{scale:[.333,1.067,1],translate:["0 58px","0 -6px","0 0px"],opacity:[0,1,1]},350,320,67);
      go('.fj-tools b',{scale:[1,.33],translate:["0 0px","0 58px"],opacity:[1,0]},200,2320,33);
    },true),
    f09:scene(desk+dim+'<section class="fj-alert"><strong>'+label('允许通知？','Allow notifications?')+'</strong><p>'+label('及时收到家庭活动提醒','Get family activity reminders')+'</p>'+pill(label('允许','Allow'))+'</section>',({go,fade})=>{
      fade('.fj-dim',280,300,0,.4);fade('.fj-alert',380,200);go('.fj-alert',{scale:[.8,1.035,1]},350,380);
      fade('.fj-alert',1680,150,1,0);fade('.fj-dim',1680,150,.4,0);
    },true),
    f10:tabs(false),
    f11:scene('<div class="fj-list">'+row(dinner,'19:00')+row(food,'09:00')+row(walk,'16:00')+'</div>',({go})=>{
      go('.fj-row:not(:first-child)',{transform:['none','translateY(92px)']},220,450,50);
      go('.fj-row:first-child',{scale:[.4,1.035,1],offset:[0,.74,1]},300,500);go('.fj-row:first-child',{opacity:[0,1]},220,500);
    }),
    f13:scene(desk+dim+'<section class="fj-expand"><strong>'+food+'</strong><p>09:00</p><div>'+label('面包、牛奶和咖啡','Bread, milk and coffee')+'</div></section>',({go,fade})=>{
      swap('.fj-page',1,.95,300,300,1500,go,'scale');fade('.fj-dim',300,300,0,.35);fade('.fj-dim',1500,260,.35,0);
      swap('.fj-expand','inset(0 47.1% 56.5% 0 round 18px)','inset(0 round 18px)',330,400,1760,go,'clipPath');
      swap('.fj-expand','translateY(-72px)','none',330,400,1760,go);fade('.fj-expand',400,100);fade('.fj-expand',1830,100,1,0);
    },true),
    f14:scene(desk+dim+'<section class="fj-next"><strong>‹　'+label('添加家庭成员','Add a member')+'</strong><b class="fj-avatar"></b>'+row(label('姓名','Name'))+row(label('生日','Birthday'))+pill(label('添加','Add'))+'</section>',({go,fade})=>{
      go('.fj-page',{translate:['0px','-50px']},200,450);fade('.fj-dim',450,200,0,.32);
      go('section',{translate:['100%','0%']},400,250);go('section',{translate:['0%','100%']},280,1420);
      go('.fj-page',{translate:['-50px','0px']},280,1420);fade('.fj-dim',1520,180,.32,0);
    },true),

    press:scene(pill(label('继续','Continue')),({go})=>{
      go('.fj-pill',{scale:[1,.9,1],offset:[0,1/3,1]},300,520,'linear');
    }),
    'ic-button-tint':scene(pill(label('保存','Save')),({go})=>{
      go('.fj-pill',{backgroundColor:['#171717','#777','#171717'],offset:[0,1/3,1]},300,520,'linear');
    }),
    tint:tabs(true),
    'text-swap':scene('<div class="fj-copy"><strong>'+label('今天想做什么？','What’s on today?')+'</strong><strong>'+label('从散步开始吧','Start with a walk')+'</strong></div>',({go})=>{
      go('strong:first-child',{opacity:[1,0]},300,520,'linear');
      go('strong:last-child',{opacity:[0,1]},300,820,'linear');
    })
  });
})();
