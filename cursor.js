/* A small chrome planet instead of the arrow. On the first screen its drops fall into the whirlpool. The spiral itself is never changed. */
(()=>{
const root=document.documentElement;if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const cv=document.createElement('canvas'),g=cv.getContext('2d');if(!g)return;cv.id='cur';cv.setAttribute('aria-hidden','true');cv.setAttribute('popover','manual');document.body.append(cv);
const lift=()=>{try{if(cv.matches(':popover-open'))cv.hidePopover();cv.showPopover()}catch{}};
let W,H,D;const size=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D};addEventListener('resize',size);size();
/* the ball is painted once and then only moved */
const S=256,ball=document.createElement('canvas');ball.width=ball.height=S;{const b=ball.getContext('2d'),c=S/2,R=c-6,f=(x0,y0,r0,x1,y1,r1,st)=>{const q=b.createRadialGradient(x0,y0,r0,x1,y1,r1);st.forEach(([o,k])=>q.addColorStop(o,k));b.fillStyle=q;b.fillRect(0,0,S,S)};
 b.beginPath();b.arc(c,c,R,0,7);b.clip();f(c*.85,c*.7,0,c,c,R,[[0,'#2b3040'],[.55,'#0a0b11'],[1,'#000']]);
 f(c,S*1.02,0,c,S*1.02,R*1.05,[[0,'#ff4fb0'],[.45,'#e4007f99'],[1,'#e4007f00']]);
 b.save();b.translate(c,S*.2);b.scale(1,.42);f(0,0,0,0,0,R*.72,[[0,'#fff'],[.5,'#ffffffd0'],[1,'#ffffff00']]);b.restore();
 b.fillStyle='#8fc4ff';b.globalAlpha=.75;b.beginPath();b.ellipse(S*.77,S*.5,S*.035,S*.13,.25,0,7);b.fill();b.globalAlpha=1;
 const e=b.createLinearGradient(0,0,S,S);e.addColorStop(0,'#fff');e.addColorStop(.5,'#8b90a0');e.addColorStop(1,'#fff');b.strokeStyle=e;b.lineWidth=13;b.beginPath();b.arc(c,c,R-4,0,7);b.stroke()}
let x=-99,y=-99,lx=x,ly=y,vx=0,vy=0,on=false,down=0,kind='',word='',r=11,ring=0,disc=0,last=0,slow=0,left=0,dead=false,down0=false;const drops=[];
const add=(px,py,ax,ay,s)=>{if(drops.length>46)drops.shift();drops.push({x:px,y:py,ax,ay,s,a:0,pa:0,pr:0,o:false})};
const over=t=>{const e=t?.closest?.('#cov button,#grid button,a,button,[role=button]');kind=!e?'':e.closest('#cov,#grid')?'open':'link';word=kind==='open'?(window.TX?.open||'Open'):''};
/* the page can also move under a resting mouse, for example while scrolling */
let seen=0;const look=now=>{if(on&&now-seen>90){seen=now;over(document.elementFromPoint(x,y))}};
const stop=()=>{on=false;root.classList.remove('cur')};
addEventListener('pointermove',e=>{if(dead)return;if(e.pointerType!=='mouse'){stop();return}x=e.clientX;y=e.clientY;if(!on){lx=x;ly=y;on=true;root.classList.add('cur');lift()}over(e.target)},{passive:true});
document.addEventListener('mouseleave',stop);addEventListener('blur',stop);
addEventListener('pointerdown',e=>{if(!on||e.pointerType!=='mouse')return;down0=true;for(let i=0;i<9;i++){const a=i/9*6.283+Math.random();add(x,y,Math.cos(a)*210,Math.sin(a)*210,2+Math.random()*3)}},{passive:true});addEventListener('pointerup',()=>down0=false,{passive:true});
new MutationObserver(m=>{if(m.some(k=>k.target.open)&&on)lift()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
const paint=(px,py,s,a,k)=>{g.save();g.translate(px,py);if(k>1.01){g.rotate(a);g.scale(k,1/Math.sqrt(k));g.rotate(-a)}g.drawImage(ball,-s,-s,s*2,s*2);g.restore()};
const frame=now=>{if(dead)return;requestAnimationFrame(frame);look(now);const dt=Math.min(.05,(now-last)/1000||.016),raw=now-last;last=now;
 /* a computer that is too slow gets its normal arrow back */
 if(on&&raw<400&&window.__psk?.open&&!window.__curKeep){slow=slow*.97+(raw>45?.03:0);if(slow>.7){dead=true;stop();cv.remove();return}}
 const hero=scrollY<H*.85&&!document.querySelector('dialog[open]'),e=(a,b,k)=>a+(b-a)*(1-Math.exp(-k*dt));
 const ix=(x-lx)/dt,iy=(y-ly)/dt;vx=e(vx,ix,16);vy=e(vy,iy,16);const sp=Math.hypot(vx,vy);
 /* drops */
 if(on&&sp>120){left+=Math.hypot(x-lx,y-ly);const step=hero?26:60;let n=0;while(left>step&&n++<4){left-=step;const k=Math.random();add(x-(x-lx)*k,y-(y-ly)*k,vx*.16+(Math.random()-.5)*90,vy*.16+(Math.random()-.5)*90,hero?2+Math.random()*4.5:1.5+Math.random()*2)}}lx=x;ly=y;
 g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const cx=W/2,cy=H/2;
 for(let i=drops.length;i--;){const d=drops[i];d.a+=dt;let s=d.s;
  if(hero){const m=Math.min(1,d.a/.7);if(!d.o){d.o=true}d.x+=d.ax*(1-m)*dt;d.y+=d.ay*(1-m)*dt;const qx=d.x-cx,qy=d.y-cy,qr=Math.hypot(qx,qy),qa=Math.atan2(qy,qx)+2.3*m*dt,nr=qr*Math.exp(-1.05*m*dt);d.x=cx+Math.cos(qa)*nr;d.y=cy+Math.sin(qa)*nr;s*=Math.min(1,.25+nr/(H*.42))*Math.min(1,d.a*9);if(nr<10||d.a>5){drops.splice(i,1);continue}}
  else{d.x+=d.ax*dt;d.y+=d.ay*dt;d.ax*=.94;d.ay*=.94;s*=1-d.a/.6;if(d.a>.6){drops.splice(i,1);continue}}
  if(s>.3)paint(d.x,d.y,s,0,1)}
 if(!on)return;
 ring=e(ring,kind==='link'?1:0,14);disc=e(disc,kind==='open'?1:0,12);down=e(down,down0?1:0,22);r=(11+disc*33)*(1-down*.22)*(1-ring*.62);
 if(ring>.02){const R=(12+ring*12)*(1-down*.2);g.globalAlpha=ring;g.lineWidth=5;g.strokeStyle='#000';g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.lineWidth=2.4;g.strokeStyle='#e4007f';g.beginPath();g.arc(x,y,R,0,7);g.stroke();g.globalAlpha=1}
 /* the moon goes behind and in front of the planet */
 const t=now/1000*2.6,ma=(1-disc)*(1-ring),mx=Math.cos(t)*21,my=Math.sin(t)*7,ca=Math.cos(-.45),sa=Math.sin(-.45),moon=()=>{if(ma>.05)paint(x+mx*ca-my*sa,y+mx*sa+my*ca,3.6*ma*(1+Math.sin(t)*.18),0,1)};
 if(Math.sin(t)<0)moon();paint(x,y,r,Math.atan2(vy,vx),1+Math.min(.55,sp/3600)*(1-disc));if(Math.sin(t)>=0)moon();
 if(disc>.5){g.globalAlpha=(disc-.5)*2;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let f=16;const F=()=>g.font=`700 ${f}px "Inter Tight",Arial,sans-serif`;F();while(g.measureText(word).width>66&&f>9){f--;F()}g.fillText(word,x,y+1);g.globalAlpha=1}};
requestAnimationFrame(frame)})();
