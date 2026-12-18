// Ambient glow: builds the aurora and dust layers, and lights cards where the pointer (or a finger) is
(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const au=document.createElement('div');au.className='aurora';au.setAttribute('aria-hidden','true');au.innerHTML='<i class="a1"></i><i class="a2"></i><i class="a3"></i>';
const du=document.createElement('div');du.className='dust';du.setAttribute('aria-hidden','true');
if(!reduced){let h='';for(let i=0;i<22;i++){const r=(a,b)=>(a+Math.random()*(b-a)).toFixed(1);
 h+=`<b style="--x:${r(0,100)}%;--s:${r(1.5,3.5)}px;--d:${r(16,30)}s;--dl:-${r(0,30)}s;--dx:${r(-60,60)}px"></b>`;}du.innerHTML=h;}
document.body.append(au,du);
const cards=document.querySelectorAll('.win,.sp-card,.leak,.theme,.exp-node,.jz-card,.portrait-card,.stats');
cards.forEach(c=>{if(getComputedStyle(c).position==='static')c.style.position='relative';
 c.classList.add('glow-card');const s=document.createElement('i');s.className='glow-spot';s.setAttribute('aria-hidden','true');c.appendChild(s);
 const move=e=>{const b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px');c.classList.add('is-lit');};
 c.addEventListener('pointermove',move,{passive:true});c.addEventListener('pointerdown',move,{passive:true});
 c.addEventListener('pointerleave',()=>c.classList.remove('is-lit'));});
})();
