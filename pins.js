// Photo pins: after the first scroll the hover notes are hidden, so their content is offered on the photo as four dots
(() => {
const wrap=document.querySelector('.portrait-wrap'),notes=[...document.querySelectorAll('.notes .note')];if(!wrap||!notes.length)return;
const at={'n-eyes':[78,33],'n-head':[55,20],'n-heart':[73,56],'n-hands':[64,77]};
const box=document.createElement('div');box.className='ph-pins';
notes.forEach((n,i)=>{const k=[...n.classList].find(c=>at[c]);const [x,y]=at[k]||[60,30+i*15];
 const label=n.querySelector('small')?.textContent||'',hand=n.querySelector('.hand')?.textContent||'',em=n.querySelector('em')?.textContent||'';
 const pin=document.createElement('button');pin.type='button';pin.className='pin';pin.style.cssText=`--x:${x}%;--y:${y}%`;pin.setAttribute('aria-expanded','false');
 pin.innerHTML=`<i aria-hidden="true"></i><span>${label}</span>`;pin.setAttribute('aria-label',`${label}: ${hand}. ${em}`);
 const pop=document.createElement('div');pop.className='pin-pop';pop.style.cssText=`--x:${x}%;--y:${y}%`;pop.setAttribute('aria-hidden','true');
 pop.innerHTML=`<small>${label}</small><b>${hand}</b><p>${em}</p>`;
 const ln=document.createElement('i');ln.className='pin-ln';ln.style.cssText=`--x:${x}%;--y:${y}%`;ln.setAttribute('aria-hidden','true');if(k==='n-eyes')ln.hidden=true;
 box.append(ln,pop,pin);});
const hint=document.createElement('span');hint.className='pin-hint';hint.textContent='✦ Hover a dot to read my notes';box.appendChild(hint);
wrap.appendChild(box);
const pins=[...box.querySelectorAll('.pin')],pops=[...box.querySelectorAll('.pin-pop')],lns=[...box.querySelectorAll('.pin-ln')];
const open=i=>{box.classList.add('used');pins.forEach((p,j)=>{p.classList.toggle('on',j===i);p.setAttribute('aria-expanded',String(j===i));});pops.forEach((p,j)=>p.classList.toggle('on',j===i));lns.forEach((p,j)=>p.classList.toggle('on',j===i));};
pins.forEach((p,i)=>{p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open(i);});p.addEventListener('focus',()=>open(i));
 p.addEventListener('click',()=>open(p.classList.contains('on')&&!matchMedia('(hover:hover)').matches?-1:i));});
// The dots appear once the intro text has faded (same timing as the hero scene in comet.js)
const scene=document.querySelector('.scene'),stage=document.querySelector('.stage');
const sync=()=>{if(!scene||!stage)return;const range=scene.offsetHeight-stage.offsetHeight;if(range<=0)return;
 const t=Math.max(0,Math.min(1,-scene.getBoundingClientRect().top/range/.42));const on=t>.42;
 if(scene.classList.contains('pins-on')!==on){scene.classList.toggle('pins-on',on);if(!on)open(-1);}};
addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();
box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')open(-1);});

// Short screens (small laptops, zoomed browsers): the photo runs past the bottom of the window, so the lowest notes were cut off.
// While the notes show, lift the whole note layer just enough that every note fits on screen.
// Move only the notes that would fall off the bottom, from the lowest up, so the top notes stay clear of the name.
const fit=()=>{notes.forEach(n=>n.style.marginTop='');if(!wrap.classList.contains('show')||!matchMedia('(min-width: 901px)').matches)return;
 const room=innerHeight-76,side=n=>n.classList.contains('n-eyes')?'L':'R';
 ['L','R'].forEach(sd=>{let limit=room;
  notes.filter(n=>side(n)===sd).map(n=>({n,r:n.getBoundingClientRect()})).sort((a,b)=>b.r.top-a.r.top).forEach(({n,r})=>{
   const d=Math.max(0,r.bottom-limit);if(d)n.style.marginTop=(-d)+'px';limit=r.top-d-12;});});};
// Arrows: drawn from each note to its spot on the photo (x, y as a share of the photo box), so they stay on target wherever the note sits
const aim={'n-eyes':[.55,.355],'n-head':[.6,.2],'n-heart':[.78,.58],'n-hands':[.6,.875]};
const drawArrows=()=>{if(!matchMedia('(min-width: 901px)').matches)return;const W=wrap.offsetWidth,H=wrap.offsetHeight;
 notes.forEach(n=>{const k=Object.keys(aim).find(c=>n.classList.contains(c)),svg=n.querySelector('.arrow'),hand=n.querySelector('.hand');if(!k||!svg||!hand)return;
  const x0=n.offsetLeft,y0=n.offsetTop+(parseFloat(n.style.marginTop)||0)*0,left=k==='n-eyes';
  const sx=left?x0+hand.offsetLeft+hand.offsetWidth+8:x0+hand.offsetLeft-8,sy=n.offsetTop+hand.offsetTop+hand.offsetHeight*.55;
  const tx=aim[k][0]*W,ty=aim[k][1]*H,pad=24;
  const ox=Math.min(sx,tx)-pad,oy=Math.min(sy,ty)-pad,w=Math.abs(sx-tx)+pad*2,h=Math.abs(sy-ty)+pad*2;
  const a=[sx-ox,sy-oy],b=[tx-ox,ty-oy],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
  let px=-dy/len,py=dx/len;if(py>0){px=-px;py=-py;}const bend=Math.min(40,len*.22),c=[(a[0]+b[0])/2+px*bend,(a[1]+b[1])/2+py*bend];
  const ux=b[0]-c[0],uy=b[1]-c[1],ul=Math.hypot(ux,uy)||1,hx=ux/ul,hy=uy/ul,L=15,cs=Math.cos(.5),sn=Math.sin(.5);
  const p1=[b[0]-L*(hx*cs-hy*sn),b[1]-L*(hy*cs+hx*sn)],p2=[b[0]-L*(hx*cs+hy*sn),b[1]-L*(hy*cs-hx*sn)],f=v=>v.toFixed(1);
  svg.setAttribute('viewBox',`0 0 ${f(w)} ${f(h)}`);svg.style.cssText=`left:${f(ox-x0)}px;top:${f(oy-n.offsetTop)}px;width:${f(w)}px;height:${f(h)}px;transform:none`;
  const [pa,ph]=svg.querySelectorAll('path');
  pa.setAttribute('d',`M${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`);pa.setAttribute('pathLength','260');
  ph.setAttribute('d',`M${f(p1[0])} ${f(p1[1])}L${f(b[0])} ${f(b[1])}L${f(p2[0])} ${f(p2[1])}`);ph.setAttribute('pathLength','60');});};
const fitAll=()=>{fit();drawArrows();};
new MutationObserver(fitAll).observe(wrap,{attributes:true,attributeFilter:['class']});addEventListener('resize',fitAll);drawArrows();
})();
