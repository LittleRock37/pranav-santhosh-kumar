/* A journey through space in seven scenes. One canvas, normal page scroll. */
{
const $=i=>document.getElementById(i),root=document.documentElement,P=window.PROJECTS,N=P.length;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),span=(x,a,b)=>clamp((x-a)/(b-a));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const OAT=0xf1eedb,BLUE=0x9a9a9f,PINK=0x0b0b0c,INK=0x02060f;
let gl=null;try{const c=document.createElement('canvas');gl=c.getContext('webgl2')||c.getContext('webgl')}catch{}
const flat=calm||!gl||!window.THREE;if(flat)root.classList.add('flat');
let seed=7;const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)};

/* one picture for each project, all in the same style */
const CV=P.map(p=>'img/w-'+p.k+'.jpg');

/* ---------- text that decodes itself behind a moving block ---------- */
const cut=window.Intl&&Intl.Segmenter?new Intl.Segmenter(TX.lang,{granularity:'grapheme'}):null;
const scramble=(el,txt,ms=600)=>{const g=cut?[...cut.segment(txt)].map(x=>x.segment):[...txt],t0=performance.now(),id=el._s=(el._s||0)+1;const f=t=>{if(el._s!==id)return;const q=clamp((t-t0)/ms),n=Math.floor(q*(g.length+5)),a=Math.max(0,n-5);if(q>=1){el.textContent=txt;return}el.replaceChildren(g.slice(0,a).join(''));const m=document.createElement('span');m.className='scm';const i=document.createElement('span');i.textContent=g.slice(a,n).join('');m.append(i);const r=document.createElement('span');r.style.opacity=0;r.textContent=g.slice(n).join('');el.append(m,r);requestAnimationFrame(f)};requestAnimationFrame(f)};

/* ---------- page parts built from the project data ---------- */
let len=null;const go=y=>len?len.scrollTo(y,{duration:1.8}):scrollTo({top:y,behavior:calm?'auto':'smooth'});
document.querySelectorAll('#fit [data-k]').forEach(b=>{const i=P.findIndex(p=>p.k===b.dataset.k);if(i<0){b.remove();return}b.textContent=P[i].t;b.onclick=()=>openCase(i)});
const card=(p,i,src)=>{const b=document.createElement('button');b.type='button';const im=new Image();im.src=src;im.alt='';im.loading='lazy';const t=document.createElement('b');t.textContent=p.t;const s=document.createElement('span');s.textContent=p.s;b.append(im,t,s);b.onclick=()=>openCase(i);return b};
let at=0,covers=[];const D=$('case'),IX=$('index'),LG=$('lang');
const el=(q,t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;q.append(e);return e};
const show=i=>{at=i;const p=P[i],b=$('cb');$('ci').src=covers[i];$('ct').textContent=p.t;$('cs').textContent=p.s;b.replaceChildren();for(const [h,x] of p.d){const s=el(b,'section');el(s,'h3',h);if(Array.isArray(x)){const u=el(s,'ul');x.forEach(l=>el(u,'li',l))}else el(s,'p',x)}
 if(p.img.length){const s=el(b,'section'),g=el(s,'div','','pf');for(const [f,t] of p.img){const u=el(g,'figure'),a=el(u,'img');a.src='img/'+f;a.alt=t;el(u,'figcaption',t)}}
 if(p.k==='sport'){const s=el(b,'section');el(s,'h3',TX.site);const q=el(s,'p'),a=el(q,'a',TX.go);a.href='https://claude.ai/artifact/PuM6EaPPH8ym6MnBgcx7FK'}
 const s=el(b,'section','','sk');el(s,'h3',TX.skills);el(s,'p',p.skills);D.scrollTop=0};
const openCase=i=>{show(i);if(!D.open)D.showModal();len?.stop()};
$('cn').onclick=()=>show((at+1)%N);$('ib').onclick=()=>openIndex();document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('lc').onclick=()=>{LG.showModal();len?.stop()};for(const d of[D,IX,LG]){d.setAttribute('data-lenis-prevent','');d.addEventListener('close',()=>{if(!D.open&&!IX.open&&!LG.open)len?.start()})}
const stage=document.querySelector('.stage'),La=$('la'),Lb=$('lb'),Cv=$('cov');
const A=P.map((p,i)=>{const l=el(La,'li','0%');l.dataset.t=String(i+1).padStart(2,'0')+' / '+P.length;return l}),B=P.map((p,i)=>{const l=el(Lb,'li'),b=el(l,'button','0%');b.type='button';b.setAttribute('aria-label',TX.open+': '+p.t);b.onclick=()=>openCase(i);l.dataset.t=p.t;return l});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const t=$(a.getAttribute('href').slice(1));let y=t.getBoundingClientRect().top+scrollY;if('work' in a.dataset)y=flat?$('grid').offsetTop:innerHeight*1.75;else if(!flat&&t.id==='about')y+=innerHeight*.35;else if(!flat&&t.id==='experience')y+=innerHeight*.2;go(y)});
/* headings decode when they arrive */
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);scramble(e.target,e.target._t,700)}}),{threshold:.6});document.querySelectorAll('.scr').forEach(h=>{h._t=h.textContent;io.observe(h)})}

/* ---------- loading with real progress ---------- */
const files=[...CV,...(flat?[]:['img/earth.jpg','img/clouds.jpg','img/pranav.jpg','img/mars.jpg','img/carina.jpg'])];
const got={};let done=0,shown=0;
const load=async f=>{try{const r=await fetch(f);if(!r.ok)throw 0;const u=URL.createObjectURL(await r.blob()),i=new Image();i.src=u;await i.decode();got[f]=i}catch{await new Promise(z=>{const i=new Image();i.onload=()=>{got[f]=i;z()};i.onerror=z;i.src=f})}done++};
const ready=Promise.race([Promise.all(files.map(load)),new Promise(z=>setTimeout(z,20000))]).then(()=>{covers=CV.map(f=>got[f]?got[f].src:f);const cs=CV.map(f=>got[f]);P.forEach((p,i)=>{row(p,i,covers[i]);if(!flat){const b=el(Cv,'button');b.type='button';b.tabIndex=-1;const im=el(b,'img');im.src=covers[i];im.alt=p.t;el(b,'span',TX.open);b.onclick=()=>openCase(i)}});return cs});
/* the index: large names on a curve. The chosen one shows its pictures one after the other */
const G=$('ig'),PV=el(IX,'div','','pv'),PB=el(PV,'div'),PC=el(PV,'p'),rows=[],hov=matchMedia('(hover:hover) and (pointer:fine)').matches;PV.setAttribute('aria-hidden','true');let cur=-1,step=0,tick=0,ix=0,iy=0,px1=0,py1=0;
const row=(p,i,src)=>{const b=el(G,'button','','rw');b.type='button';el(b,'i',String(i+1).padStart(2,'0'));const t=el(b,'span','','rt');el(t,'b',p.t);const w=el(b,'span','','rs');w.setAttribute('aria-hidden','true');for(let k=0;k<Math.min(5,p.img.length+1);k++)el(w,'u');b.onclick=()=>openCase(i);b.onfocus=()=>pick(i);if(hov)b.onpointerenter=()=>pick(i);b.style.setProperty('--n',i);rows[i]={b,w,s:p.s,all:[src,...p.img.map(x=>'img/'+x[0])]}};
const slide=()=>{const o=rows[cur];if(!o)return;const n=o.all.length,box=PB,k=step%n,m=el(box,'img');m.alt='';m.src=o.all[k];m.decode().catch(()=>{}).then(()=>{if(!m.isConnected)return;m.classList.add('in');const L=[...box.children];L.slice(0,Math.max(0,L.indexOf(m)-1)).forEach(x=>x.remove())});new Image().src=o.all[(k+1)%n];const u=o.w.children;for(let j=0;j<u.length;j++)u[j].className=j===Math.min(u.length-1,k)?'now':''};
const pick=i=>{if(i===cur)return;rows[cur]?.b.classList.remove('sel');cur=i;step=0;const o=rows[i];o.b.classList.add('sel');PC.textContent=o.s;slide();clearInterval(tick);if(!calm)tick=setInterval(()=>{if(IX.open&&!document.hidden){step++;slide()}},1150);PV.classList.add('on')};
const curve=()=>{if(!IX.open)return;const h=innerHeight,w=innerWidth;let best=-1,bd=1e9;for(const [i,o] of rows.entries()){const q=o.b.getBoundingClientRect(),d=(q.top+q.height/2-(hov?h*.5:PC.getBoundingClientRect().bottom+8+q.height/2))/h;o.b.style.setProperty('--cx',(Math.min(1,d*d*2.6)*w*(w>860?.13:.07)).toFixed(1)+'px');if(Math.abs(d)<bd){bd=Math.abs(d);best=i}}if(!hov&&best>=0)pick(best);if(hov){ix+=(px1-ix)*.14;iy+=(py1-iy)*.14;const pw=PV.offsetWidth,ph=PV.offsetHeight,sw=(ix/w-.5)*w*.14,x=root.dir==='rtl'?w*.08+sw:w*.92-pw+sw,y=Math.max(12,Math.min(h-ph-12,iy-ph/2));PV.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${Math.max(-7,Math.min(7,(px1-ix)*.03)).toFixed(2)}deg)`}requestAnimationFrame(curve)};
IX.addEventListener('pointermove',e=>{px1=e.clientX;py1=e.clientY},{passive:true});if(hov)G.addEventListener('pointerleave',()=>PV.classList.remove('on'));IX.addEventListener('close',()=>{clearInterval(tick);rows[cur]?.b.classList.remove('sel');cur=-1;PV.classList.remove('on');PB.replaceChildren()});
const openIndex=()=>{IX.showModal();len?.stop();IX.scrollTop=0;px1=ix=innerWidth*.8;py1=iy=innerHeight*.5;IX.classList.remove('up');void IX.offsetWidth;IX.classList.add('up');requestAnimationFrame(curve)};
const fill=()=>{if(!$('grid').firstChild)el($('grid'),'div','','gr');P.forEach((p,i)=>$('grid').firstChild.append(card(p,i,covers[i])))};let dead=false;const giveUp=()=>{if(dead)return;dead=true;root.classList.add('flat');root.style.overflow='';len?.start();fill()};
addEventListener('error',e=>{if(e.error&&!flat&&!(window.__psk&&window.__psk.open))ready.then(giveUp)});
if(flat){ready.then(fill)}
else{
/* ================= 3D ================= */
const T=THREE,cv=$('gl');const R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});R.autoClear=false;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
let W=1,H=1,dpr=Math.min(devicePixelRatio||1,1.75),mob=false;
const small=()=>innerWidth<=860;
/* studio light for the chrome: bright strips around a dark room */
const env=(()=>{const s=new T.Scene();s.background=new T.Color(0x0a0c16);const b=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b(0xffffff,9,5,2,0,7,1);b(0xffffff,6,1.2,8,-7,1,3);b(0xf1eedb,5,1,8,7,0,-2);b(0xee478c,5,9,2.5,0,-6,-3);b(0x3c8fe0,4,4,4,5,3,7);b(0xffffff,3,8,.5,0,2,-8);const g=new T.PMREMGenerator(R),t=g.fromScene(s,.03).texture;g.dispose();return t})();
const chrome=new T.MeshStandardMaterial({color:0xb9bccb,metalness:1,roughness:.07,envMap:env,envMapIntensity:1.25});

/* --- scene 1: orbits that become a vortex --- */
const V=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,200);const sun=new T.DirectionalLight(0xffffff,2.2);sun.position.set(4,6,8);V.add(sun,new T.AmbientLight(0xffffff,.5));
const RB=small()?20:24,SEG=110,aA=[],aP=[],aQ=[],idx=[],lA=[],lP=[],lQ=[];
for(let k=0;k<RB;k++){const P4=[(k+rnd(.1,.9))/RB,rnd(0,6.28),rnd(1.2,4),rnd(.17,.44)],Q=[rnd(-.95,.95),rnd(-1,1),rnd(.045,.12),rnd(-1.2,1.2)],base=k*(SEG+1)*2;
 for(let j=0;j<=SEG;j++){for(const e of[-1,1]){aA.push(j/SEG,e);aP.push(...P4);aQ.push(...Q)}if(j<SEG){const i=base+j*2;idx.push(i,i+1,i+2,i+1,i+3,i+2)}}
 const L=(j,e)=>{lA.push(j/SEG,e);lP.push(...P4);lQ.push(...Q)};for(let j=0;j<SEG;j++)for(const e of[-1,1]){L(j,e);L(j+1,e)}for(const j of[0,SEG]){L(j,-1);L(j,1)}}
const at3=(g,n,a,c)=>g.setAttribute(n,new T.Float32BufferAttribute(a,c));
const U={uF:{value:0},uT:{value:0},uW:{value:0},uFill:{value:0},uDraw:{value:0},uA:{value:null},uB:{value:null},uM:{value:0},uC:{value:new T.Color(BLUE)},uO:{value:1},uOut:{value:0}};
const vs=`attribute vec2 aA;attribute vec4 aP,aQ;uniform float uF,uT,uW,uOut;varying float vS,vR,vL,vE;varying vec3 vN;
mat3 tilt(vec2 a){float x=cos(a.x),y=sin(a.x),z=cos(a.y),w=sin(a.y);return mat3(z,0.,-w,0.,1.,0.,w,0.,z)*mat3(1.,0.,0.,0.,x,y,0.,-y,x);}
void main(){float b=aP.w,life=fract(aP.x+uF*b*(.9+.2*fract(aP.x*7.3))),go=life*5.3/b,a=aP.y+go+aP.z*(aA.x-1.);float r=11.*exp(-life*5.3+b*aP.z*(1.-aA.x))*exp(uOut*2.4);
vec2 d=vec2(cos(a),-sin(a));float q=aQ.w+aA.x*1.5+uT*.12;vec3 w=vec3(d*cos(q),sin(q))*r*aQ.z*uW;vec3 p=vec3(d*r,0.)+w*aA.y;float far=smoothstep(0.,7.,r);mat3 m=tilt(aQ.xy*(1.+.12*sin(uT*.2+aP.y)));p=m*p;p.z+=mix(-3.2,1.2,far);p.xy+=vec2(sin(uT*.23),cos(uT*.19))*.28*(1.-far)+vec2(cos(aP.y*3.),sin(aP.y*5.))*.09*r;
vN=normalize(m*vec3(-d*sin(q),cos(q)));vS=aA.x;vR=fract(aP.x*13.7);vE=aA.y*.5+.5;vL=smoothstep(0.,.07,life)*(1.-smoothstep(.86,.97,life));vec4 e=modelViewMatrix*vec4(p,1.);vL*=smoothstep(1.2,3.5,-e.z);gl_Position=projectionMatrix*e;}`;
const rg=new T.BufferGeometry();at3(rg,'position',new Array(aA.length/2*3).fill(0),3);at3(rg,'aA',aA,2);at3(rg,'aP',aP,4);at3(rg,'aQ',aQ,4);rg.setIndex(idx);
const ribbons=new T.Mesh(rg,new T.ShaderMaterial({uniforms:U,side:2,transparent:true,vertexShader:vs,fragmentShader:`uniform sampler2D uA,uB;uniform float uM,uFill,uO;varying float vS,vR,vL,vE;varying vec3 vN;void main(){if(vS>uFill*1.3-vR*.3)discard;vec2 q=vec2(fract(vS*.55+vR),mix(.15,.85,vE));vec3 c=mix(texture2D(uA,q).rgb,texture2D(uB,q).rgb,uM);float l=.7+.42*abs(dot(vN,normalize(vec3(.4,.7,.6))));gl_FragColor=vec4(c*l,uO*vL*smoothstep(0.,.03,vS)*smoothstep(1.,.97,vS));}`}));ribbons.frustumCulled=false;
const lg=new T.BufferGeometry();at3(lg,'position',new Array(lA.length/2*3).fill(0),3);at3(lg,'aA',lA,2);at3(lg,'aP',lP,4);at3(lg,'aQ',lQ,4);
const lines=new T.LineSegments(lg,new T.ShaderMaterial({uniforms:U,transparent:true,vertexShader:vs,fragmentShader:`uniform vec3 uC;uniform float uDraw,uO;varying float vS,vR,vL,vE;varying vec3 vN;void main(){if(vS>uDraw*1.7-vR*.7)discard;gl_FragColor=vec4(uC,uO*vL*(.45+.5*vR));}`}));lines.frustumCulled=false;V.add(ribbons,lines);
/* stars */
const stars=(n,r0,r1,s)=>{const a=[],c=[];for(let i=0;i<n;i++){const v=new T.Vector3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize().multiplyScalar(rnd(r0,r1));a.push(v.x,v.y,v.z);const q=rnd(.45,1);c.push(q,q,rnd(.8,1)*q)}const g=new T.BufferGeometry();at3(g,'position',a,3);at3(g,'color',c,3);return new T.Points(g,new T.PointsMaterial({size:s,vertexColors:true,transparent:true,opacity:0,sizeAttenuation:true,depthWrite:false}))};
const st=stars(2600,18,90,.16);V.add(st);
/* the bar that marks the active project; later it splits and flies away */
const barM=new T.MeshBasicMaterial({color:PINK,transparent:true,toneMapped:false}),barD=new T.MeshBasicMaterial({color:0x2c2c30,transparent:true,toneMapped:false}),bg=new T.BoxGeometry(1,1,1),bars=[-1,1].map(s=>{const m=new T.Mesh(bg,[barM,barM,barD,barD,barM,barM]);m.userData.s=s;V.add(m);return m});
/* outlines that drift by while the bars leave */
const wf=(()=>{const a=[],box=(x,y,z,w,h)=>{const p=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];for(let i=0;i<4;i++){const q=p[i],r=p[(i+1)%4];a.push(q[0],q[1],z,r[0],r[1],z)}};for(let i=0;i<46;i++){const x=rnd(-15,13),y=rnd(-16,14),z=rnd(-7,-1),w=rnd(1,2.4);box(x,y,z,w,w*.56);if(rnd()>.5)box(x+w+.2,y,z,w*.6,w*.56)}const g=new T.BufferGeometry();at3(g,'position',a,3);const m=new T.LineBasicMaterial({color:0x77777c,transparent:true,opacity:0,toneMapped:false}),o=new T.Group();o.add(new T.LineSegments(g,m));for(const [x,y,z,r] of[[-4,1,-2,1.6],[5,-5,-3,2.3],[2,7,-4,1.8]]){const s=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(r,3)),m);s.position.set(x,y,z);o.add(s)}o.userData.m=m;V.add(o);return o})();
/* one small 3D object for each project */
const sp=(r,n=40)=>new T.SphereGeometry(r,n,n),to=(r,t)=>new T.TorusGeometry(r,t,20,72);const objs=P.map(()=>[0,1].map(()=>{const g=new T.Group();g.visible=false;V.add(g);return g}));
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,skin=(f,colour)=>new Promise(z=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);if(colour)t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;R.initTexture(t);z(t)};i.onerror=()=>z(null);i.src=f});
const real3d=async i=>{const q=await(await fetch('obj/'+P[i].k+'.json')).json(),g=new T.Group();for(const e of q){const [map,nrm,arm]=await Promise.all([e.map&&skin(e.map,1),e.nrm&&skin(e.nrm),e.arm&&skin(e.arm)]);const p=Float32Array.from(new Int16Array(bytes(e.p)),v=>v/32767),b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(p,3));b.setAttribute('normal',new T.BufferAttribute(Float32Array.from(new Int8Array(bytes(e.n)),v=>v/127),3));b.setAttribute('uv',new T.Float16BufferAttribute(new Uint16Array(bytes(e.u)),2));b.setIndex(new T.BufferAttribute(e.w?new Uint32Array(bytes(e.f)):new Uint16Array(bytes(e.f)),1));
 const m=new T.MeshStandardMaterial({map:map||null,normalMap:nrm||null,roughnessMap:arm||null,metalnessMap:arm||null,metalness:arm?1:0,roughness:arm?1:.6,envMap:env,envMapIntensity:1.15});if(e.a==='BLEND'){m.transparent=true;m.depthWrite=false}if(e.a==='MASK')m.alphaTest=.5;g.add(new T.Mesh(b,m))}objs[i][0].add(g);objs[i][1].add(g.clone())};
const reals=(async()=>{for(let i=0;i<N;i+=4)await Promise.all([0,1,2,3].map(j=>i+j<N?real3d(i+j).catch(e=>console.warn(P[i+j].k,e)):0))})();

/* --- scene 2: Earth --- */
const E=new T.Scene(),ec=new T.PerspectiveCamera(38,1,.1,300);const tex=(im,c=true)=>{const t=new T.Texture(im);if(c)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
const EU={uD:{value:null},uK:{value:null},uT:{value:0},uG:{value:1}},earth=new T.Mesh(new T.SphereGeometry(6,128,96),new T.ShaderMaterial({uniforms:EU,vertexShader:`varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform sampler2D uD,uK;uniform float uT,uG;varying vec2 vU;varying vec3 vN,vP;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP),l=normalize(vec3(-.55,.62,.62));float d=dot(n,l),li=smoothstep(-.12,.9,d);vec3 c=texture2D(uD,vU).rgb;c=pow(c,vec3(.95))*1.1;float k=texture2D(uK,vec2(fract(vU.x+uT*.0015),vU.y)).r;float ks=texture2D(uK,vec2(fract(vU.x+uT*.0015+.003),vU.y-.003)).r;c*=1.-ks*.35;c=mix(c,vec3(.86,.89,.94),k*.7);float sp=pow(max(dot(reflect(-l,n),v),0.),24.)*step(c.r+.03,c.b)*.5;c=c*(li*1.15+.015)+sp*li;float f=pow(1.-max(dot(n,v),0.),2.6);c+=vec3(.25,.55,1.)*f*(li*1.3+.06);float y=dot(c,vec3(.3,.59,.11));y=smoothstep(.02,.95,y);c=mix(vec3(.045,.038,.034),vec3(.98,.9,.78),y);float ed=pow(1.-max(dot(n,v),0.),5.);c=mix(c*uG,vec3(1.),ed*.9*step(.6,uG+.0)*uG);gl_FragColor=vec4(c,1.);}`}));
const air=new T.Mesh(new T.SphereGeometry(6.32,96,64),new T.ShaderMaterial({side:1,transparent:true,blending:2,depthWrite:false,vertexShader:`varying vec3 vN,vP;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vN,vP;void main(){vec3 v=normalize(cameraPosition-vP);float f=pow(clamp(dot(-vN,v)*2.6,0.,1.),2.2),l=smoothstep(-.35,.8,dot(vN,normalize(vec3(-.55,.62,.62))));gl_FragColor=vec4(.38,.7,1.,clamp(f*l*1.1,0.,1.));}`}));
const es=stars(2400,40,140,.3);es.material.opacity=1;const eg=new T.Group();eg.add(earth);E.add(eg);

/* --- scene 3: chrome tubes and spheres --- */
const F=new T.Scene(),fc=new T.PerspectiveCamera(50,1,.05,200);const fl=new T.DirectionalLight(0xffffff,1.5);fl.position.set(3,8,5);F.add(fl);
const end=new T.Vector3(0,0,-30);
for(let k=0;k<13;k++){const z0=8-k*2.9,p=[];const n=9,rx=rnd(2,3.6),ry=rnd(1.7,2.9);for(let i=0;i<n;i++){const a=i/n*Math.PI*2*(k%3==0?2:1);p.push(new T.Vector3(Math.cos(a)*rx+rnd(-1.1,1.1),Math.sin(a)*ry+rnd(-1,1),z0+rnd(-2.6,2.6)))}F.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,true,'catmullrom',.75),small()?170:260,rnd(.09,.2),14,true),chrome))}
const balls=[];for(let i=0;i<34;i++){const a=rnd(0,6.28),r=rnd(2,5),b=new T.Mesh(sp(rnd()>.75?rnd(.5,.95):rnd(.1,.36),36),chrome);b.position.set(Math.cos(a)*r,Math.sin(a)*r*.75,rnd(-27,9));b.userData=[b.position.y,rnd(0,6)];F.add(b);balls.push(b)}
/* clear spheres with a picture inside; the picture always faces the visitor */
const glass=new T.MeshStandardMaterial({color:0xffffff,metalness:0,roughness:0,envMap:env,envMapIntensity:1.6,transparent:true,opacity:.2,depthWrite:false});
const pics=[],pic=(x,y,z,r)=>{const g=new T.Group(),m=new T.Mesh(new T.CircleGeometry(r*.93,72),new T.MeshBasicMaterial({color:0x111522,toneMapped:false}));const s=new T.Mesh(sp(r,56),glass),q=new T.Mesh(to(r*.97,.045),chrome);g.add(m,q);F.add(g,s);g.position.set(x,y,z);s.position.copy(g.position);pics.push([g,m,s,y])};
pic(-1.7,.35,3.2,1.25);pic(1.8,-.4,-4,1.3);pic(-1.8,.5,-11.5,1.35);pic(1.7,.2,-18.5,1.3);
const gate=new T.Mesh(sp(3.2,72),new T.MeshStandardMaterial({color:0x05070e,metalness:.6,roughness:.08,envMap:env,envMapIntensity:.55})),gs=stars(700,3.21,3.23,.035);gs.material.opacity=1;gate.position.copy(end);gs.position.copy(end);F.add(gate,gs);
const path=new T.CatmullRomCurve3([[0,.2,16],[.3,.1,9],[1.1,0,6.8],[.2,.1,1.5],[-1.1,.1,-.4],[0,0,-6],[1.1,0,-7.9],[0,.1,-13],[-1.1,.1,-14.9],[0,0,-20],[0,0,-26.6]].map(p=>new T.Vector3(...p)),false,'catmullrom',.5);
const crop=im=>{const c=document.createElement('canvas');c.width=c.height=768;const x=c.getContext('2d'),s=Math.max(768/im.width,768/im.height);x.fillStyle='#fff';x.fillRect(0,0,768,768);x.drawImage(im,(768-im.width*s)/2,Math.min(0,(768-im.height*s)*.2),im.width*s,im.height*s);return tex(c)};

/* ---------- layout ---------- */
const X={top:$('top'),about:$('about'),exp:$('experience'),fl:$('flight'),con:$('contact')};let vh8=1;const bigE=document.querySelector('.big');
const size=()=>{W=root.clientWidth;H=cv.clientHeight||innerHeight;stage.style.height=H+'px';mob=W<=860;R.setPixelRatio(dpr);R.setSize(W,H,false);for(const c of[cam,ec,fc]){c.aspect=W/H;c.updateProjectionMatrix()}vh8=2*Math.tan(Math.PI/8)*(mob?13:10)};addEventListener('resize',size);size();
const pinkRows=[...$('pink').children];pinkRows.forEach(b=>b.textContent='PRANAV PRANAV PRANAV');
const caps=[...document.querySelectorAll('.cap p')],marsI=$('mars').firstElementChild,carI=$('carina').firstElementChild,hello=document.querySelector('.hello'),cue=document.querySelector('.cue');
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1},{passive:true});
const blank=new T.DataTexture(new Uint8Array([238,71,140,255]),1,1);blank.needsUpdate=true;let warm=false,t0=0,texs=null,open=0,vel=0,lastY=scrollY,pct=-1,act=-1,slow=0,last=0,spin=0;
const css=(e,k,v)=>{const c=e._c||(e._c={});if(c[k]!==v){c[k]=v;e.style[k]=v}};
ready.then(cs=>{texs=cs.map(c=>c?tex(c):blank);U.uA.value=U.uB.value=texs[0];if(got['img/earth.jpg'])EU.uD.value=tex(got['img/earth.jpg'],false);if(got['img/clouds.jpg']){EU.uK.value=tex(got['img/clouds.jpg'],false);EU.uK.value.wrapS=T.RepeatWrapping}
 [['img/pranav.jpg'],['img/w-cesim.jpg'],['img/w-expedition.jpg'],['img/w-datai.jpg']].forEach(([f],i)=>{const im=got[f];if(im){const m=pics[i][1].material;m.map=crop(im);m.color.set(0xffffff);m.needsUpdate=true}});
 /* send everything to the graphics card now, so that nothing stops later */
 texs.forEach(t=>R.initTexture(t));if(EU.uD.value)R.initTexture(EU.uD.value);if(EU.uK.value)R.initTexture(EU.uK.value);return(async()=>{const tick=()=>new Promise(z=>requestAnimationFrame(z));for(const [sc,c] of[[V,cam],[E,ec],[F,fc]]){const back=[];sc.traverse(o=>{back.push([o,o.frustumCulled,o.visible]);o.frustumCulled=false;o.visible=true});R.setViewport(0,0,2,2);R.clear();R.render(sc,c);R.setViewport(0,0,W,H);back.forEach(([o,f,v])=>{o.frustumCulled=f;o.visible=v});R.clear();await tick()}await Promise.race([reals,new Promise(z=>setTimeout(z,9000))]);warm=true})()}).catch(e=>{console.warn(e);giveUp()});
if(window.Lenis&&matchMedia('(pointer:fine)').matches)len=new Lenis({lerp:.09,wheelMultiplier:.9});len?.stop();root.style.overflow='hidden';try{history.scrollRestoration='manual'}catch{}scrollTo(0,0);

/* curved lists on both sides of the vortex */
let orb=Math.PI*2,born=0,px0=0;
const arcs=(p,lead)=>{const gap=mob?27:32,ry=H*.62,rx=Math.min(W*.31,H*.62)*(mob?.35:.8),x0=mob?14:W*.105,bh=H/2,k=clamp(orb/2);for(let i=0;i<N;i++){const d=i-p,y0=d*gap+lead*H*.5,th=Math.asin(clamp(y0/ry,-1,1)),an=th+orb,cx=mix(x0+rx,W/2,k),R1=cx-x0,y=orb>.001?ry*Math.sin(an):y0,x=cx-R1*Math.cos(orb>.001?an:th);
 const one=mob&&act>=0;
 const put=(l,sg,yy,on,seen)=>{const sh=seen&&yy>-bh+(orb>.001?-20:66)&&yy<bh-(orb>.001?-20:px0<.45?104:54)&&(one?on:!(mob&&yy>-H*.17&&yy<H*.15));css(l,'visibility',sh?'visible':'hidden');if(sh)l.style.transform=one?(sg>0?`translate(${x0}px,0)`:`translate(${-W*.22}px,${W*.158+24}px)`):`translate(${sg*x}px,${yy}px)`;if(l._on!==on){l._on=on;l.classList.toggle('on',on)}};
 const on=act>=0&&Math.abs(d)<.5&&lead===0;put(A[i],1,y,on,open||i<born);
 if(orb>.001)put(B[N-1-i],-1,-y,false,open||i<born);else put(B[i],-1,y,on,true)}};
const pr=e=>{const r=e.getBoundingClientRect();return[-r.top/(r.height-H),r.top,r.bottom]};
const q3=new T.Vector3(),q4=new T.Vector3();
cv.addEventListener('webglcontextlost',giveUp);const frame=now=>{if(dead)return;requestAnimationFrame(frame);len?.raf(now);const t=now/1000,dt=Math.min(.1,(now-last)/1000||.016);
 /* if a device is slow, lower the sharpness a little instead of the speed */
 if(open&&last){slow=slow*.95+(now-last>26?1:0)*.05;if(slow>.6&&dpr>.8){dpr=Math.max(.8,dpr-.25);slow=0;R.setPixelRatio(dpr);R.setSize(W,H,false)}}last=now;
 /* phone browsers change the screen height while scrolling, often without telling the page */
 if(Math.abs(cv.clientHeight-H)>1||root.clientWidth!==W)size();
 const y=scrollY;vel=vel*.9+(y-lastY)*.1;lastY=y;sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
 /* loading */
 if(!t0)t0=now;const age=now-t0,real=warm?1:done/files.length*.9;shown+=(Math.min(real,clamp((age-500)/3600))-shown)*.09;const pc=Math.min(100,Math.round(shown*101));
 if(!open){born=Math.max(0,Math.floor((age-450)/60));U.uDraw.value=ease(clamp((age-350)/2600));orb=mix(Math.PI*2,1.1,ease(clamp(shown)));if(pc!==pct){pct=pc;for(let i=0;i<N;i++){const v=i?clamp(pc-i+1,0,100)+'%':TX.load;A[i].textContent=v;B[N-1-i].firstChild.textContent=v}}if(warm&&pc>=100){open=now;root.classList.add('go');root.style.overflow='';len?.start();for(let i=0;i<N;i++)setTimeout(()=>{scramble(A[i],A[i].dataset.t,560);scramble(B[i].firstChild,B[i].dataset.t,680)},520+i*50)}}
 else if(orb>0){orb=1.1*(1-ease(clamp((now-open)/1500)));if(orb<.0015)orb=0}
 const oq=open?ease(clamp((now-open)/1500)):0;
 const [tp,,tb]=pr(X.top),total=X.top.offsetHeight-H,px=Math.max(0,tp)*total/H; /* screens scrolled inside the stage */
 const s0=ease(span(px,.05,1.1)),work=clamp((px-1.55)/((total/H-2.75)/(N-1)),0,N-1),leave=span(px,total/H-1.1,total/H),inWork=px>1.25;
 {const c=cv.getBoundingClientRect(),g=stage.getBoundingClientRect(),o=tp>=0&&tb>H+1?Math.round(c.top+c.height/2-g.top-g.height/2):0,v=Math.abs(o)<160?o+'px':'0px';for(const e of[La,Lb,Cv]){css(e,'top',v);css(e,'bottom',v==='0px'?'0px':-o+'px')}}
 let clear=true;const wipe=()=>{if(clear){R.clear();clear=false}};
 if(tb>-H*.4&&y<total+H*1.4){
  const dark=span(px,.55,1.05);if(stage._d!==dark>.5){stage._d=dark>.5;stage.classList.toggle('dk',stage._d)}
  U.uT.value=t;spin+=dt*mix(.4,.3,s0)+vel*.0004;U.uF.value=spin;U.uW.value=mix(oq*.6,1,s0);U.uFill.value=span(px,.7,1.7);U.uOut.value=leave*leave;U.uO.value=1-span(leave,.35,.9);
  if(texs){const a=Math.floor(work),b=Math.min(N-1,a+1);U.uA.value=texs[a];U.uB.value=texs[b];U.uM.value=ease(span(work-a,.3,.7))}
  cam.position.set(sx*.7,-sy*.5,mix(mob?16:12.5,mob?13:10,s0));cam.lookAt(0,0,0);
  st.visible=false;css($('oat'),'opacity',(mix(0,1,span(leave,0,.35))*(1-span(X.about.getBoundingClientRect().top,-H*.2,-H*1.2))).toFixed(2));
  /* bars */
  const bw=vh8*W/H,iw=(mob?W*.56:Math.min(W*.27,H*.52))/H*vh8,bh=32/H*vh8,bi=ease(span(px,1.2,1.6)),L=ease(leave);
  const go=ease(span(px,total/H-1.1,total/H+.45)),arc=Math.sin(Math.PI*go);
  for(const m of bars){const e=m.userData.s,w0=(bw-iw)/2+.5;m.visible=bi>0&&go<1;m.scale.set(Math.max(.001,mix(w0*bi,bw*1.5,go)),bh*(1+go*1.1),mix(.02,.55,go));m.position.set(e*mix(iw/2+w0-w0*bi/2,0,go),e*go*vh8*.68,.02);m.rotation.set(-e*arc*.45,e*arc*.12,-arc*.13)}
  barM.opacity=barD.opacity=1;
  wf.userData.m.opacity=.32*Math.sin(Math.PI*clamp(leave*1.05));wf.visible=leave>0;wf.position.set(-leave*4+sx*-.4,leave*7-2,0);wf.rotation.z=.04;
  /* objects */
  objs.forEach((pair,i)=>pair.forEach((o,j)=>{const u=(work-i)*.62+.36+j*.3-(1-span(px,1.2,1.7))*.5,v=px>1.15&&u>0&&u<1&&leave<1;o.visible=v;if(!v)return;const rr=(mob?6.2:8.6)*Math.exp(-u*3.6),an=(j?2.5:-.5)+i*.7-u*4.6,near=1-u;o.position.set(Math.cos(an)*rr,Math.sin(an)*rr*.8,mix(-3,mob?4.2:4.6,near*near));o.scale.setScalar(Math.max(.001,(mob?.75:1.05)*(j?.7:1)*Math.pow(near,1.25)*2.05*(1-leave)));o.rotation.set(.35+u*4+Math.sin(t*.7+i)*.2,t*.5+u*5+i,u*2.4)}));
  wipe();R.render(V,cam);
  /* words and covers of the stage */
  css(hello,'opacity',(1-span(px,.25,.7)).toFixed(3));css(hello,'visibility',px>.72?'hidden':'visible');hello.style.transform=`translateY(-50%) scale(${1+s0*.25})`;css(cue,'opacity',(oq*(1-span(px,.1,.4))).toFixed(2));css(cue,'pointerEvents',px>.3?'none':'');cue.lastElementChild.style.pointerEvents=px>.3?'none':'auto';
  act=inWork&&leave<.4?Math.round(work):-1;
  px0=px;arcs(open?mix(7.5,work,ease(span(px,.9,1.5))):7.5,open?-leave*2.4:0);
  [...Cv.children].forEach((b,i)=>{const d=i-work,v=inWork&&Math.abs(d)<1.6;css(b,'visibility',v?'visible':'hidden');if(!v)return;const f=Math.abs(d),e=Math.sign(d)*Math.pow(Math.min(1,f),1.7)*(H*.5-6)+(f>1?Math.sign(d)*(f-1)*H*.4:0),en=ease(span(px,1.25,1.6));b.style.transform=`translate(-50%,-50%) translate(${sx*-8}px,${e+(-leave*H*.9)}px) rotate(${leave*-24}deg) scale(${en*(1-leave*.3)})`;css(b,'zIndex',String(20-Math.round(f*4)));css(b,'opacity',(1-span(leave,.5,.9)).toFixed(2))})}
 /* Earth */
 const ar=X.about.getBoundingClientRect(),er=X.exp.getBoundingClientRect();
 if(ar.top<H*.9&&er.top>-H*.2){const p=clamp((H*.9-ar.top)/(ar.height)),rise=ease(span(p,.16,.5)),z=ease(span(p,.2,.55));ec.position.set(sx*.4,1.5-sy*.25,mix(16,mob?10.5:9.4,z));ec.lookAt(sx*.2,1.5,0);const Y=mix(-12,mob?-.2:.3,rise);eg.position.set(0,Y,0);earth.rotation.set(mix(.55,.3,p),-1.9-p*1.15-t*.006,0);EU.uT.value=t;const br=bigE.getBoundingClientRect();EU.uG.value=mix(1,.3,ease(span(H*1.05-br.top,0,H*.4))*ease(span(br.bottom,-H*.1,H*.35)));es.rotation.y=t*.004+p*.25;es.material.opacity=span(ar.top,H*.9,H*.3);wipe();R.clearDepth();R.render(E,ec)}
 /* Mars slides over */
 const fr=X.fl.getBoundingClientRect();const mu=er.top/H;css($('mars'),'transform',`translateY(${Math.max(0,Math.min(er.top,H*1.5)).toFixed(1)}px)`);css($('mars'),'visibility',mu>1.45||fr.top<-H*1.2?'hidden':'visible');if(mu<=1.45){const m=clamp((H-er.top)/(er.height+H));marsI.style.transform=`translateY(${mix(4,-4,m)}%) scale(${mix(1.25,1.04,m)})`}
 /* chrome flight */
 const fp=clamp(-fr.top/(fr.height-H*1.08)),inF=fr.top<H*1.4&&fr.bottom>-H*.1;css(cv,'zIndex',inF?'7':'3');
 const pk=ease(span(fp,.07,.17));css($('pink'),'clipPath',`circle(${(pk*75).toFixed(1)}vmax at 50% 50%)`);css($('pink'),'visibility',pk>0&&fr.bottom>-H?'visible':'hidden');
 if(inF){/* the camera starts in front of all the chrome and moves back through it, so the tubes sweep in from the edges of the screen */
 const run=(H*1.4-fr.top)/H,back=Math.pow(1-span(run,0,1.75),1.25),turn=Math.pow(1-span(run,0,3.6),1.5)*3.1,off=back*54,grow=ease(clamp(1.25-off/24));gate.visible=gs.visible=grow>.01;gate.scale.setScalar(grow||1);gs.scale.setScalar(grow||1);pinkRows[0].style.transform=`translateX(${-fp*190}vh)`;pinkRows[1].style.transform=`translateX(${-230+fp*190}vh)`;const u=ease(fp)*.35+fp*.65;path.getPointAt(clamp(u),q3);path.getPointAt(clamp(u+.045),q4);const near=span(u,.86,1);q3.z-=off;q4.z-=off;fc.position.copy(q3);fc.position.x+=Math.sin(t*.45)*.13+Math.sin(back*7)*.5;fc.position.y+=Math.cos(t*.38)*.1;fc.position.x+=sx*.25;fc.position.y-=sy*.2;q4.lerp(end,near);if(u>.95)q4.copy(end);fc.lookAt(q4);fc.rotateZ((Math.sin(u*9)*.16+Math.sin(t*.3)*.05)*(1-near)+turn);
  for(const b of balls)b.position.y=b.userData[0]+Math.sin(t*.7+b.userData[1])*.12;pics.forEach(([g,m,s,y0],i)=>{g.position.y=s.position.y=y0+Math.sin(t*.6+i*2)*.1;g.quaternion.copy(fc.quaternion)});gs.rotation.set(t*.03,t*.05,0);wipe();R.clearDepth();R.render(F,fc);
  caps.forEach((c,i)=>{const a=.17+i*.185,o=span(fp,a,a+.03)*(1-span(fp,a+.14,a+.17));css(c,'opacity',o.toFixed(2));c.style.transform=`translateY(${(1-o)*24}px)`})}
 /* the dark sphere opens on the nebula */
 const cr=ease(span(fp,.93,1));css($('carina'),'clipPath',`circle(${(cr*75).toFixed(1)}vmax at 50% 50%)`);css($('carina'),'visibility',cr>0?'visible':'hidden');if(cr>0)carI.style.transform=`translate(${-sx*.8}%,${-sy*.8}%) scale(${mix(1.5,1.08,cr)+Math.sin(t*.1)*.015})`;
 wipe()};
requestAnimationFrame(frame);window.__psk={get open(){return open},get dpr(){return dpr}};
}
}
