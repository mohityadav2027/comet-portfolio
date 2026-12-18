// Future effects: the Comet boot intro (once per visit), the typed hologram tags beside the portrait, and the holographic shine on stat cards
(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---- Typed tags: each line types itself in, then a cursor blinks on the last one
const tags=document.querySelector('.ph-tags');
const typeTags=()=>{if(!tags||reduced)return;const lines=[...tags.children];const full=lines.map(l=>l.innerHTML);lines.forEach(l=>{l.style.visibility='hidden';});
 let li=0;const next=()=>{if(li>=lines.length){const c=document.createElement('i');c.className='cur';lines[lines.length-1].appendChild(c);return;}
  const l=lines[li],txt=l.textContent,html=full[li];let n=0;l.style.visibility='';l.textContent='';
  const step=()=>{n+=2;if(n>=txt.length){l.innerHTML=html;li++;setTimeout(next,120);return;}l.textContent=txt.slice(0,n);setTimeout(step,22);};step();};
 setTimeout(next,500);};

// ---- Boot: a glowing comet draws itself and the profile "loads", then it flies at you and the page opens. Once per visit; click, key or scroll skips it.
let seen=true;try{seen=sessionStorage.getItem('comet-boot')==='1';sessionStorage.setItem('comet-boot','1');}catch(e){seen=true;}
if(!seen&&!reduced&&!location.hash&&document.body){
 const b=document.createElement('div');b.className='boot';b.setAttribute('aria-hidden','true');
 b.innerHTML='<svg viewBox="0 0 60 124"><path class="bp" d="M27 4h6l13 78H14z"/><path class="b8" pathLength="1" d="M30 84a18 18 0 1 1 0 36a18 18 0 1 1 0-36"/></svg><p class="boot-t">Loading <b>MY × Comet</b></p><p class="boot-p"><span>000</span>%</p><i class="boot-bar"></i>';
 document.body.appendChild(b);const pct=b.querySelector('.boot-p span'),t0=performance.now(),dur=1150;let done=false;
 const end=()=>{if(done)return;done=true;b.classList.add('out');['pointerdown','keydown','wheel','touchstart'].forEach(ev=>removeEventListener(ev,end));setTimeout(()=>{b.remove();typeTags();},600);};
 const run=t=>{if(done)return;const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);pct.textContent=String(Math.round(e*100)).padStart(3,'0');b.style.setProperty('--bp',e.toFixed(3));
  if(k<1)requestAnimationFrame(run);else setTimeout(end,260);};
 requestAnimationFrame(run);['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,end,{passive:true}));
 setTimeout(end,3000);
}else typeTags();

// ---- Holographic shine: a light that follows the pointer across each stat card
if(fine&&!reduced){document.querySelectorAll('.win,.pstat').forEach(el=>{el.classList.add('foil');
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--hx',(e.clientX-r.left)+'px');el.style.setProperty('--hy',(e.clientY-r.top)+'px');});});}
})();

// ---- Experience: the spine fills as you scroll, each entry lights up, sweeps a scan line and decodes its title once
(() => {
const list=document.querySelector('.exp-list');if(!list)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,items=[...list.children];
items.forEach(li=>{const sm=li.querySelector('small');if(sm&&!sm.querySelector('.chip')){const parts=sm.textContent.split(' · ');sm.textContent='';parts.forEach(t=>{const c=document.createElement('span');c.className='chip';c.textContent=t;sm.appendChild(c);});}});
const G='ABCDEFGHKMNPRSTUVXYZ';
const decode=el=>{if(!el||reduced)return;const fin=el.textContent;let k=0;const n=fin.length;const step=()=>{k+=Math.max(1,n/18);el.textContent=fin.split('').map((c,i)=>i<k||c===' '?c:G[(Math.random()*G.length)|0]).join('');if(k<n)requestAnimationFrame(step);else el.textContent=fin;};step();};
let q=false;const run=()=>{q=false;const r=list.getBoundingClientRect(),line=innerHeight*.62;
 list.style.setProperty('--ep',Math.max(0,Math.min(1,(line-r.top)/r.height)).toFixed(3));
 items.forEach(li=>{const t=li.getBoundingClientRect().top+28;const on=t<line;if(on&&!li.classList.contains('lit')){li.classList.add('lit','scan');decode(li.querySelector('b'));setTimeout(()=>li.classList.remove('scan'),1200);}else if(!on&&li.classList.contains('lit')&&t>line+40)li.classList.remove('lit');});};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(run);}},{passive:true});addEventListener('resize',run);run();
})();

// ---- Sport cards: tilt toward the mouse with a light glare
(() => {
if(!matchMedia('(hover: hover) and (pointer: fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.sport .sp-card').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%');});
 c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');});});
})();

// ---- Wins: each number decodes in when its card appears; Resume: the page tilts toward the mouse
(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='0123456789#%+';
const wins=[...document.querySelectorAll('.win b')];
if(!reduced&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,fin=el.textContent;let k=0;const t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/700);k=Math.floor(p*fin.length);el.textContent=fin.split('').map((c,i)=>i<k||c===' '?c:G[(Math.random()*G.length)|0]).join('');if(p<1)requestAnimationFrame(step);else el.textContent=fin;};setTimeout(()=>requestAnimationFrame(step),250);}),{threshold:.6});
 wins.forEach(b=>io.observe(b));}
const paper=document.querySelector('.cv-paper');
if(paper&&!reduced&&matchMedia('(hover: hover) and (pointer: fine)').matches){
 paper.addEventListener('pointermove',e=>{const r=paper.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;paper.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg');paper.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');});
 paper.addEventListener('pointerleave',()=>{paper.style.setProperty('--rx','0deg');paper.style.setProperty('--ry','0deg');});}
})();
