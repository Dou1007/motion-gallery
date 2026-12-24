// Mount in a square container. The returned API switches state without restarting the waves.
function mountLiquidOrb(host, tempo=1, interactive=true) {
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  const n=interactive?480:320, r=n*.36;
  canvas.width=canvas.height=n;
  canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain;background:#030409';
  host.replaceChildren(canvas);
  const img=ctx.createImageData(n,n),px=img.data;
  const {sin,cos,exp,abs,sqrt,min,max}=Math;
  const idle=[[181,166,116],[94,135,148],[154,100,138],[99,91,138]];
  const active=[[255,216,107],[130,244,255],[255,123,213],[142,108,255]];
  const mix=(a,b,v)=>a+(b-a)*v;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phase=2.3,elapsed=0,last=null,frame=0,t=1,level=1,from=1,target=1,manual=false;
  // Sample the emission profiles without running exponentials in the inner loop.
  const lut=Float32Array.from({length:4097},(_,i)=>exp(-((i/1024)**2)));
  const glow=v=>lut[min(4096,abs(v)*1024|0)];
  const light=new Float32Array(n*n*3), shade=new Float32Array(n*n);
  const lo=Math.floor(n/2-r)-1,hi=n-lo;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5-n/2)/r,y=(j+.5-n/2)/r,k=j*n+i,d=sqrt(x*x+y*y);
    px.set([3,4,9,255],4*k);
    if(d>1.012){light.set([3,4,9],3*k);continue;}
    const z=sqrt(max(0,1-d*d)),edge=glow((d-.993)/.008);
    const fresnel=glow((1-d)/.105);
    const shine=glow((x+.34)/.37)*glow((y+.91)/.15)+glow((x-.87)/.16)*glow((y-.48)/.3);
    const base=(6+10*z+16*fresnel)*min(1,max(0,(1-d)*120));
    const spec=edge*(82+81*shine+42*glow(y/.19))+fresnel*17*shine;
    light[3*k]=3+base+spec+max(0,y)*fresnel*21;
    light[3*k+1]=4+base+spec+max(0,-y)*fresnel*13;
    light[3*k+2]=9+base+spec*1.07+fresnel*14;
    shade[k]=min(1,max(0,(1-d)*24))*(.54+.46*z);
  }
  function draw(){
    const amp=.31+.69*level,p=phase,warp=mix(1.664,3.2,level);
    const colors=idle.map((a,i)=>a.map((v,k)=>mix(v,active[i][k],level)));
    const spread=.94+.06*level;
    for(let i=lo;i<hi;i++){
      const x=(i+.5-n/2)/r,u=x/spread;
      const envelope=glow(u*1.48)*max(0,1-u*u);
      const offsets=[],weights=[];
      for(let m=0;m<4;m++){
        const angle=p*1.48+m*Math.PI/2;
        offsets[m]=envelope*(.22*sin(angle+u*warp)+.064*sin(2*angle-u*4)+.047*cos(p*.71+m))*(.65+.35*level);
        weights[m]=(.38+.13*cos(angle-u*3))*amp;
      }
      const crest=envelope*(.185*sin(2.26*p-3.45*u)+.067*sin(.92*p+u*5))*(.64+.36*level);
      const width=.028+.023*envelope;
      for(let j=lo;j<hi;j++){
        const k=j*n+i,y=(j+.5-n/2)/r;
        let red=light[3*k],green=light[3*k+1],blue=light[3*k+2];
        if(shade[k]>0){
          const h=(y-crest)/width;
          let l=amp*envelope*(128*glow(h)+39*glow(h*.38));
          let rr=l,gg=l,bb=l;
          for(let m=0;m<4;m++){
            const delta=y-offsets[m];
            const flux=weights[m]*(envelope*(.72*glow(delta/.083)+.43*glow(delta/.21))+
              .245*glow(u*1.6)*glow((y-2*offsets[m])/.54));
            const c=colors[m];
            rr+=c[0]*c[0]/255*flux;gg+=c[1]*c[1]/255*flux;bb+=c[2]*c[2]/255*flux;
          }
          red+=shade[k]*rr;green+=shade[k]*gg;blue+=shade[k]*bb;
        }
        px[4*k]=red;px[4*k+1]=green;px[4*k+2]=blue;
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
