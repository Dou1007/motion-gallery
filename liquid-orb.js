// Mount in a square container. The returned API switches state without restarting the waves.
function mountLiquidOrb(host, tempo=1, interactive=true) {
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});
  const n=interactive?480:320, r=n*.36;
  canvas.width=canvas.height=n;
  canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain;background:transparent';
  host.replaceChildren(canvas);
  const img=ctx.createImageData(n,n),px=img.data;
  const {sin,cos,exp,abs,sqrt,min,max}=Math;
  const mix=(a,b,v)=>a+(b-a)*v;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phase=2.3,elapsed=0,last=null,frame=0,t=1,level=1,from=1,target=1,manual=false;
  // Sample the emission profiles without running exponentials in the inner loop.
  const lut=Float32Array.from({length:4097},(_,i)=>exp(-((i/1024)**2)));
  const glow=v=>lut[min(4096,abs(v)*1024|0)];
  // The shell stays fixed. Refraction and the moving waves use luminance only.
  const shell=new Float32Array(n*n);
  const lo=Math.floor(n/2-r)-1,hi=n-lo;
  for(let j=lo;j<hi;j++)for(let i=lo;i<hi;i++){
    const x=(i+.5-n/2)/r,y=(j+.5-n/2)/r,k=j*n+i,d=sqrt(x*x+y*y);
    if(d>1.01)continue;
    px[4*k+3]=255*max(0,min(1,(1-d)*r+.5));
    const edge=glow((1-d)/.085),rim=glow((.984-d)/.011);
    const shine=glow((x+.34)/.42)*glow((y+.87)/.18);
    shell[k]=212-17*y-30*d*d-25*edge+66*rim+72*shine+
      42*glow((d-.91)/.045)*glow((y-.85)/.35);
  }
  function draw(){
    const p=phase,warp=mix(1.664,3.2,level),amp=.42+.58*level;
    for(let i=lo;i<hi;i++){
      const x=(i+.5-n/2)/r;
      const envelope=glow(x*1.35)*max(0,1-x*x);
      const crest=envelope*(.16*sin(2.26*p-3.45*x)+.061*sin(.92*p+5*x))*(.64+.36*level);
      const offsets=[];
      for(let m=0;m<4;m++){
        const a=p*1.48+m*Math.PI/2;
        offsets[m]=envelope*(.22*sin(a+x*warp)+.064*sin(2*a-x*4)+.047*cos(p*.71+m))*(.6+.4*level);
      }
      for(let j=lo;j<hi;j++){
        const k=j*n+i;
        if(!px[4*k+3])continue;
        const y=(j+.5-n/2)/r;
        let value=shell[k]-amp*glow(x*1.08)*glow(y/.4)*74;
        for(let m=0;m<4;m++){
          const dy=y-offsets[m];
          value+=amp*envelope*(m%2?-1:1)*(28*glow(dy/.14)+21*glow(dy/.065));
        }
        const delta=y-crest;
        value+=envelope*amp*(88*glow(delta/.05)+53*glow(delta/.12)-42*glow((delta-.10)/.09));
        px[4*k]=px[4*k+1]=px[4*k+2]=value;
      }
    }
    ctx.putImageData(img,0,0);
  }
  function state(next){
    if(next===target)return;
    from=level;target=next;t=0;
    if(reduce){level=next;draw()}
  }
  function setThinking(on){manual=true;state(on?1:0)}
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(document.hidden){last=null;return}
    if(last!==null && now-last<30)return;
    const dt=last===null?0:min(.1,(now-last)/1000)*tempo;
    last=now;elapsed+=dt;
    if(!manual)state(elapsed%7<4.4?1:0);
    t=min(1,t+dt/(target ? .22 : .65));level=mix(from,target,t*t*(3-2*t));
    phase+=dt*mix(.246,.82,level);draw();
  }
  if(interactive){
    canvas.tabIndex=0;canvas.style.cursor='pointer';canvas.setAttribute('role','button');
    canvas.setAttribute('aria-label','切换待机与思考 / Toggle thinking');
    canvas.onclick=()=>setThinking(!target);
    canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();canvas.click()}};
  }
  if(reduce)draw();else frame=requestAnimationFrame(tick);
  return {setThinking,destroy(){cancelAnimationFrame(frame);canvas.remove()}};
}
// const orb = mountLiquidOrb(container);
// orb.setThinking(true); orb.destroy();
