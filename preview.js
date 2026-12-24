// The same coordinate system is used in the grid and in the player.
window.Preview = (() => {
  const byId = new Map(EFFECTS.map(e => [e.id,e]));
  const sizes = new Map();
  function group(width,height,names) {
    names.split(' ').forEach(name => sizes.set(name,[width,height]));
  }
  group(248,218,'press pulse jitter counter shake text-swap');
  group(320,240,'stack switch tint stagger card-expand nav hardcut blur');
  group(340,300,'dialog-pop sheet onboarding loading match transition');
  group(390,444,'lottery confetti');
  group(390,610,'slide');
  group(360,360,'coins birthday stash');
  group(360,350,'prop-orbit');
  group(340,340,'siri-liquid-orb');
  group(360,408,'reward');
  group(360,320,'dd-blindbox dd-sidebar dd-gift');
  group(390,370,'dd-flippop dd-memberpop dd-gridunlock dd-familyjoin dd-bubblepop dd-tabunderline dd-progressload dd-watchrecord dd-gestureguide');
  group(390,394,'dd-sendmorph');
  group(230,210,'dd-studyscale dd-floatloop dd-rewardpop dd-popdown dd-labelpulse dd-nod dd-spin dd-disc dd-swing dd-loadstate dd-spark dd-egg dd-blindbox dd-scrollbar dd-pressflash dd-buttontint');
  group(310,260,'dd-title dd-breathe dd-collapse dd-toastrise dd-invite dd-badges dd-tripprog dd-tabswitch dd-skeleton dd-taskexpand dd-clouds dd-cardspin dd-museum');
  group(390,844,'dd-secondlevel dd-inputoverflow dd-shutterflash');
  group(390,340,'dd-priceshine dd-ecg dd-waveform dd-btnshine dd-textshimmer dd-ripplebtn dd-breathebtn dd-numroll dd-textcarousel');
  group(320,280,'dd-nod dd-labelpulse dd-loadstate dd-taskexpand dd-skeleton dd-answer dd-panel');
  group(360,326,'dd-fingerguide dd-bubbles');
  group(390,404,'dd-sleeploop dd-anniversary dd-textrise2 dd-chapterintro');
  function dispose(host) {
    clearTimeout(host._loopTimer);
    host._resize?.disconnect();
    host._inst?.destroy?.();
    host._inst = null;
    host.replaceChildren();
  }
  function mount(e,host,detail=false,tempo=1) {
    dispose(host);
    const key = e.demo ? 'dd-'+e.demo : e.id;
    const web = e.origin==='transitions';
    const scene=Scenes.scenes[e.id];
    const [w,h] = scene ? [scene.w,scene.h] : web ? [352,304] : sizes.get(key) || (e.demo && DDEMO.full(e.demo) ? [390,844] : [390,350]);
    host.dataset.scene = h>500 ? 'page':'part';
    host.dataset.kind = key;
    const box=document.createElement('div');
    box.className='artboard';
    box.dataset.tempo=tempo;
    box.style.width=w+'px'; box.style.height=h+'px';
    host.append(box);
    const fit=()=>{
      const scale=Math.min(host.clientWidth/w,host.clientHeight/h,detail?1.65:1.12);
      box.style.transform='translate(-50%,-50%) scale('+scale+')';
    };
    fit();
    host._resize=new ResizeObserver(fit);
    host._resize.observe(host);
    let inst;
    if(e.id==='siri-liquid-orb') inst=mountLiquidOrb(box,tempo,detail);
    else if(e.id==='prop-orbit') inst=PropOrbit.mount(box,detail,tempo);
    else if(scene) inst=Scenes.mount(box,e.id);
    else if(web) inst=Transitions.mount(box,e,detail,tempo);
    else if(e.demo) inst=DDEMO.render(e.demo,box,'center');
    else inst=MOTION.render(e.id,box);
    host._inst=inst;
    return inst;
  }
  function animations(host){
    const box=host.firstElementChild;
    return [...host.getAnimations({subtree:true}),...(box?.shadowRoot?.getAnimations()||[])];
  }
  // Some effects use JS timers, or fade all the way out before replay.
  const minDuration=e=>e.id==='counter'?4600:({tabunderline:2900,answer:2250,buttontint:1100,numroll:800,secondlevel:2400}[e.demo]||420);
  const gap=e=>['gestureguide','progressload','bubblepop','textcarousel','splash','sharepop','answer','gift','pullupsheet','toastrise'].includes(e.demo)?90:850;
  function start(host){
    if(host._inst)return;
    const e=byId.get(host.dataset.fx);
    mount(e,host);
    if(e.origin==='transitions'||e.id==='prop-orbit'||e.id==='siri-liquid-orb')return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      requestAnimationFrame(()=>{
        for(const a of animations(host)){
          a.pause();
          const end=a.effect.getComputedTiming().endTime;
          a.currentTime=Math.min(1150,end);
        }
      });
      return;
    }

    const tick=()=>{
      if(!host.isConnected)return dispose(host);
      const active=animations(host).filter(a=>a.playState==='running');
      if(active.some(a=>a.effect.getTiming().iterations===Infinity))return;
      host._loopTimer=setTimeout(active.length?tick:()=>{
        dispose(host);
        if(host.isConnected)start(host);
      },active.length?120:gap(e));
    };
    host._loopTimer=setTimeout(tick,minDuration(e));
  }
  function flag(e){
    return e.pro ? (LMK.isZh()?'近似复刻':'Recreation') : '';
  }
  return {minDuration,gap,mount,start,dispose,animations,flag};
})();
