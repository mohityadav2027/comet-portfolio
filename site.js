{
const $=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion: reduce)');

// "Everything else": one panel open at a time
const tiles=[...document.querySelectorAll('.tiles button')];
tiles.forEach(t=>t.addEventListener('click',()=>{const open=t.getAttribute('aria-expanded')!=='true';
 tiles.forEach(o=>{const on=o===t&&open;o.setAttribute('aria-expanded',String(on));$(o.getAttribute('aria-controls')).hidden=!on;});
 if(open)$(t.getAttribute('aria-controls')).scrollIntoView({block:'nearest',behavior:still.matches?'auto':'smooth'});}));

// Slides, maps and resume share one viewer
const slide=(n,alt)=>({src:`assets/plan/slide-${String(n).padStart(2,'0')}.jpg`,alt});
const note='Made in Dec 2026. Market sizes, segments and store economics are my estimates. Sources, named in the slides, include Entrackr, D2C Insider, Inc42, IMARC, Indian Retailer and Comet’s store locator.';
const views={
 gtm:{title:'North India plan for Comet',pdf:'assets/comet-north-india-gtm.pdf',name:'Comet - North India GTM strategy - Mohit Yadav.pdf',note,pages:['Cover','Executive summary','Market opportunity','Diagnosis: four root causes','Target customer and positioning','Growth strategy and price ladder','Store expansion','Roadmap and revenue'].map((a,i)=>slide(i+1,a))},
 maps:{title:'Enterprise maps, South and North',pdf:'assets/comet-enterprise-maps.pdf',name:'Comet - Enterprise maps, South and North India - Mohit Yadav.pdf',note:'Internal systems in these maps are illustrative and not confirmed by Comet.',pages:[slide(9,'South India enterprise map'),slide(10,'North India enterprise map')]},
 resume:{title:'Resume',pdf:'assets/resume/Mohit-Yadav-Resume.pdf',name:'Mohit Yadav - Resume.pdf',note:'',pages:[{src:'assets/resume/mohit-yadav-resume.png',alt:'Mohit Yadav’s one-page resume'}]}};
const box=$('viewer');let v=views.gtm,i=0;
const show=n=>{i=Math.max(0,Math.min(v.pages.length-1,n));const p=v.pages[i],many=v.pages.length>1;$('v-img').src=p.src;$('v-img').alt=p.alt;
 $('v-count').textContent=many?`${i+1} of ${v.pages.length}`:'';document.querySelector('.v-nav').hidden=!many;$('v-prev').disabled=i===0;$('v-next').disabled=i===v.pages.length-1;$('v-body').classList.toggle('fit',many);$('v-body').scrollTop=0;};
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{v=views[b.dataset.view];$('v-title').textContent=v.title;$('v-note').textContent=v.note;$('v-pdf').href=v.pdf;$('v-pdf').download=v.name;show(0);box.showModal();}));
$('v-prev').addEventListener('click',()=>show(i-1));$('v-next').addEventListener('click',()=>show(i+1));$('v-close').addEventListener('click',()=>box.close());
box.addEventListener('click',e=>{if(e.target===box)box.close();});
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1);});

// On claude.ai a download goes through the page's downloads permission; anywhere else the plain link works
const pdf=$('v-pdf');
if(window.claude?.use){pdf.hidden=true;window.claude.use('downloads').then(dl=>{if(!dl)return;pdf.hidden=false;
 pdf.addEventListener('click',async e=>{e.preventDefault();try{await dl.save({filename:v.name,data:await(await fetch(v.pdf)).blob()});}
  catch(err){if(err?.code==='declined')return;pdf.textContent='Download failed';setTimeout(()=>pdf.textContent='Download PDF',2500);}});}).catch(()=>{});}

document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const t=b.textContent;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied';}catch(e){b.textContent='Select it above';}setTimeout(()=>b.textContent=t,2000);}));

// Hero: slow diagonal streaks, drawn only while the hero is on screen
const cv=document.querySelector('.streaks'),g=cv.getContext('2d');let W,H,lines=[],seen=true,last=0;
const draw=dt=>{g.clearRect(0,0,W,H);for(const l of lines){l.x+=l.s*dt*.06;l.y+=l.s*dt*.03;if(l.x>W+200||l.y>H+100){l.x=-200-Math.random()*W*.3;l.y=Math.random()*H*.8-100;}
 const f=g.createLinearGradient(l.x,l.y,l.x+l.n,l.y+l.n*.5);f.addColorStop(0,'rgba(250,241,238,0)');f.addColorStop(1,`rgba(250,241,238,${l.a})`);g.strokeStyle=f;g.lineWidth=1.2;g.beginPath();g.moveTo(l.x,l.y);g.lineTo(l.x+l.n,l.y+l.n*.5);g.stroke();}};
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
 lines=Array.from({length:Math.round(W/34)},()=>({x:Math.random()*W*1.4-W*.2,y:Math.random()*H,n:60+Math.random()*200,s:.3+Math.random(),a:.05+Math.random()*.2}));draw(0);};
const tick=t=>{if(!seen||still.matches){last=0;return;}draw(last?Math.min(50,t-last):0);last=t;requestAnimationFrame(tick);};
size();addEventListener('resize',size);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){last=0;requestAnimationFrame(tick);}}).observe(cv);
}
