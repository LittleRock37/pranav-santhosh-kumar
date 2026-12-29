/* Languages. English is in index.html and data.js; every other language is one file in i18n/. */
{
const root=document.documentElement,ALL=[...document.querySelectorAll('[data-l]')].map(b=>b.dataset.l);
const F={ja:['Noto+Sans+JP:wght@500;700','Noto+Serif+JP:wght@200;300','"Noto Sans JP"','"Noto Serif JP"'],zh:['Noto+Sans+SC:wght@500;700','Noto+Serif+SC:wght@200;300','"Noto Sans SC"','"Noto Serif SC"'],hi:['Noto+Sans+Devanagari:wght@500;700','Noto+Serif+Devanagari:wght@200;300','"Noto Sans Devanagari"','"Noto Serif Devanagari"'],ta:['Noto+Sans+Tamil:wght@500;700','Noto+Serif+Tamil:wght@200;300','"Noto Sans Tamil"','"Noto Serif Tamil"'],ml:['Noto+Sans+Malayalam:wght@500;700','Noto+Serif+Malayalam:wght@200;300','"Noto Sans Malayalam"','"Noto Serif Malayalam"'],ar:['Noto+Sans+Arabic:wght@200;300;500;700','','"Noto Sans Arabic"','"Noto Sans Arabic"']};
const css=h=>new Promise(z=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;l.onload=l.onerror=z;document.head.append(l)});
let l='en';try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||l}catch{}
if(l==='en'){const m=/^lang=(\w+)/.exec(window.name);if(m)l=m[1]}if(!ALL.includes(l))l='en';
const EN=['Loading','Open','Course','Concept','Case','Research','Website','Open the Sport Together website','Skills used'];
window.TX={lang:l,load:EN[0],open:EN[1],year:{},site:EN[6],go:EN[7],skills:EN[8]};
/* choose a language: remember it, then start again from the loading screen */
const LD=document.getElementById('lang');
const pick=c=>{if(c===l){LD.close();return}try{localStorage.setItem('lang',c)}catch{}window.name=c==='en'?'':'lang='+c;scrollTo(0,0);const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');location.replace(u)}else location.reload()};
document.querySelectorAll('[data-l]').forEach(b=>{b.classList.toggle('on',b.dataset.l===l);if(b.dataset.l===l)b.setAttribute('aria-current','true');b.onclick=()=>pick(b.dataset.l)});
document.getElementById('lcode').textContent=l.toUpperCase();
/* fit the very large words of each language into the screen */
window.fitWords=()=>document.querySelectorAll('.ghost').forEach(g=>{g.style.fontSize='';const w=g.parentNode.clientWidth-parseFloat(getComputedStyle(g.parentNode).paddingLeft)*2,r=document.createRange();r.selectNodeContents(g);const x=r.getBoundingClientRect().width;if(x>w)g.style.fontSize=parseFloat(getComputedStyle(g).fontSize)*w/x+'px'});
const start=()=>{root.classList.remove('wait');const s=document.createElement('script');s.src='app.js';document.body.append(s);(document.fonts?.ready||Promise.resolve()).then(fitWords);addEventListener('resize',fitWords)};
(async()=>{if(l!=='en')try{
 const r=await fetch('i18n/'+l+'.json');if(!r.ok)throw r.status;const T=await r.json(),h=T.h,t=x=>T.d[x]||x;
 root.lang=l==='zh'?'zh-Hans':l;if(l==='ar')root.dir='rtl';
 document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=h[e.dataset.i]);document.querySelectorAll('[data-a]').forEach(e=>e.setAttribute('aria-label',h[e.dataset.a]));
 for(const p of window.PROJECTS){p.t=t(p.t);p.s=t(p.s);p.skills=t(p.skills);p.d=p.d.map(([a,b])=>[t(a),Array.isArray(b)?b.map(t):t(b)]);p.img=p.img.map(([f,c])=>[f,t(c)])}
 /* French visitors get the French CV; the English one stays one click away */
 if(l==='fr'){const c=document.querySelectorAll('a[href$="Kumar_CV.pdf"]');c.forEach(e=>e.setAttribute('href','Pranav_Santhosh_Kumar_CV_FR.pdf'));const p=document.createElement('p');p.className='cv2';p.innerHTML='<a href="Pranav_Santhosh_Kumar_CV.pdf" download>Télécharger le CV en anglais</a>';document.querySelector('#contact .links').after(p)}
 window.TX={lang:l,load:h[70],open:h[71],year:{Course:h[72],Concept:h[73],Case:h[74],Research:h[75]},site:h[76],go:h[77],skills:h[78]};
 if(F[l]){const [a,b,x,y]=F[l];await Promise.race([css('https://fonts.googleapis.com/css2?family='+a+(b?'&family='+b:'')+'&display=swap'),new Promise(z=>setTimeout(z,3500))]);root.style.setProperty('--sans','"Inter Tight",'+x+',Arial,sans-serif');root.style.setProperty('--ser',(l==='ar'?'':'Newsreader,')+y+',serif')}
}catch(e){console.warn('language',e);root.lang='en';root.removeAttribute('dir')}start()})();
}
