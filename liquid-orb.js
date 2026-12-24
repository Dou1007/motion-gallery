// Supply a square container. Click to switch states, or call setThinking(true/false).
function mountLiquidOrb(host, tempo=1, interactive=true) {
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  canvas.width=canvas.height=720;
  canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain';
  host.replaceChildren(canvas);
  const idle=['#B5A674','#5E8794','#9A648A','#635B8A'], active=['#FFD86B','#82F4FF','#FF7BD5','#8E6CFF'];
  const {sin,cos,PI}=Math, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mix=(a,b,v)=>a+(b-a)*v;
  function blend(a,b,t){
    return 'rgb('+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t))).join(',')+')';
  }
  function radial(x,y,r,stops){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    stops.forEach(([p,c])=>g.addColorStop(p,c));
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  let phase=.75,elapsed=0,last=0,frame=0,t=0,level=1,from=1,target=1,manual=false;
  function draw(){
    const c=idle.map((v,i)=>blend(v,active[i],level));
    const speedWarp=mix(1.664,3.2,level), z=mix(.3384,.36,level);
    const R=720*z;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,720,720);
    ctx.translate(360,360);ctx.scale(R,R);
    ctx.save();ctx.globalAlpha=.17+.13*level;
    radial(0,0,1.38,[[0,'#956CFF'],[.72,'#956CFF'],[1,'transparent']]);ctx.restore();
    ctx.save();ctx.beginPath();ctx.arc(0,0,1,0,2*PI);ctx.clip();
    radial(0,0,1.1,[[0,'#262048'],[.72,'#100e30'],[1,'#080922']]);
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=.58;
    for(let i=0;i<4;i++){
      const a=phase*.37+i*PI/2;
      radial(.67*cos(a),.67*sin(a),1.28,[[0,c[i]],[1,'transparent']]);
    }
    for(let i=0;i<5;i++){
      ctx.save();
      const p=phase*(1+i*.057)+i*1.25, width=.42*(1+.3*sin(p));
      ctx.rotate(phase*.16+i*1.25+.42*sin(phase*.48+i));
      const path=new Path2D();
      for(let side of [1,-1]){
        for(let j=0;j<=92;j++){
          const x=side*(j/40-1.15), lift=Math.sqrt(Math.max(0,1-x*x));
          const y=lift*(.34*sin(2.6*x+p)+.14*cos(4*x-1.3*p)+.14*sin(speedWarp*x+p*.6))
            +.16*cos(p*.6)+side*width*(.54+.44*sin(3.2*x+p+.55*sin(p)));
          if(!j&&side===1)path.moveTo(x,y);else path.lineTo(x,y);
        }
      }
      path.closePath();
      const band=ctx.createLinearGradient(-1,0,1,0);
      band.addColorStop(0,c[(i+1)%4]);band.addColorStop(.48,c[i%4]);band.addColorStop(1,c[(i+3)%4]);
      ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.64+.19*level;ctx.fillStyle=band;ctx.fill(path);
      ctx.globalCompositeOperation='screen';ctx.strokeStyle=band;
      for(const [w,alpha] of [[.15,.09],[.068,.14],[.026,.2],[.007,.62]]){
        ctx.lineWidth=w;ctx.globalAlpha=alpha;ctx.stroke(path);
      }
      ctx.restore();
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    radial(0,0,1,[[0,'#03040900'],[.68,'#03040910'],[.93,'#05082068'],[.99,'#9bf4ff44'],[1,'#ffffffbb']]);
    ctx.globalCompositeOperation='screen';
    radial(-.38,-.68,.61,[[0,'#ffffff88'],[1,'#ffffff00']]);
    radial(.44,.81,.52,[[0,'#c5a9ff8a'],[1,'#c5a9ff00']]);
    ctx.rotate(-.51);ctx.scale(1,.23);
    radial(0,-3.77,.34,[[0,'#ffffffce'],[1,'#ffffff00']]);
    ctx.restore();
    ctx.beginPath();ctx.arc(0,0,.996,0,2*PI);ctx.lineWidth=.006;ctx.strokeStyle='#eefaff90';ctx.stroke();
  }
  function state(next){
    if(next===target)return;
    from=level;target=next;t=0;
    if(reduce){level=next;draw()}
  }
  function setThinking(on){manual=true;state(on?1:0)}
  function tick(now){
    const dt=last?Math.min(.08,(now-last)/1000)*tempo:0;last=now;elapsed+=dt;
    if(!manual)state(elapsed%7<4.4?1:0);
    t=Math.min(1,t+dt/.65);level=mix(from,target,t*t*(3-2*t));
    phase+=dt*mix(.246,.82,level);draw();
    frame=requestAnimationFrame(tick);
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
