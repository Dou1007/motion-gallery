// Local, isolated previews. Read the supplied CSS tokens without executing third-party scripts.
window.Transitions = (() => {
const css = `
*{box-sizing:border-box}main{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:14px;font:500 17px/1.35 system-ui,sans-serif;letter-spacing:-.025em;user-select:none;color:#19191c;outline-offset:-6px}
main[tabindex]{cursor:pointer}main:focus-visible{outline:2px solid #85858f;border-radius:20px}
div,span,i,b{position:relative}i{display:block;font-style:normal}
.row,.btn,.tile,.stack,.bar,.line{display:flex;align-items:center;justify-content:center;gap:12px}
.stack{display:grid;gap:0}.stack>*{grid-area:1/1;justify-self:center}
.tile,.btn,.card,.line{background:white;border:1px solid #dedee1;box-shadow:0 8px 22px -12px #19192030,0 2px 3px #19192006;border-radius:16px}
.btn,.line{height:54px;padding:0 22px;font-weight:580;white-space:nowrap}
.line{width:264px;justify-content:space-between;padding:0 16px;font-size:16px}
.tile{width:78px;height:78px;border-radius:23px;font-size:34px}
.card{padding:18px;width:256px;overflow:hidden}
.dark{background:#1a1a1e;color:white;border-color:transparent}
.sub,small{color:#73737c;font-size:14px;font-weight:450}
b{font-size:21px;font-weight:650;letter-spacing:-.04em}
.big{font-size:44px;font-weight:650;line-height:1.15;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.track.snap{position:relative;height:6px;top:-10px}
.snap span{position:absolute;top:50%;width:10px;height:10px;transform:translate(-50%,-50%);background:#fff;border:2px solid #555;border-radius:50%}
.snap span b{width:28px;text-align:center;position:absolute;left:50%;transform:translateX(-50%);top:26px;font-size:14px;color:#63636a}
.snap .tile{position:absolute;left:-14px;top:-11px;width:28px;height:28px;border:5px solid white;background:#181818;box-shadow:0 2px 7px #0004,0 0 0 1px #0001}
.track{height:10px;background:#dedee2;border-radius:9px;width:244px}
.fill{height:100%;background:#252529;border-radius:9px;transform-origin:left}
.round{border-radius:100%}
.skel{background:#e3e3e7;height:10px;border-radius:6px;margin:12px 0}
.skel:last-child{width:65%}
.photo{width:220px;height:144px;overflow:hidden;background:radial-gradient(circle at 72% 29%,#fff 0 7%,transparent 7.5%),linear-gradient(148deg,transparent 52%,#43474f 52.5%),linear-gradient(39deg,#80858b 47%,#d0d4d9 47.5%);border:6px solid #fff;border-radius:18px;box-shadow:0 10px 18px -10px #15152842}
.photo.alt{filter:sepia(.6);transform:scaleX(-1)}
.spinner{width:42px;height:42px;border:4px solid #d2d2d7;border-radius:50%;border-top-color:#1d1d21}
.shine{background:linear-gradient(105deg,#909098 35%,#101013 50%,#909098 65%) 100% 0/300% 100%;background-clip:text;color:transparent;font-size:27px;font-weight:650}
.particle{position:absolute;width:7px;height:10px;border-radius:2px;pointer-events:none}
.pill{border-radius:30px;padding:9px 15px;background:#fff;font-size:15px;border:1px solid #ddd}
.dot{width:10px;height:10px;border-radius:50%;background:#222}
.clip{overflow:hidden}.left{justify-content:flex-start}.col{display:grid;gap:8px}
svg{display:block;flex:none}
.rim{border-radius:36px;overflow:hidden;background:#292936;padding:3px;display:grid;place-items:center;box-shadow:0 6px 22px #30305528}
.rim i{position:absolute;width:210px;height:210px;background:conic-gradient(transparent 12%,#8775ff 25%,#a5edff 33%,transparent 42%,#242430 65%,#ff9acd 80%,#ffc8ee 83%,transparent 92%)}
.rim .btn{border-radius:30px;width:166px}
.organic{display:flex;align-items:center;gap:4px;height:90px}
.organic i{width:8px;height:80px;border-radius:8px;background:linear-gradient(#9089bb,#171727 30%,#171727 70%,#9089bb);box-shadow:0 0 10px #786ca545}
 .mark{display:grid;place-items:center;color:#fff;background:#18181c;width:32px;height:32px;border-radius:10px}
`;
const path={
 check:'M4 12l5 5L20 6',plus:'M4 12h16M12 4v16',arrow:'M4 12h16m-6-6 6 6-6 6',
 copy:'M9 9h12v12H9zM15 5V3H3v12h2',bell:'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 3 4 0',
 folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v10H2z', upload:'M12 16V3M6 9l6-6 6 6M3 15v5h18v-5',
 heart:'M12 21 3 12C-3 3 8 0 12 6c4-6 15-3 9 6z',star:'M12 2l3 6.6 7 .9-5 5 .9 7L12 18l-6 3.5 1-7-5-5 7-.9z'
};
const icon=(name,size=24)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path[name]+'"/></svg>';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const skel='<i class="skel"></i><i class="skel"></i><i class="skel"></i>';
const photo='<div class="photo"></div>';
const spinner='<i class="spinner"></i>';
const btn=(text,cls='dark')=>'<div class="btn '+cls+'">'+text+'</div>';
const stack=(a,b)=>'<div class="stack"><div class="first">'+a+'</div><div class="last">'+b+'</div></div>';
const line=(a,b='')=>'<div class="line"><span>'+a+'</span>'+b+'</div>';
const dots=n=>repeat(n,()=>'<i class="dot"></i>');
const spring='cubic-bezier(.25,1.45,.46,1)';
function mount(box,e,detail,tempo){
 const root=box.attachShadow({mode:'open'}), key=e.id.slice(3);
 const props=e.code.replace(/\/\*[\s\S]*?\*\//g,'').match(/--[\w-]+\s*:\s*[^;{}]+;/g)||[];
 const tokens=Object.fromEntries(props.map(p=>p.slice(2,-1).split(':').map(x=>x.trim())));
 const time=Object.values(tokens).find(v=>/^\d+ms$/.test(v));
 const ease=Object.values(tokens).find(v=>v.startsWith('cubic-bezier('))||'cubic-bezier(.22,1,.36,1)';
 const dur=parseFloat(time)||380, ms=(k,d)=>parseFloat(tokens[k])||d;
 root.innerHTML='<style>'+css+'</style><main></main>';
 const main=root.querySelector('main');
 const $=s=>main.querySelector(s), all=s=>[...main.querySelectorAll(s)];
 const show=s=>main.innerHTML=s;
 let group=[],loop=false;
 function animate(target,frames,d=dur,delay=260,curve=ease,iterations=1){
   const node=typeof target==='string'?$(target):target;
   const a=node.animate(frames,{duration:d,delay,easing:curve,fill:'both',iterations});
   a.playbackRate=tempo;group.push(a);if(iterations===Infinity)loop=true;
   return a;
 }
 const move=(s,t,d,delay,curve)=>animate(s,{transform:t},d,delay,curve);
 const enter=(s,from='translateY(12px)',d=dur,delay=260,curve=ease)=>animate(s,{transform:[from,'none'],opacity:[0,1],filter:['blur(3px)','blur(0)']},d,delay,curve);
 const swap=(distance='translateY(6px)',d=dur,delay=320)=>{
   animate('.first',{opacity:[1,0],transform:['none',distance],filter:['blur(0)','blur(3px)']},d,delay);
   enter('.last',distance,d,delay+d*.55);
 };
 function spin(d=700,iterations=Infinity,delay=0){animate('.spinner',{transform:['rotate(0deg)','rotate(360deg)']},d,delay,'linear',iterations)}
 function burst(n,heart=false){
   const c=$('.stack');
   c.insertAdjacentHTML('beforeend',repeat(n,()=>'<i class="particle"></i>'));
   all('.particle').forEach((p,i)=>{
     const x=Math.cos(i*2.4)*(heart?52:68+i%5*12), y=heart?Math.sin(i*2.4)*52:-60-i%6*11;
     p.style.background=heart?'#f40051':['#17171b','#9797a0','#64646e'][i%3];
     animate(p,[{transform:'scale(0)'},{transform:'translate('+x+'px,'+y+'px) rotate('+i*48+'deg)',opacity:1,offset:.48},{transform:'translate('+x*.75+'px,'+(heart?y*1.35:24)+'px) rotate(330deg)',opacity:0}],heart?500:1100,300+i*9,'ease-out');
   });
 }
 switch(key){
 case 'card-resize':
   show('<div class="card">'+icon('folder',32)+'<br><b>Projects</b>'+skel+'</div>');
   animate('.card',{width:['172px','276px'],height:['104px','190px']});break;
 case 'notification-badge':
   show('<div class="tile">'+icon('bell',38)+'<i class="mark" style="position:absolute;right:-10px;top:-10px;border-radius:50%;font-size:16px">3</i></div>');
   move('svg',['none','translate(-4px,4px)']);enter('i','scale(.1)',ms('badge-pop-dur',500),300,spring);break;
 case 'text-states-swap':
   show('<div class="card row">'+icon('folder')+stack('<b>Saving…</b>','<b>Saved</b>')+'</div>');
   animate('.first',{opacity:[1,0],transform:['none','translateY(-4px)'],filter:['none','blur(2px)']},dur,620);
   enter('.last','translateY(4px)',dur,620+dur);break;
 case 'thinking-states':
   show(stack('<b class="shine">Thinking…</b>','<b>Reviewing notes…</b>'));
   animate('.shine',{backgroundPosition:['100% 0','0% 0']},2000,0,'linear');
   swap('translateY(4px)',ms('think-swap',150),ms('think-hold',2000));break;
 case 'menu-dropdown':case 'dropdown-menu-morph':
   show('<div class="col">'+btn(key==='menu-dropdown'?'Options　⌄':'＋　Create')+'<div class="card col" style="width:190px;transform-origin:top center"><span>New file</span><span>New folder</span><span>Import…</span></div></div>');
   if(key==='dropdown-menu-morph'){
     animate('.btn',{width:['148px','190px']},dur,260);
     animate('.card',{clipPath:['inset(0 12% 100% round 16px)','inset(0 0 0 round 16px)'],opacity:[0,1],transform:['translateY(-12px)','none']},dur,300);
   }else enter('.card','translateY(-8px) scale(.97)');
   break;
 case 'panel-reveal':
   show('<div class="card" style="height:206px"><b>Overview</b>'+skel+'<div class="card last" style="position:absolute;bottom:0;left:0;width:100%;height:78%"><b>Activity</b>'+skel+'</div></div>');
   enter('.last','translateY(94px)');break;
 case 'page-side-by-side':
   show('<div class="card stack" style="height:202px">'+stack('<div class="col"><b>My library</b>'+line('Albums','›')+line('Favorites','›')+'</div>','<div class="col"><b>‹　Albums</b>'+line('Travel','24')+line('Studio','18')+'</div>')+'</div>');
   $('.card').style.width='302px';
   animate('.first',{opacity:[1,0],transform:['none','translateX(-8px)']},dur,650);
   animate('.last',{opacity:[0,1],transform:['translateX(8px)','none']},dur,650);break;
 case 'icon-swap':case 'icon-morph':case 'copy-to-clipboard':
   show('<div class="tile">'+stack(icon(key==='copy-to-clipboard'?'copy':'plus',36),icon('check',36))+'</div>');
   if(key==='icon-morph'){
     show('<div class="tile"><i style="width:34px;height:3px;background:#17171a"></i><i style="position:absolute;width:34px;height:3px;background:#17171a"></i></div>');
     all('i').forEach((el,i)=>move(el,[i?'rotate(90deg)':'none',i?'rotate(135deg)':'rotate(45deg)'],340,260,spring));
   }else swap('scale(.25)');break;
 case 'success-check':
   show('<div class="tile round dark">'+icon('check',42)+'</div>');
   enter('svg','rotate(80deg) scale(.48)',dur,160);
   animate('path',{strokeDasharray:['26','26'],strokeDashoffset:[26,0]},dur,180);break;
 case 'spinner-to-check-morph':
   show('<div class="stack">'+spinner+icon('check',30)+'</div>');
   spin(720,1);
   animate('.spinner',{borderColor:['#d2d2d7','#19191c'],backgroundColor:['transparent','#19191c'],transform:['scale(.96)','scale(1.45)','scale(1.3)']},400,720,spring).effect.updateTiming({fill:'forwards'});
   $('svg').style.color='white';
   $('svg').style.zIndex='1';
   animate('path',{strokeDasharray:['26','26'],strokeDashoffset:[26,0]},330,910);
   break;
 case 'error-state-shake':
   show(line('••••　••••','!')+'<small>Incorrect password</small>');
   move('.line',[0,-6,4,-4,2,0].map(x=>'translateX('+x+'px)'),dur*5,380,'linear');enter('small');break;
 case 'organic-shimmer':
   show('<div class="organic">'+repeat(18,()=>'<i></i>')+'</div>');
   all('.organic i').forEach((el,i)=>animate(el,{transform:['scaleY(.22)','scaleY(1)','scaleY(.22)'],opacity:[.3,1,.3]},1250,i*54,'ease-in-out',Infinity));
   break;
 case 'get-pro-button':
   show('<div class="rim"><i></i>'+btn('Get Pro　✦')+'</div>');
   animate('.rim i',{transform:['rotate(0deg)','rotate(360deg)']},2300,0,'linear',Infinity);break;
 case 'pro-gradient-text':case 'shimmer-text':
   show('<b class="shine">'+(e.pro?'Made of light':'Generating…')+'</b>');
   if(e.pro)$('b').style.backgroundImage='linear-gradient(110deg,#323245 16%,#9274ef 35%,#3198c2 48%,#bf77c5 60%,#323245 82%)';
   animate('b',{backgroundPosition:['100% 50%','0% 50%']},e.pro?2300:dur,0,'linear',Infinity);break;
 case 'skeleton-loader-and-reveal':
   show(stack('<div class="card">'+skel+'</div>','<div class="card"><b>Studio notes</b><p class="sub">Ideas for the next release</p></div>'));
   animate('.card',{opacity:[1,.5,1]},dur,0);swap('none',250,dur);break;
 case 'tabs-sliding':case 'pagination':case 'focus-ring':
   {const tabs=key==='tabs-sliding',w=tabs?96:50;
    show('<div class="row" style="gap:0;padding:5px;background:#e5e5e6;border-radius:16px"><i style="position:absolute;left:5px;width:'+w+'px;height:42px;background:white;border-radius:12px;box-shadow:0 2px 6px #0001"></i>'+ (tabs?['Day','Week','Month']:['1','2','3','4','5']).map(v=>'<span style="width:'+w+'px;line-height:42px;text-align:center">'+v+'</span>').join('')+'</div>');
    if(key==='focus-ring'){
      $('i').style.outline='2px solid #333';
      all('span').forEach((el,i)=>{
        if(detail)el.tabIndex=0;
        el.onfocus=()=>{stop();group[0].cancel();$('i').style.transform='translateX('+i*w+'px)'};
      });
    }
    move('i',['none','translateX('+w+'px)'],key==='focus-ring'?1:dur,500);break;}
 case 'tooltip-open-close':
   show('<div class="stack"><span class="pill dark" style="position:absolute;bottom:92px;background:#19191c;white-space:nowrap">New item　⌘ N</span><div class="tile">'+icon('plus',34)+'</div></div>');
   enter('span','translateY(6px) scale(.98)',dur,420);break;
 case 'accordion':
   show('<div class="card"><div class="row" style="justify-content:space-between">Delivery <i>⌄</i></div><div class="clip"><p class="sub">Free shipping on all orders within 3–5 business days.</p></div></div>');
   animate('.clip',{height:['0px','76px']});move('i',['none','rotate(180deg)']);break;
 case 'toast-open-close':
   show('<div class="card">'+skel+'</div>'+btn('✓　Changes saved'));enter('.btn','translateY(16px) scale(.94)');break;
 case 'learn-more-hover':
   show(btn('Learn more '+icon('arrow'),''));
   move('svg',['none','translateX(5px)']);animate('.btn',{backgroundColor:['#fff','#e1e1e5']});break;
 case 'checkbox-check':case 'radio':
   show(line(key==='radio'?'Standard':'Notifications','<i class="mark">'+(key==='radio'?'<i class="dot" style="background:white"></i>':icon('check'))+'</i>'));
   animate('.mark',{backgroundColor:['#dadadf','#18181c']});
   if(key==='radio'){ $('.mark').style.borderRadius='50%';enter('.dot','scale(0)',180,310,spring) }
   else animate('path',{strokeDashoffset:[26,0],strokeDasharray:['26','26']},ms('check-draw',350));break;
 case 'toggle':
   show(line('Auto-save','<i style="width:66px;padding:4px;border-radius:24px"><i class="round" style="width:30px;height:30px;background:#fff;box-shadow:0 1px 4px #0003"></i></i>'));
   animate('i',{backgroundColor:['#d4d4d8','#19191c']});move('.round',[0,30,27,28].map(x=>'translateX('+x+'px)'),dur,260,'ease-out');break;
 case 'banner-stacking':
   show('<div class="stack">'+['Archive','Calendar','New message'].map((v,i)=>line(v,'0'+(i+1))).join('')+'</div>');
   all('.line').forEach((el,i)=>animate(el,{opacity:[0,1],transform:['translateY(60px)','translateY('+(i-1)*43+'px) scale('+(0.87+i*.065)+')']},dur,180+i*240));break;
 case 'image-generation-placeholder':
   show(stack('<div style="width:220px;height:144px;background:radial-gradient(#777 1px,transparent 2px) 0 0/7px 7px"></div>',photo));swap('scale(.94)',850,660);break;
 case 'to-do-reorder':case 'table-sort-reorder':
   show('<div class="col">'+['Research','Design','Review'].map((v,i)=>line(v,key==='to-do-reorder'?'⠿':['24','16','08'][i])).join('')+'</div>');
   all('.line').forEach((el,i)=>move(el,['none','translateY('+(1-i)*124+'px)'],dur,450));break;
 case 'magnetic-slider': {
   show('<div class="track snap"><i class="fill"></i>'+Array.from({length:5},(_,i)=>'<span style="left:'+i*25+'%"><b>'+ (i+1)+'</b></span>').join('')+'<i class="tile round"></i></div>');
   const timing={offset:[0,.18,.68,.86,1]};
   const values=[.25,.25,.84,.735,.75];
   animate('.tile',{...timing,transform:values.map(v=>'translateX('+v*244+'px)')},1320,160,'ease-in-out');
   animate('.fill',{...timing,transform:values.map(v=>'scaleX('+v+')')},1320,160,'ease-in-out');
   break;
 }
 case 'button-press-and-hover':
   show(btn('Continue '+icon('arrow')));animate('.btn',{background:['#18181c','#44444a','#18181c']},480);
   move('.btn',['none','scale(.94)','none'],ms('press-dur',80)*2,450);break;
 case 'button-loading':
   show('<div class="btn dark" style="width:168px">'+stack('Publish',spinner)+'<i style="position:absolute">'+icon('check')+'</i></div>');
   $('.spinner').style.cssText='width:22px;height:22px;border-width:2px;border-top-color:#555';
   swap('scale(.6)');spin(700,1,400);
   animate('.last',{opacity:[1,0]},150,1100).effect.updateTiming({fill:'forwards'});
   enter('.btn>i','scale(.4)',240,1200);break;
 case 'floating-label':
   show('<div class="card"><span style="display:block;transform-origin:left">Email address</span><i style="position:absolute;top:32px;font-size:15px">hello@studio.design</i></div><small>Enter your work email</small>');
   move('span',['none','translateY(-12px) scale(.72)']);enter('i','none',dur,390);break;
 case 'progress-bar':
   show('<b>Syncing files</b><div class="track"><i class="fill"></i></div><div class="track clip"><i class="fill" style="width:40%"></i></div>');
   move('.fill',[0,.3,.3,.72,.72,1].map(x=>'scaleX('+x+')'),dur*4,150,'ease-in-out');
   move(all('.fill')[1],['translateX(-100%)','translateX(250%)'],ms('progress-cycle',1400),100);break;
 case 'spinner':show(spinner);spin(dur);break;
 case 'chip-add-and-remove':case 'list-row-enter-and-exit':
   if(key.startsWith('chip'))show('<div class="row">'+['Design','UI ×','Code'].map(v=>'<i class="pill">'+v+'</i>').join('')+'</div>');
   else show('<div class="col">'+['Inbox','Favorites','Archive'].map(v=>line(v,'›')).join('')+'</div>');
   {const [a,b,c]=main.firstChild.children,axis=key.startsWith('chip')?'X':'Y';
   enter(b,'scale(.8)',dur,450);[a,c].forEach((el,i)=>move(el,['translate'+axis+'('+(i?-32:32)+'px)','none'],dur,400));}break;
 case 'carousel':
   show('<div class="clip" style="width:220px;border-radius:18px"><div class="row" style="width:452px">'+photo+'<div class="photo alt"></div></div></div><div class="row">'+dots(3)+'</div>');
   move('.row',['none','translateX(-232px)']);all('.dot').forEach((el,i)=>animate(el,{opacity:[i?.25:1,i===1?1:.25],transform:['none',i===1?'scaleX(1.8)':'none']},250));break;
 case 'file-dropzone':case 'drag-drop-with-physics':
   show('<div class="card stack" style="height:170px;border:2px dashed #bcbcc2">'+stack('<div class="col" style="justify-items:center">'+icon('upload',30)+'Drop file here</div>',key==='file-dropzone'?btn('✓　Uploaded'):photo)+'</div><div class="pill file" style="position:absolute;top:36px">＋　cover.jpg</div>');
   move('.file',['translate(64px,-12px) rotate(12deg)','translate(0,96px) rotate(-6deg)','translate(0,90px) scale(.1)'],860,150);
   animate('.file',{opacity:[1,0]},150,860);
   if(e.pro){
     animate('.card',{borderRadius:['18px','48px','22px'],transform:['none','scale(.9,1.04)','scale(1.08,.94)','none'],borderColor:['#bcbcc2','transparent']},640,810);
     animate('.first',{opacity:[1,0]},160,800);
     enter('.last','rotate(-12deg) scale(.45)',620,900,spring);
   }else swap('scale(.82)',dur,880);break;
 case 'rating-stars':
   show('<div class="row">'+repeat(5,()=>icon('star',38))+'</div>');
   all('svg').forEach((el,i)=>{el.style.color='#bdbdc3';if(i<4)animate(el,{transform:['none','scale(1.3)','none'],color:['#bdbdc3','#202023'],fill:['transparent','#202023']},ms('rating-pop-dur',350),300+i*ms('rating-stagger',40))});break;
 case 'sidebar-collapse':
   show('<div class="card row left" style="padding:0;gap:0"><div class="col clip" style="background:#e3e3e6;padding:18px 10px;white-space:nowrap">'+['Files','Inbox','Team'].map(v=>'<div class="row left">'+icon('folder',20)+'<span>'+v+'</span></div>').join('')+'</div><div style="flex:1;padding:12px">'+skel+'</div></div>');
   all('span').forEach(el=>animate(el,{opacity:[1,0]},140));animate('.col',{width:['126px','44px']},400,390);break;
 case 'date-picker':
   show('<div class="card"><div class="row">‹　'+stack('April','May')+'　›</div><div class="days" style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;line-height:30px;font-size:14px;margin-top:10px">'+repeat(28,i=>'<span>'+ (i+1)+'</span>')+'</div></div>');
   swap('translateX(-16px)');move('.days',['none','translateX(-100%)','translateX(100%)','none'],550,220);
   animate('.days',{opacity:[1,0,0,1]},550,220);$('.days span:nth-child(17)').className='dark round';break;
 case 'stepper-progress':
   show('<div class="row" style="gap:0">'+repeat(3,i=>(i?'<i class="fill" style="width:56px;height:3px"></i>':'')+'<div class="tile round" style="width:48px;height:48px">'+icon('check')+'</div>')+'</div>');
   all('svg').forEach((el,i)=>enter(el,'scale(.15)',380,150+i*560,spring));
   all('.fill').forEach((el,i)=>move(el,['scaleX(0)','scaleX(1)'],320,400+i*560));break;
 case 'reasoning-stream':
   show('<div class="clip" style="height:72px;line-height:36px"><div>Reading the brief<br>Checking the details<br>Comparing options<br>Preparing a reply</div></div>');
   move('.clip div',['none','translateY(-72px)'],ms('reason-step',500),dur);break;
 case 'streaming-text':case 'texts-reveal':
   show('<div style="width:265px;font-size:24px;font-weight:600">'+(key==='texts-reveal'?'<i>Made for motion.</i><i>Ready to use.</i>':'Watch each word come into focus.'.split(' ').map(w=>'<span style="display:inline-block">'+w+'</span> ').join(''))+'</div>');
   [...main.firstChild.children].forEach((el,i)=>enter(el,'translateY(12px)',ms('stream-fade',dur),300+i*ms('stagger-stagger',dur)));break;
 case 'matrix-dot-loader':
   show('<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px">'+dots(16)+'</div>');
   all('.dot').forEach((el,i)=>animate(el,{opacity:[.15,1,.15],transform:['scale(.8)','scale(1.24)','scale(.8)']},dur,(i%4+Math.floor(i/4))*100,'ease-in-out',Infinity));break;
 case 'confetti-burst':case 'like-button':
   show('<div class="stack">'+(e.pro?btn('Celebrate　✦'):'<div class="tile round">'+icon('heart',36)+'</div>')+'</div>');
   if(!e.pro)animate('svg',{fill:['transparent','#f40051'],color:['#202022','#f40051']},dur);
   move('.stack>div',['none','scale(.88)','scale(1.12)','none'],350,220);burst(e.pro?27:10,!e.pro);break;
 case 'gooey-plus-menu':
   show('<div class="stack">'+['copy','folder','upload','plus'].map(v=>'<div class="tile dark round" style="width:60px;height:60px">'+icon(v)+'</div>').join('')+'</div>');
   all('.tile').forEach((el,i)=>move(el,['none',['translate(-83px,-40px)','translateY(-94px)','translate(83px,-40px)','rotate(45deg)'][i]],480,250+40*i,spring));break;
 case 'card-stack-hover':
   show('<div class="stack">'+photo.repeat(3)+'</div>');
   all('.photo').forEach((el,i)=>{el.style.width='148px';el.style.filter='brightness('+(1-i*.12)+')';move(el,['translateY('+i*5+'px)','translateX('+(i-1)*64+'px) rotate('+(i-1)*16+'deg)'],420,250,spring)});break;
 case 'avatar-group-hover':
   show('<div class="row" style="gap:0">'+['A','B','C','D','E'].map((v,i)=>'<i class="tile round" style="width:62px;height:62px;border:3px solid white;margin:0 -5px;color:white;font-size:22px;background:hsl(225 8% '+(26+i*10)+'%)">'+v+'</i>').join('')+'</div>');
   all('i').forEach((el,i)=>move(el,['none','translateY('+(-15+Math.abs(i-2)*7)+'px) scale('+(i===2?1.08:1)+')'],ms('avatar-dur',320)));break;
 case 'input-clear-with-dissolve':
   show(line('<span>Motion</span> <span>design</span> <span>kit</span>','×'));
   all('span span').forEach((el,i)=>animate(el,{opacity:[1,0],filter:['blur(0)','blur(6px)']},ms('clear-out-dur',400),300+i*120));break;
 case 'image-open-tilt':case '3d-tilt':
   show(photo);$('.photo').innerHTML='<i style="position:absolute;inset:0;background:linear-gradient(125deg,transparent 35%,#ffffff80,transparent 65%) 0 0/300% 100%"></i>';
   if(e.pro)move('.photo',['scale(.54) rotate(-7deg)','perspective(800px) rotateY(21deg) rotateX(-9deg) scale(1.28)','scale(1.38)'],820,420);
   else move('.photo',['perspective(800px) rotateY(-18deg) rotateX(12deg)','perspective(800px) rotateY(18deg) rotateX(-9deg)','none'],1450,150,'ease-in-out');
   animate('i',{backgroundPosition:['0% 0','100% 0']},1250,200);break;
 case 'delete-with-smoky-dissolve':
   show('<div class="stack">'+photo+repeat(30,()=>'<i class="particle" style="background:#656573"></i>')+'</div>'+btn('Delete image',''));
   animate('.photo',{opacity:[1,0],filter:['blur(0)','blur(12px)'],transform:['none','translateY(32px) scale(.8)']},900);
   all('i').forEach((el,i)=>animate(el,{transform:['translate('+(i%10*20-90)+'px,0)','translate('+(i%10*24-100)+'px,96px) scale(2)'],filter:['blur(1px)','blur(7px)'],opacity:[0,.65,0]},850,260+i*12));break;
 case 'number-subtle-change':
   show('<div class="row big" style="gap:0">1,24'+stack('8','9')+'</div><small>Total views</small>');
   animate('.first',{opacity:[1,0],transform:['none','translateY(-.14em)'],filter:['none','blur(.042em)']},dur,500);
   enter('.last','translateY(.14em)',dur,500);break;
 case 'number-pop-in':case 'spinning-counter':
   show('<div class="row big" style="gap:0">1,2'+stack('49','50')+'</div><small>Total views</small>');
   if(key==='spinning-counter'){
     $('.stack').innerHTML='<div class="clip" style="height:51px"><i>'+[42,43,44,45,46,47,48,49,50].join('<br>')+'</i></div>';
     move('i',['none','translateY(-404.8px)'],dur*8,300);
   }else {
     animate('.first',{opacity:[1,0],transform:['none','perspective(120px) translateY(-18px) rotateX(80deg)']},ms('digit-exit-dur',155),450);
     enter('.last','perspective(120px) translateY(20px) rotateX(-85deg)',dur,500,spring);
   }
   break;
 default:throw Error('Missing preview: '+key);
 }
 // Keep the animation objects so a gesture can take over at any frame.
 const end=Math.max(...group.map(a=>a.effect.getComputedTiming().endTime));
 let timer,drag=null,manual=false,expanded=false;
 const stop=()=>{clearTimeout(timer);group.forEach(a=>a.pause())};
 const seek=p=>{for(const a of group)a.currentTime=p*end};
 const play=()=>{
   clearTimeout(timer);
   group.forEach(a=>{a.currentTime=0;a.playbackRate=tempo;a.play()});
   if(!loop)timer=setTimeout(()=>{
     if(!box.isConnected)return;
     if(/toggle|dropdown|accordion|radio|checkbox|toast|tooltip|resize|panel|slider|tabs|sidebar|hover|carousel|menu|chip|row-enter|pagination|floating/.test(key)){
       group.forEach(a=>{a.playbackRate=-tempo;a.play()});
       timer=setTimeout(play,(end+490)/tempo);
     }else play();
   },(end+920)/tempo);
 };
 if(detail){
   main.tabIndex=0;main.role='button';main.ariaLabel=LMK.isZh()?e.zh:e.en;
   const start=()=>{
     if(!loop && /toggle|dropdown|accordion|radio|checkbox|toast|tooltip|resize|panel|tabs|sidebar|menu|chip|row-enter|pagination|floating|icon-swap|icon-morph|like-button/.test(key)){
       clearTimeout(timer);
       expanded=group[0].currentTime < group[0].effect.getComputedTiming().endTime*.7;
       group.forEach(a=>{
         a.currentTime=Math.min(a.currentTime,a.effect.getComputedTiming().endTime);
         a.playbackRate=expanded?tempo:-tempo;
         a.play();
       });
     } else play();
   };
   main.onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();start()}};
   main.onclick=()=>{if(!manual)start();manual=false};
   if(key==='rating-stars'){
     for(const [index,star] of all('svg').entries()){
       star.style.cursor='pointer';
       star.onclick=ev=>{
         ev.stopPropagation();stop();group.forEach(a=>a.cancel());
         all('svg').forEach((el,i)=>{
           el.style.fill=i<=index?'#202023':'transparent';
           el.style.color=i<=index?'#202023':'#bdbdc3';
           if(i<=index)el.animate({transform:['scale(.8)','scale(1.24)','none']},{duration:350,delay:40*i});
         });
       };
     }
   }
   if(/hover|tooltip|tilt/.test(key))main.onpointerenter=()=>play();
   if(key==='avatar-group-hover'){
     all('.tile').forEach((tile,i)=>tile.onpointerenter=()=>{
       stop();group.forEach(a=>a.cancel());
       all('.tile').forEach((el,k)=>{
         const proximity=Math.max(0,1-Math.abs(i-k)/2);
         el.style.transition='transform '+ms('avatar-dur',320)+'ms '+ease;
         el.style.transform='translateY('+(-15*proximity)+'px) scale('+(1+.1*proximity)+')';
         el.style.zIndex=i===k?2:1;
       });
     });
     main.onpointerleave=()=>all('.tile').forEach(el=>el.style.transform='none');
   }
   if(key==='tabs-sliding'||key==='pagination'){
     all('span').forEach((el,i)=>el.onclick=ev=>{
       ev.stopPropagation();stop();group[0].cancel();
       $('i').style.transition='transform '+dur+'ms '+ease;
       $('i').style.transform='translateX('+i*el.offsetWidth+'px)';
     });
   }
   if(key==='3d-tilt'){
     main.onpointermove=ev=>{
       stop();group.forEach(a=>a.cancel());
       const r=main.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
       $('.photo').style.transition='none';
       $('.photo').style.transform='perspective(800px) rotateY('+((x-.5)*42)+'deg) rotateX('+((.5-y)*36)+'deg)';
       $('i').style.backgroundPosition=x*100+'% 0';
     };
     main.onpointerleave=()=>{
       $('.photo').style.transition='transform '+ms('tilt-return',1000)+'ms '+ease;
       $('.photo').style.transform='none';
       $('i').style.backgroundPosition='0% 0';
     };
   }
   if(/slider|carousel|drag-drop|reorder|file-dropzone/.test(key)){
     main.style.touchAction='none';main.style.cursor='grab';
     main.onpointerdown=ev=>{
       main.setPointerCapture(ev.pointerId);stop();if(key!=='magnetic-slider')seek(0);
       if($('.file'))$('.file').style.opacity=1;
       if(key==='magnetic-slider'){
         $('.tile').style.transition=$('.fill').style.transition='none';
       }drag={x:ev.clientX,y:ev.clientY};manual=true;if(key==='magnetic-slider')main.onpointermove(ev);
     };
     main.onpointermove=ev=>{
       if(!drag)return;
       const r=main.getBoundingClientRect(),dx=(ev.clientX-drag.x)*352/r.width,dy=(ev.clientY-drag.y)*304/r.height;
       if(key==='magnetic-slider'){
         const track=$('.track').getBoundingClientRect();
         const value=Math.min(1,Math.max(0,(ev.clientX-track.left)/track.width));
         drag.value=value;group[0].cancel();group[1].cancel();
         $('.tile').style.transform='translateX('+value*244+'px)';$('.fill').style.transform='scaleX('+value+')';
       }else if($('.file')){
         group[0].cancel();$('.file').style.transform='translate('+dx+'px,'+dy+'px)';
       }else seek(Math.min(1,Math.abs(key==='carousel'?dx/180:dy/110)));
     };
     main.onpointerup=main.onpointercancel=()=>{
       if(drag?.value!=null){
         const v=Math.round(drag.value*4)/4;
         for(const [el,t] of [[$('.tile'),'translateX('+244*v+'px)'],[$('.fill'),'scaleX('+v+')']]){
           el.style.transition='transform '+dur+'ms '+(tokens['mslider-snap-ease']||spring);el.style.transform=t;
         }
       }else if($('.file')){seek(1);$('.file').style.opacity=0}
       else if(drag)seek(1);
       drag=null;
     };
   }
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){stop();if(!loop)seek(.84)}
 else play();
 return {play,destroy(){clearTimeout(timer);group.forEach(a=>a.cancel())}};
}
return {mount};
})();
