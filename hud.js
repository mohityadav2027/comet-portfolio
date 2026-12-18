// Telemetry HUD: pace from scroll speed, a heart rate that follows it, the lap (section) you are on and how far down the page you are
(() => {
const hud=document.querySelector('.hud');if(!hud)return;
const $=k=>hud.querySelector(`[data-t="${k}"]`),el={pace:$('pace'),bpm:$('bpm'),lap:$('lap'),laps:$('laps'),dist:$('dist')};
const secs=['#top','#for-comet','#holo','#plan','#work','#wins','#resume','#sport','#contact'].map(s=>document.querySelector(s)).filter(Boolean);
const pad=(n,l)=>String(n).padStart(l,'0');if(el.laps)el.laps.textContent=pad(secs.length,2);
const strip=hud.querySelector('.hud-strip'),bands=[...document.querySelectorAll('.deal-ticker,.f8-marquee')];
let lastY=scrollY,lastT=performance.now(),pace=0,bpm=72,running=false;
const lap=()=>{const line=innerHeight*.4;let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)k=i;});return k+1;};
const paint=()=>{if(el.pace)el.pace.textContent=pad(pace.toFixed(1),4);if(el.bpm)el.bpm.textContent=pad(Math.round(bpm),3);if(el.lap)el.lap.textContent=pad(lap(),2);
 const max=document.documentElement.scrollHeight-innerHeight;if(el.dist)el.dist.textContent=pad(Math.round(max>0?cl(scrollY/max)*100:0),3);hud.style.setProperty('--beat',(60/bpm).toFixed(2)+'s');
 // step aside while a full-width ticker passes behind the strip, so the two never overlap
 if(strip&&strip.offsetParent!==null){const sr=strip.getBoundingClientRect();strip.classList.toggle('off',bands.some(b=>{const r=b.getBoundingClientRect();return r.bottom>sr.top-8&&r.top<sr.bottom+8&&r.left<sr.right;}));}};
const cl=v=>Math.max(0,Math.min(1,v));
const tick=t=>{const dt=Math.max(16,t-lastT);lastT=t;const v=Math.abs(scrollY-lastY)/dt*1000;lastY=scrollY;
 pace+=(Math.min(39.9,v/55)-pace)*.12;bpm+=(72+pace*3-bpm)*.05;paint();
 if(pace>.05||bpm>72.5)requestAnimationFrame(tick);else{pace=0;bpm=72;paint();running=false;}};
addEventListener('scroll',()=>{if(!running){running=true;lastT=performance.now();requestAnimationFrame(tick);}},{passive:true});
addEventListener('resize',paint);paint();setTimeout(()=>hud.classList.add('on'),700);
})();
