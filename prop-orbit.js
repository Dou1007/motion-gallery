// Compact vector preview of the launch and orbit.
window.PropOrbit = (() => {
  const tau=2*Math.PI, step=tau/7;
  const clamp=x=>Math.min(1,Math.max(0,x));
  // Rotate the entire ellipse without shearing its axes or scaling the icons.
  function landingMotion(stickers, now) {
    let kick = 0, stretch = 0, angle = 0;
    for (const s of stickers) {
      const ms = now - s.born - 470;
      if (ms < 0 || ms >= 460) continue;
      const wave = (t) => .5 - .5 * Math.cos(Math.PI * clamp(t));
      const forward = wave(ms / 135);
      const spring = wave((ms - 135) / 155);
      const rest = wave((ms - 290) / 170);
      kick += forward - 1.08 * spring + .08 * rest;
      const pulse = forward - 1.2 * spring + .2 * rest;
      stretch += pulse;
      angle += (s.number % 2 ? 1 : -.8) * pulse;
    }
    return {
      travel: .062 * Math.tanh(kick),
      scale: 1 + .105 * Math.tanh(stretch),
      angle: 5 * Math.tanh(angle),
    };
  }
  function point(a,s=1,rotation=0){
    const tilt=-Math.PI/22+rotation, cos=Math.cos(tilt), sin=Math.sin(tilt);
    const x=96*Math.cos(a)*s,y=54*Math.sin(a)*s;
    return {x:180+x*cos-y*sin,y:138+x*sin+y*cos,z:Math.sin(a)};
  }
  function mount(box,detail,tempo){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root=document.createElement('div');
    root.className='prop-demo';
    const label=LMK.isZh()?'连点发送爱心':'Tap to send hearts';
    root.innerHTML='<canvas width="720" height="700" aria-hidden="true"></canvas><button class="prop-send" type="button" aria-label="'+label+'" '+(detail?'':'tabindex="-1"')+'><svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 21S2 15 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5Q22 14 12 21Z"/></svg><span></span></button>';
    box.append(root);
    const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    ctx.lineJoin="round";
    const key=root.querySelector('button'), badge=key.querySelector('span');
    let frame,prev=0,time=0,angle=0,last=-Infinity,burst=-Infinity,items=[],count=0,auto=true,start=0,dead=false;
    function send(){
      if(time-last>=10320){count=0;items=[]}
      ++count;
      last=time;
      if(count%10===0)burst=time;
      const slot=(count-1)*3%7;
      const old=items.findLast(it=>it.slot===slot);
      if(old)old.until=reduced?time:time+470;
      if(reduced)items=items.filter(it=>it.until>time);
      items.push({slot,number:count,born:time,until:time+10320,path:(count-1)%6});
      key.getAnimations().forEach(a=>a.cancel());
      badge.textContent="×"+count;
      key.animate(reduced?{opacity:[.5,1]}:{transform:['scale(1)','scale(.95)','scale(1.03)','scale(1)']},{duration:260/tempo});
    }
    if(detail)key.onclick=()=>{
      if(auto){auto=false;items=[];count=0;burst=-Infinity}
      send();
      if(reduced)draw();
    };
    const heart=new Path2D('M0 14C-4 11 -16 3 -16 -5C-16 -15 -5 -18 0 -10C5 -18 16 -15 16 -5C16 3 4 11 0 14Z');
    function drawHeart(x,y,size,behind=false){
      ctx.save();ctx.translate(x,y);ctx.scale(size/42,size/42);
      ctx.fillStyle=behind?'#939393':'#191919';
      ctx.strokeStyle='#f2f2ef';ctx.lineWidth=5;ctx.stroke(heart);ctx.fill(heart);
      ctx.restore();
    }
    function avatar(y){
      ctx.save();ctx.translate(180,y);ctx.shadowColor='#0002';ctx.shadowBlur=18;ctx.shadowOffsetY=6;
      ctx.beginPath();ctx.arc(0,0,37,0,tau);
      ctx.fillStyle='white';ctx.fill();ctx.shadowColor='transparent';ctx.clip();
      ctx.fillStyle='#ebebeb';ctx.beginPath();ctx.arc(0,0,34,0,tau);ctx.fill();ctx.clip();
      ctx.fillStyle='#444';ctx.beginPath();ctx.arc(0,-9,12,0,tau);ctx.fill();
      ctx.beginPath();ctx.arc(0,35,24,0,tau);ctx.fill();
      ctx.restore();
    }
    function star(x,y,r){
      ctx.beginPath();
      for(let j=0;j<8;j++){
        const a=j*tau/8,k=j%2?r*.29:r;
        ctx.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k);
      }
      ctx.closePath();ctx.fill();
    }
    function draw(){
      ctx.clearRect(0,0,360,350);
      const u=time-burst;
      const motion=reduced?{travel:0,scale:1,angle:0}:landingMotion(items,time);
      const rotation=motion.angle*Math.PI/180;
      const pulse=reduced?0:u<120?-.025*u/120:u<800?.2*Math.sin(Math.PI*(u-120)/680)*Math.min(1,(800-u)/320):0;
      const zoom=(1+pulse)*motion.scale;
      const life=1;
      function ring(front){
        if(!life)return;
        ctx.save();ctx.globalAlpha=life;
        ctx.beginPath();
        for(let j=0;j<=60;j++){
          const p=point((front?0:Math.PI)+Math.PI*j/60,zoom,rotation);
          ctx.lineTo(p.x,p.y);
        }
        ctx.lineWidth=1.6;ctx.strokeStyle=front?'#999':'#c9c9c9';ctx.stroke();
        ctx.restore();
      }
      const ordered=items.map(it=>{
        const age=time-it.born,t=reduced?1:clamp((age-95)/375);
        const phase=angle+tau*motion.travel+step*it.slot;
        const a=phase+.085*Math.sin(2*phase);
        const dest=point(a,zoom,rotation);
        let pos=dest;
        if(t<1){
          const arc=29+it.path*4,side=it.path%2?1:-1;
          const path=f=>({x:180+(dest.x-180)*f+side*arc*2*f*(1-f),y:263+(dest.y-263)*f-arc*1.6*f*(1-f)});
          pos=path(t);
          const tail=path(Math.max(0,t-.5));
          const grad=ctx.createLinearGradient(tail.x,tail.y,pos.x,pos.y);
          grad.addColorStop(0,'#22222200');grad.addColorStop(.55,'#22222235');grad.addColorStop(1,'#22222290');
          ctx.save();ctx.strokeStyle=grad;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
          for(let j=0;j<=16;j++){const q=path(Math.max(0,t-.5+j/32));ctx.lineTo(q.x,q.y)}
          ctx.stroke();ctx.restore();
        }
        const bounce=age>=470&&age<740&&!reduced?Math.sin((age-470)/270*Math.PI)*8:0;
        return {it,pos,age,size:(25+7*t+dest.z*3*t+bounce*.6),depth:t<1?2:dest.z};
      }).sort((a,b)=>a.depth-b.depth||a.it.born-b.it.born);
      function stickers(front){
        for(const {it,pos,age,size,depth} of ordered){
          if((depth>=0)!==front)continue;
          ctx.save();ctx.globalAlpha=(reduced?1:clamp(age/110))*clamp((it.until-time)/(it.until-it.born<10320?100:320));
          drawHeart(pos.x,pos.y,size,!front);ctx.restore();
        }
      }
      ring(false);stickers(false);
      avatar(138-42*pulse);
      ring(true);stickers(true);
      if(u>120&&u<800&&!reduced){
        const f=(u-120)/680;
        ctx.save();ctx.globalAlpha=1-f;ctx.strokeStyle='white';ctx.lineWidth=4;
        ctx.beginPath();ctx.arc(180,138,55+57*f,0,tau);ctx.stroke();
        for(let j=0;j<16;j++){
          const a=j*tau/16,r=64+f*(46+j%3*6),x=180+r*Math.cos(a),y=138+r*Math.sin(a)*.85;
          ctx.fillStyle=j%2?'white':'#151515';
          if(j%5===0)drawHeart(x,y,18);else star(x,y,5+j%4);
        }
        ctx.restore();
      }
      const visible=time-last<1300;
      if(badge.hidden===visible)badge.hidden=!visible;
      if(visible){
        badge.style.opacity=clamp((1300-time+last)/300);
        if(reduced)badge.textContent='×'+count;
        const p=clamp((time-last)/340);
        const roll=reduced?0:(count%2?-1:1)*.14*Math.sin(p*tau)*(1-p);
        badge.style.transform='rotate('+roll+'rad) scale('+(1+Math.max(0,pulse)*1.4)+')';
      }
      if(root.dataset.count!==String(count))root.dataset.count=count;
    }
    function tick(now){
      if(dead)return;
      const elapsed=prev?Math.min(90,now-prev)*tempo:0;
      prev=now;time+=elapsed;
      if(auto&&time-start>=10180){start=time;items=[];count=0;last=burst=-Infinity}
      if(auto&&count<35&&time-start>=280+count*209)send();
      angle+=elapsed*tau/3200*(count>=30?1.14:1);
      items=items.filter(it=>it.until>time);
      draw();frame=requestAnimationFrame(tick);
    }
    if(reduced){
      items=[0,1,2].map((icon,slot)=>({icon,slot,number:slot+1,born:-900,until:9900}));
      count=3;last=0;draw();

    }else frame=requestAnimationFrame(tick);
    return {destroy(){dead=true;cancelAnimationFrame(frame)}};
  }
  return {mount};
})();
