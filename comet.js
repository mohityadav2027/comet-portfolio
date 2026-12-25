// Comet portfolio: speed-line hero, hover notes, hero-to-about scroll scene, word-by-word statement, dot wipe into the work panels,
// stacking panels, count-ups, Built for Comet (letter rise, scroll marquee, scroll-spy rows, circle-wipe previews, tilt), copy email, magnetic call to action
(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
const pinQ=matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
const cl=v=>Math.max(0,Math.min(1,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const hasIO='IntersectionObserver' in window;

// Hero: diagonal speed lines drifting across the dark background
const cv=document.querySelector('.streaks'),hero=document.querySelector('.hero');
if(cv&&cv.getContext){const g=cv.getContext('2d');let W=0,H=0,lines=[],heroVisible=true;
 const size=()=>{const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  lines=Array.from({length:Math.round(W/22)},()=>({x:Math.random()*W*1.4-W*.2,y:Math.random()*H,len:60+Math.random()*220,sp:.3+Math.random()*1.1,a:.05+Math.random()*.22}));draw(0);};
 const draw=dt=>{g.clearRect(0,0,W,H);g.lineCap='round';for(const l of lines){l.x+=l.sp*dt*.06;l.y+=l.sp*dt*.03;if(l.x>W+200||l.y>H+100){l.x=-200-Math.random()*W*.3;l.y=Math.random()*H*.8-100;}
  const gr=g.createLinearGradient(l.x,l.y,l.x+l.len,l.y+l.len*.5);gr.addColorStop(0,'rgba(250,241,238,0)');gr.addColorStop(1,`rgba(250,241,238,${l.a})`);g.strokeStyle=gr;g.lineWidth=1.2;g.beginPath();g.moveTo(l.x,l.y);g.lineTo(l.x+l.len,l.y+l.len*.5);g.stroke();}};
 let last=performance.now();const loop=t=>{const dt=Math.min(50,t-last);last=t;if(heroVisible&&!document.hidden&&!reduced.matches)draw(dt);requestAnimationFrame(loop);};
 size();addEventListener('resize',size);requestAnimationFrame(loop);
 if(hasIO)new IntersectionObserver(([e])=>heroVisible=e.isIntersecting).observe(hero);}

// Portrait notes: they appear while the pointer is on the photo (tap the photo on touch screens); each note opens its proof line on hover or tap
const wrap=document.querySelector('.portrait-wrap'),photo=document.querySelector('.portrait');
if(wrap&&photo){let hideT;photo.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!scene?.classList.contains('closing')){clearTimeout(hideT);wrap.classList.add('show');}});
 wrap.addEventListener('pointerenter',()=>clearTimeout(hideT));
 wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(hideT);hideT=setTimeout(()=>wrap.classList.remove('show'),350);}});
 photo.addEventListener('click',()=>wrap.classList.toggle('show'));
 wrap.addEventListener('focusin',e=>{if(!e.target.closest('.ph-pins'))wrap.classList.add('show');});wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget))wrap.classList.remove('show');});}
document.querySelectorAll('.note').forEach(n=>n.addEventListener('click',()=>{const open=n.getAttribute('aria-expanded')!=='true';document.querySelectorAll('.note').forEach(o=>o.setAttribute('aria-expanded','false'));n.setAttribute('aria-expanded',String(open));}));

// Hero → About scene (desktop): the soft portrait closes into a sharp card in the centre, the name splits off both sides,
// then the story slides out from behind the card, left and right
const scene=document.querySelector('.scene'),stage=scene?.querySelector('.stage');
const card=scene?.querySelector('.portrait-card'),hName=scene?.querySelector('.hero-name');
const nmL=scene?.querySelector('.nm-l'),nmR=scene?.querySelector('.nm-r');
const fades=scene?[...scene.querySelectorAll('.made-for,.hero-intro,.scroll-hint,.hover-hint')]:[];
const abL=scene?[...scene.querySelectorAll('.about-l .ab')]:[],abR=scene?[...scene.querySelectorAll('.about-r .ab')]:[];
const sceneReset=()=>{if(!scene)return;[wrap,nmL,nmR,hName,card,cv,...fades,...abL,...abR].forEach(el=>{if(el){el.style.transform='';el.style.opacity='';}});
 hero.style.removeProperty('--a');scene.classList.remove('closing','opened');};
const runScene=()=>{if(!scene||!wrap)return;if(!pinQ.matches){sceneReset();return;}
 const sh=stage.offsetHeight,range=scene.offsetHeight-sh;if(range<=0)return;
 const p=cl(-scene.getBoundingClientRect().top/range),a=ease(cl(p/.42));
 const ww=wrap.offsetWidth,wh=wrap.offsetHeight,sEnd=Math.min(1,(sh-190)/wh,(innerWidth-744)/ww),s=1-a*(1-sEnd);
 const dy=(sh-wh/2)-(sh/2+30);
 wrap.style.transform=`translateX(${-58+8*a}%) translateY(${-dy*a}px) scale(${s})`;
 scene.style.setProperty('--cw',(ww*sEnd)+'px');
 card.style.opacity=a;hero.style.setProperty('--a',a);cv.style.opacity=1-a*.55;
 const shift=a*innerWidth*.34;nmL.style.transform=`translateX(${-shift}px)`;nmR.style.transform=`translateX(${shift}px)`;hName.style.opacity=a>0?1-cl(a*1.25):'';
 fades.forEach(el=>el.style.opacity=a>0?1-cl(a*2.4):'');
 scene.classList.toggle('closing',a>.02);if(a>.02)wrap.classList.remove('show');
 scene.classList.toggle('opened',p>.55);
 const show=(els,side)=>els.forEach((el,i)=>{const b=cl((p-.4-i*.08)/.22),e=ease(b);el.style.opacity=b;el.style.transform=`translate(${side*(1-e)*36}px,${(1-e)*26}px)`+(el.classList.contains('polaroid')?` rotate(${(1-e)*-14}deg)`:'');});
 show(abL,1);show(abR,-1);};
// "About" in the nav lands where the story is fully open
document.querySelectorAll('a[href="#about"]').forEach(l=>l.addEventListener('click',e=>{if(!pinQ.matches||!scene)return;e.preventDefault();
 const y=scene.getBoundingClientRect().top+scrollY+(scene.offsetHeight-stage.offsetHeight)*.92;scrollTo({top:y,behavior:'smooth'});}));

// Statement: words light up one by one as you scroll through it
const st=document.querySelector('.statement');let words=[];
if(st){const frag=document.createDocumentFragment();
 [...st.childNodes].forEach(n=>{if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return;}const w=document.createElement('span');w.className='w';w.textContent=part;frag.appendChild(w);});}
  else{n.classList.add('w');frag.appendChild(n);}});
 st.textContent='';st.appendChild(frag);words=[...st.querySelectorAll('.w')];}
const fillWords=()=>{if(!st)return;if(reduced.matches){words.forEach(w=>w.style.opacity='');return;}
 const r=st.getBoundingClientRect(),q=cl((innerHeight*.88-r.top)/(r.height+innerHeight*.4));
 words.forEach((w,i)=>w.style.opacity=.16+.84*cl(q*words.length*1.1-i));};

// "Selected work." the pink dot grows into a lime circle that fills the screen, then the lime Retro Adda panel follows
const wIntro=document.querySelector('.work-intro'),wHead=document.querySelector('.work-head'),wipe=document.querySelector('.wipe'),wDot=document.querySelector('.work-head .dot');
const runWipe=()=>{if(!wipe||!pinQ.matches){if(wipe)wipe.style.transform='';return;}
 const range=wIntro.offsetHeight-wHead.offsetHeight;if(range<=0)return;
 const p=cl(-wIntro.getBoundingClientRect().top/range),w=ease(cl((p-.12)/.72));
 const hr=wHead.getBoundingClientRect(),dr=wDot.getBoundingClientRect();
 const x=dr.left+dr.width/2-hr.left,y=dr.bottom-dr.height*.2-hr.top;
 const far=Math.hypot(Math.max(x,hr.width-x),Math.max(y,hr.height-y));
 const sc=w<=0?0:.05+w*(far*2/400+.1);
 wipe.style.transform=`translate(${x}px,${y}px) scale(${sc})`;};

// Count-up numbers inside work panels
const countUp=el=>{const end=+el.dataset.count,pre=el.dataset.pre||'',post=el.dataset.post||'';if(reduced.matches){el.textContent=pre+end+post;return;}const t0=performance.now();
 const tick=now=>{const p=Math.min(1,(now-t0)/1200);el.textContent=pre+Math.round(end*(1-Math.pow(1-p,3)))+post;if(p<1)requestAnimationFrame(tick);};el.textContent=pre+'0'+post;requestAnimationFrame(tick);};

// Heading letters for the rise-in effect
document.querySelectorAll('.split-in').forEach(h=>{h.setAttribute('aria-label',h.textContent.trim());let i=0,ln=null;const frag=document.createDocumentFragment();
 const newLn=()=>{ln=document.createElement('span');ln.className='ln';ln.setAttribute('aria-hidden','true');frag.appendChild(ln);};
 [...h.childNodes].forEach(n=>{if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));ln=null;return;}
   if(!ln)newLn();[...part].forEach(c=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=c;ln.appendChild(s);});});}
  else{if(!ln)newLn();n.classList.add('ch');n.style.setProperty('--i',i++);ln.appendChild(n);}});
 h.textContent='';h.appendChild(frag);});

// Reveal on scroll
if(hasIO){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px'});
 document.querySelectorAll('.reveal,.split-in').forEach(el=>io.observe(el));
 const po=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('[data-count]').forEach(countUp);e.target.classList.add('in');e.target.querySelector('.art-deal')?.classList.add('in');po.unobserve(e.target);}}),{threshold:.3});
 document.querySelectorAll('.panel').forEach(p=>po.observe(p));
}else{document.documentElement.classList.add('no-io');document.querySelectorAll('.panel,.art-deal').forEach(el=>el.classList.add('in'));}

// Work panels: the art drifts a little slower than the page (desktop), so the scroll stays smooth and the photos stay sharp
const panels=[...document.querySelectorAll('.panel')];
const stack=()=>{const on=!reduced.matches&&innerWidth>1000;
 panels.forEach(p=>{const art=p.querySelector('.panel-art'),phs=p.querySelectorAll('.ph');
  if(!on){art.style.translate='';phs.forEach(f=>f.style.translate='');return;}
  const r=p.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const q=(innerHeight-r.top)/(innerHeight+r.height)-.5;
  if(phs.length){phs[0].style.translate=`0 ${(q*-50).toFixed(1)}px`;phs[1].style.translate=`0 ${(q*-120).toFixed(1)}px`;}else art.style.translate=`0 ${(q*-60).toFixed(1)}px`;});};

// Built for Comet: the row you hover, focus or scroll to drives the preview; its number scrambles in
const list=document.querySelector('.f8-list'),rows=[...document.querySelectorAll('.f8-list li')],pvs=document.querySelectorAll('.pv');
const prev=document.querySelector('.f8-preview'),pvNum=document.querySelector('.pv-num'),pvTitle=document.querySelector('.pv-title');
const scramble=el=>{const node=el&&el.firstChild;if(!node||node.nodeType!==3)return;const fin=el.dataset.fin||(el.dataset.fin=node.textContent);if(reduced.matches){node.textContent=fin;return;}
 const pool='0123456789#%+×';let f=0;clearInterval(el._t);el._t=setInterval(()=>{f++;node.textContent=[...fin].map((c,i)=>i<f/2||c===' '?c:pool[Math.random()*pool.length|0]).join('');if(f/2>=fin.length){clearInterval(el._t);node.textContent=fin;}},38);};
const showPv=(li,quiet)=>{if(li.classList.contains('on'))return;const i=rows.indexOf(li);rows.forEach(r=>r.classList.toggle('on',r===li));
 if(prev){prev.style.setProperty('--oy',(12+76*i/Math.max(1,rows.length-1))+'%');prev.style.setProperty('--pv-p',(i+1)/rows.length);prev.style.setProperty('--pv-c',getComputedStyle(li).getPropertyValue('--c').trim());
  if(pvNum)pvNum.textContent=String(i+1).padStart(2,'0');if(pvTitle)pvTitle.textContent=li.querySelector('b').textContent;}
 pvs.forEach(p=>p.classList.toggle('on',p.classList.contains('pv-'+li.dataset.preview)));if(!quiet)scramble(li.querySelector('strong'));};
let hovering=false;
rows.forEach(li=>{li.tabIndex=0;li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')showPv(li);});li.addEventListener('focus',()=>showPv(li));li.addEventListener('click',()=>showPv(li));});
list?.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true;});list?.addEventListener('pointerleave',()=>hovering=false);
if(rows[0])showPv(rows[0],true);
const spy=()=>{if(!list||hovering)return;const lr=list.getBoundingClientRect();if(lr.bottom<0||lr.top>innerHeight)return;
 const mid=innerHeight*.5;let best=null,bd=1e9;rows.forEach(r=>{const b=r.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-mid);if(d<bd){bd=d;best=r;}});if(best)showPv(best);};
// The preview card tilts toward the pointer
const fw=document.querySelector('.f8-wrap');
if(fw&&prev&&fine.matches){fw.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=prev.getBoundingClientRect();
  const nx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/r.width)),ny=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/r.height));
  prev.style.setProperty('--ry',(nx*8)+'deg');prev.style.setProperty('--rx',(-ny*6)+'deg');});
 fw.addEventListener('pointerleave',()=>{prev.style.setProperty('--rx','0deg');prev.style.setProperty('--ry','0deg');});}
// Marquee: drifts on its own, speeds up and leans while you scroll, reverses when you scroll up
const mq=document.querySelector('.mq-track');
if(mq){mq.innerHTML+=mq.innerHTML;let x=0,dir=-1,vel=0,lastY=scrollY,on=!hasIO,lt=performance.now();
 addEventListener('scroll',()=>{const dy=scrollY-lastY;lastY=scrollY;vel=Math.max(-120,Math.min(120,vel+dy));if(dy)dir=dy>0?-1:1;},{passive:true});
 if(hasIO)new IntersectionObserver(([e])=>on=e.isIntersecting).observe(mq);
 const run=t=>{const dt=Math.min(50,t-lt);lt=t;if(on&&!reduced.matches&&!document.hidden){vel*=.9;const half=mq.scrollWidth/2;
   x+=dir*(.045+Math.min(Math.abs(vel),90)*.011)*dt;if(x<=-half)x+=half;if(x>0)x-=half;
   mq.style.transform=`translateX(${x}px) skewX(${Math.max(-12,Math.min(12,-vel*.18))}deg)`;}requestAnimationFrame(run);};requestAnimationFrame(run);}

// Scroll progress 8: the rings fill, then the stick, as you go down the page
const s8=document.querySelector('.stick8'),s8Ring=s8?.querySelector('.s8-fill .s8-ring'),s8Clip=s8?.querySelector('.pole-clip'),s8Pct=s8?.querySelector('.s8-pct');
const runStick=()=>{if(!s8)return;const max=document.documentElement.scrollHeight-innerHeight,p=max>0?cl(scrollY/max):0;
 s8.classList.toggle('on',scrollY>innerHeight*.5);s8Ring.style.strokeDashoffset=String(1-cl(p/.85));s8Clip.setAttribute('height',String(124*p));if(s8Pct)s8Pct.textContent=Math.round(p*100)+'%';};

// Row 01 preview: a drop countdown that keeps ticking (an illustration, not a real drop)
const dropT=document.querySelector('.drop-timer b');
if(dropT){let left=2*3600+14*60+9;setInterval(()=>{left=left>0?left-1:8*3600;const h=String(left/3600|0).padStart(2,'0'),m=String((left%3600)/60|0).padStart(2,'0'),s=String(left%60).padStart(2,'0');dropT.textContent=`${h}:${m}:${s}`;},1000);}

// The box: on desktop the scroll lifts the lid, the light and a sneaker come out, then every card flies out of the box into place.
// On phones (or with reduced motion) it opens with a tap, or by itself once it is in view.
const boxSec=document.querySelector('.box-sec');let runBox=()=>{};
if(boxSec){document.documentElement.classList.add('js');
 const bStage=boxSec.querySelector('.box-stage'),pit=boxSec.querySelector('.box-pit'),btn=boxSec.querySelector('.box-3d'),grid=boxSec.querySelector('.box-cards'),cards=[...grid.children];
 cards.forEach((c,i)=>c.style.setProperty('--i',i));
 const setOpen=o=>{boxSec.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o));};
 const outBack=t=>{const c1=1.4,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
 let wasPinned=null;
 runBox=()=>{const pinned=pinQ.matches;
  if(pinned!==wasPinned){wasPinned=pinned;cards.forEach(c=>{c.style.transform='';c.style.opacity='';});['--lid','--glow','--shoe'].forEach(v=>boxSec.style.removeProperty(v));btn.style.transform='';btn.style.opacity='';boxSec.classList.remove('opening','lit','done');}
  if(!pinned)return;
  const sh=bStage.offsetHeight,range=boxSec.offsetHeight-sh;if(range<=0)return;
  const p=cl(-boxSec.getBoundingClientRect().top/range);
  const lid=ease(cl((p-.14)/.2)),shoe=ease(cl((p-.22)/.16)),out=cl((p-.42)/.1),sink=ease(cl((p-.46)/.34));
  boxSec.style.setProperty('--lid',lid);boxSec.style.setProperty('--glow',cl(lid*1.4)*(1-sink*.5));boxSec.style.setProperty('--shoe',shoe*(1-out));
  boxSec.classList.toggle('opening',p>.1);boxSec.classList.toggle('lit',lid>.5);boxSec.classList.toggle('done',p>.86);
  btn.setAttribute('aria-expanded',String(p>.5));
  btn.style.transform=`translateY(${sink*sh*.2}px) scale(${1-sink*.25})`;btn.style.opacity=String(1-sink*.75);
  const pr=pit.getBoundingClientRect(),gr=grid.getBoundingClientRect(),mx=pr.left+pr.width/2,my=pr.top+pr.height*.62-70;
  cards.forEach((c,i)=>{const t=cl((p-.42-i*.026)/.2),e=t<=0?0:outBack(t);
   const cx=gr.left+c.offsetLeft+c.offsetWidth/2,cy=gr.top+c.offsetTop+c.offsetHeight/2,tilt=((i*37)%5-2)*.7,spin=(i%2?1:-1)*(16+i%3*8);
   c.style.opacity=String(cl(t*4));c.style.transform=`translate(${(mx-cx)*(1-e)}px,${(my-cy)*(1-e)}px) scale(${.12+.88*Math.min(e,1.04)}) rotate(${tilt+spin*(1-e)}deg)`;});};
 btn.addEventListener('click',()=>{if(pinQ.matches){const y=boxSec.getBoundingClientRect().top+scrollY+(boxSec.offsetHeight-bStage.offsetHeight)*.9;scrollTo({top:y,behavior:'smooth'});}else setOpen(!boxSec.classList.contains('open'));});
 if(hasIO){const bo=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!pinQ.matches){setTimeout(()=>setOpen(true),450);bo.disconnect();}},{threshold:.6});bo.observe(pit);}else setOpen(true);}

// One scroll loop for every scroll-driven effect
let queued=false;
// Sport cards drift at slightly different speeds (desktop)
const spCards=[...document.querySelectorAll('.sp-card')],spSec=document.querySelector('.sport');
const drift=()=>{if(!spSec)return;const on=!reduced.matches&&innerWidth>1000;const r=spSec.getBoundingClientRect();
 if(!on||r.bottom<0||r.top>innerHeight){if(!on)spCards.forEach(c=>c.style.translate='');return;}
 const q=(innerHeight-r.top)/(innerHeight+r.height)-.5;spCards.forEach((c,i)=>c.style.translate=`0 ${(q*[-30,40,-16,56][i%4]).toFixed(1)}px`);};
// Profit plan: stat count-ups, and the roadmap line fills as you scroll past it
const planStats=[...document.querySelectorAll('.pstat [data-count]')];
if(hasIO&&planStats.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){countUp(e.target);so.unobserve(e.target);}}),{threshold:.6});planStats.forEach(el=>so.observe(el));}
// Deck viewer: arrows, counter, dots, keyboard, and a larger view on click
// Slide decks: each .deck has its own track, counter, arrows, dots and full-screen viewer
document.querySelectorAll('.deck').forEach(deck=>{const deckTrack=deck.querySelector('.deck-track');if(!deckTrack)return;
 const slides=[...deckTrack.children],n=slides.length,dots=[...deck.querySelectorAll('.deck-dots i')],cnt=deck.querySelector('.deck-count b');
 const prevB=deck.querySelector('.deck-btn[data-dir="-1"]'),nextB=deck.querySelector('.deck-btn[data-dir="1"]');let cur=0;
 const pad=n2=>String(n2).padStart(2,'0');
 const setCur=i=>{cur=i;if(cnt)cnt.textContent=pad(i+1);dots.forEach((d,k)=>d.classList.toggle('on',k===i));if(prevB)prevB.disabled=i===0;if(nextB)nextB.disabled=i===n-1;};
 const go=i=>{i=Math.max(0,Math.min(n-1,i));deckTrack.scrollTo({left:slides[i].offsetLeft-slides[0].offsetLeft,behavior:reduced.matches?'auto':'smooth'});setCur(i);};
 let st;deckTrack.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const x=deckTrack.scrollLeft;let best=0,bd=1e9;slides.forEach((s,k)=>{const d=Math.abs(s.offsetLeft-slides[0].offsetLeft-x);if(d<bd){bd=d;best=k;}});setCur(best);},80);},{passive:true});
 prevB?.addEventListener('click',()=>go(cur-1));nextB?.addEventListener('click',()=>go(cur+1));
 deckTrack.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur+1);}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1);}});
 setCur(0);
 const lb=deck.querySelector('.deck-lb');
 if(lb&&typeof lb.showModal==='function'){const img=lb.querySelector('img'),lc=lb.querySelector('.lb-count');let li=0;
  const show=i=>{li=(i+n)%n;const src=slides[li].querySelector('img');img.src=src.src;img.alt=src.alt;lc.textContent=pad(li+1)+' / '+n;};
  deckTrack.querySelectorAll('.deck-slide').forEach(b=>b.addEventListener('click',()=>{show(+b.dataset.i);lb.showModal();}));
  lb.querySelectorAll('[data-lb]').forEach(b=>b.addEventListener('click',()=>show(li+ +b.dataset.lb)));
  lb.querySelector('.lb-close').addEventListener('click',()=>lb.close());
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1);});
  lb.addEventListener('close',()=>go(li));}
 else deckTrack.querySelectorAll('.deck-slide').forEach(b=>b.style.cursor='default');});

// Report cards: the plan shows two cards; a click opens that full report (one at a time) and scrolls to it
const rpBtns=[...document.querySelectorAll('[data-report]')];
const openReport=(id,scroll)=>{rpBtns.forEach(b=>{const on=b.dataset.report===id;b.setAttribute('aria-expanded',String(on));b.classList.toggle('on',on);});
 document.querySelectorAll('.rp-panel').forEach(p=>{const on=p.id===id;p.hidden=!on;if(on)p.querySelectorAll('.reveal').forEach(r=>r.classList.add('in'));});
 const p=id&&document.getElementById(id);if(p&&scroll)p.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});};
rpBtns.forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';openReport(open?null:b.dataset.report,!open);if(open)b.closest('.rp-pick')?.scrollIntoView({block:'center'});}));
document.querySelectorAll('[data-close-report]').forEach(b=>b.addEventListener('click',()=>{openReport(null);document.querySelector('.rp-pick')?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});}));


// PDF downloads: shown only where this view lets the page hand over a file
const pdfBtns=[...document.querySelectorAll('[data-pdf]')];
if(pdfBtns.length&&window.claude?.use){window.claude.use('downloads').then(dl=>{if(!dl)return;
 pdfBtns.forEach(b=>{b.hidden=false;const label=b.innerHTML;
  b.addEventListener('click',async()=>{if(b.disabled)return;b.disabled=true;
   try{const blob=await (await fetch(b.dataset.pdf)).blob();await dl.save({filename:b.dataset.name,data:blob});b.textContent='Saved ✓';setTimeout(()=>{b.innerHTML=label;},2500);}
   catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited'){}else if(c==='host_unavailable'||c==='unavailable'||c==='not_granted'||c==='capability_disabled'||c==='capability_removed'){pdfBtns.forEach(x=>x.hidden=true);}else{b.textContent='Download failed';setTimeout(()=>{b.innerHTML=label;},2500);}}
   finally{b.disabled=false;}});});}).catch(()=>{});}

const road=document.getElementById('road');
const runRoad=()=>{if(!road)return;const r=road.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const p=reduced.matches?1:cl((innerHeight*.85-r.top)/(r.height*.9));road.style.setProperty('--rp',p.toFixed(3));};
// 04 / 04 deals desk: the glow follows the pointer and the dashboard tilts toward it
const dealP=document.querySelector('.p-deal'),dealFx=dealP?.querySelector('.deal-fx'),dealArt=dealP?.querySelector('.art-deal');
if(dealP&&fine.matches){dealP.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=dealP.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 dealFx.style.setProperty('--mx',(x*100).toFixed(1)+'%');dealFx.style.setProperty('--my',(y*100).toFixed(1)+'%');
 if(innerWidth>1000){const a=dealArt.getBoundingClientRect(),ax=(e.clientX-a.left-a.width/2)/a.width,ay=(e.clientY-a.top-a.height/2)/a.height;dealArt.style.setProperty('--ry',(Math.max(-1,Math.min(1,ax))*9).toFixed(2)+'deg');dealArt.style.setProperty('--rx',(Math.max(-1,Math.min(1,-ay))*7).toFixed(2)+'deg');}});
 dealP.addEventListener('pointerleave',()=>{dealArt.style.setProperty('--rx','0deg');dealArt.style.setProperty('--ry','0deg');});}
const frame=()=>{queued=false;runScene();fillWords();runWipe();stack();spy();runStick();runBox();drift();runRoad();};
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(frame);}},{passive:true});
addEventListener('resize',frame);pinQ.addEventListener?.('change',frame);frame();

// Copy email, with a manual-copy fallback
const status=document.querySelector('.copy-status');
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const text=b.dataset.copy;try{await navigator.clipboard.writeText(text);status.textContent='Email copied. Paste it into your email app.';}
 catch(e){const el=document.querySelector('.email');const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);status.textContent='Email selected. Press Ctrl+C (or ⌘C) to copy.';}}));

// The pink call to action leans toward the pointer
const cta=document.querySelector('.big-cta');
if(cta&&fine.matches){cta.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=cta.getBoundingClientRect();cta.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.25}px)`;});cta.addEventListener('pointerleave',()=>cta.style.transform='');}
})();
