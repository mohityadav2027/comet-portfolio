// Hologram: as you scroll, a cloud of particles builds the sneaker, then ~3×, with a scan line and callouts
(() => {
const sec=document.querySelector('.holo');if(!sec)return;
const stage=sec.querySelector('.holo-stage'),cv=sec.querySelector('.holo-cv'),frameEl=sec.querySelector('.holo-frame');
const ctx=cv&&cv.getContext&&cv.getContext('2d');if(!ctx||!frameEl)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
const cl=v=>Math.max(0,Math.min(1,v)),sm=t=>{t=cl(t);return t*t*(3-2*t);};
const small=innerWidth<700,N=small?2200:4200,DUST=Math.round(N*.08);
const blocks=[...sec.querySelectorAll('[data-state]')],steps=[...sec.querySelectorAll('.holo-steps li')];
const hh=k=>sec.querySelector(`[data-hh="${k}"]`),hMode=hh('mode'),hSync=hh('sync'),hFrame=hh('frame'),hN=hh('n');
if(hN)hN.textContent=N.toLocaleString('en-IN');
const MODES=['X Lows','Growth plan'];

// ---- Point clouds: 0 = loose dust, 1 = sneaker, 2 = ~3× (x, y, z in units; the shape is about 2 units wide)
const shapes=[0,1,2].map(()=>new Float32Array(N*3)),tone=new Uint8Array(N);
const dl=new Float32Array(N),ph=new Float32Array(N),ox=new Float32Array(N),oy=new Float32Array(N),oz=new Float32Array(N);
for(let i=0;i<N;i++){const j=i*3;shapes[0][j]=(Math.random()*2-1)*2.3;shapes[0][j+1]=(Math.random()*2-1)*1.25;shapes[0][j+2]=(Math.random()*2-1)*1.1;
 dl[i]=Math.random();ph[i]=Math.random()*6.283;const a=Math.random()*6.283,b=Math.random()*2-1;ox[i]=Math.cos(a)*.45;oy[i]=Math.sin(a)*.3;oz[i]=b*.4;tone[i]=Math.random()<.5?0:1;}
const pick=(pts,shape,toneFrom)=>{const S=shapes[shape];if(!pts.length)return;
 for(let i=0;i<N;i++){const j=i*3;if(i<DUST){S[j]=shapes[0][j];S[j+1]=shapes[0][j+1];S[j+2]=shapes[0][j+2];continue;}
  const p=pts[(Math.random()*pts.length)|0];S[j]=p[0];S[j+1]=p[1];S[j+2]=p[2];if(toneFrom)tone[i]=p[3];}};
// sample a drawing: every filled pixel is a candidate; edges are kept more often so the outline reads
const sample=(draw,W,H,step,toPt)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');draw(g);
 const d=g.getImageData(0,0,W,H).data,A=(x,y)=>x<0||y<0||x>=W||y>=H?0:d[(y*W+x)*4+3],out=[];
 for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const k=(y*W+x)*4;if(d[k+3]<120)continue;
  const L=(x,y)=>{const q=(y*W+x)*4;return(d[q]*.3+d[q+1]*.59+d[q+2]*.11)/255;},lum=L(x,y);
  const edge=A(x-4,y)<120||A(x+4,y)<120||A(x,y-4)<120||A(x,y+4)<120||(x>3&&y>3&&x<W-4&&y<H-4&&(Math.abs(L(x+3,y)-lum)>.25||Math.abs(L(x,y+3)-lum)>.25));
  const n=edge?3:1;for(let r=0;r<n;r++)out.push(toPt(x,y,lum,edge));}return out;};
const shoeSym=document.getElementById('shoe');
const shoePts=()=>sample(g=>{g.scale(2,2);g.lineCap='round';shoeSym&&shoeSym.querySelectorAll('path').forEach(p=>{const P=new Path2D(p.getAttribute('d'));
  const f=p.getAttribute('fill'),gp=p.closest('g'),s=p.getAttribute('stroke')||(gp&&gp.getAttribute('stroke')),sw=+(p.getAttribute('stroke-width')||(gp&&gp.getAttribute('stroke-width'))||1);
  if(f&&f!=='none'){g.fillStyle=f;g.fill(P);}if(s){g.strokeStyle=s;g.lineWidth=sw;const da=p.getAttribute('stroke-dasharray');g.setLineDash(da?da.split(/[ ,]+/).map(Number):[]);g.stroke(P);g.setLineDash([]);}});},
 600,300,small?3:2,(x,y,lum,edge)=>{const X=(x/2-150)/150,Y=(y/2-80)/150,w=.16*Math.sqrt(Math.max(.05,1-X*X))*(y/2<46?.7:1);
  const z=edge?(Math.random()<.5?-1:1)*w:Math.random()<.85?-w*(.92+Math.random()*.08):(Math.random()*2-1)*w*.8;
  return[X,Y,z,lum>.7?2:edge?1:0];});
const textPts=str=>sample(g=>{let fs=240;g.font=`900 ${fs}px Archivo,"Arial Black",sans-serif`;const m=g.measureText(str).width;fs=Math.min(260,fs*820/m);
  g.font=`900 ${fs}px Archivo,"Arial Black",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(str,450,160);},
 900,320,small?4:3,(x,y,lum,edge)=>[(x-450)/430,(y-160)/430,(Math.random()*2-1)*(edge?.07:.05),edge?(Math.random()<.6?2:1):(Math.random()<.5?0:1)]);
let built=false;
const build=()=>{try{pick(shoePts(),1,true);pick(textPts('~3×'),2,false);built=true;}catch(e){built=false;}need=true;};

// ---- Layout
let dpr=1,W=0,H=0,cx=0,cy=0,S=100,callouts=[];
const anchors=[[[.36,-.37,0],[-.42,.33,.12]],[[.55,-.2,0],[-.5,.2,0]]];
const layout=()=>{dpr=Math.min(devicePixelRatio||1,1.5);W=stage.clientWidth;H=stage.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const fx=frameEl.offsetLeft,fy=frameEl.offsetTop,fw=frameEl.offsetWidth,fh=frameEl.offsetHeight;cx=fx+fw/2;cy=fy+fh*.47;S=Math.min(fw*.39,fh*.62);
 callouts=[...frameEl.querySelectorAll('.hc')].map(el=>({el,s:+el.dataset.state,slot:el.classList.contains('hc-a')?0:1,x:fx+el.offsetLeft,y:fy+el.offsetTop,w:el.offsetWidth,h:el.offsetHeight,v:0,on:el.classList.contains('on')}));need=true;};

// ---- Scroll → which shape (u from 0 to 2, with a hold on each shape)
const prog=()=>{const r=sec.getBoundingClientRect(),span=sec.offsetHeight-innerHeight;return span>0?-r.top/span:0;};
const uOf=p=>p<.06?sm((p+.18)/.24):p<.42?1:p<.62?1+sm((p-.42)/.2):2;
let uS=0,act=-1,need=true;
const setState=s=>{if(s===act)return;act=s;blocks.forEach(b=>{if(!b.classList.contains('hc'))b.classList.toggle('on',+b.dataset.state===s);});steps.forEach((li,k)=>li.classList.toggle('on',k===s));
 if(hMode)hMode.textContent=MODES[s];if(hFrame)hFrame.textContent='0'+(s+1);};

// ---- Pointer tilt (mouse only)
let px=0,py=0,tx=0,ty=0;
if(fine.matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.6;ty=((e.clientY-r.top)/r.height-.5)*.3;});stage.addEventListener('pointerleave',()=>{tx=0;ty=0;});}

// ---- Draw
const COL=['#ff692f','#ffd85c','#faf1ee'],PX=new Float32Array(N),PY=new Float32Array(N),PS=new Float32Array(N),PB=new Uint8Array(N);
let gUntil=0,gNext=3000,gy0=0,gy1=0,gdx=0;
const draw=t=>{const still=reduced.matches,p=prog(),u=uOf(p);
 if(still)uS=u<1.5?1:2;else uS+=(u-uS)*.12;if(Math.abs(u-uS)<.0005)uS=u;
 setState(uS<1.5?0:1);
 const sp=[cl((p+.18)/.6),cl((p-.42)/.5)];steps.forEach((li,k)=>li.style.setProperty('--sp',sp[k].toFixed(3)));
 if(hSync)hSync.textContent=String(Math.round(cl(p)*100)).padStart(3,'0')+'%';
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(dpr,0,0,dpr,0,0);
 const T=still?0:t,shoeW=cl(1.5-uS),k=Math.min(1,Math.floor(uS)),f=uS-k,A=shapes[k],B=shapes[k+1];
 px+=(tx-px)*.06;py+=(ty-py)*.06;
 const amp=.22+.1*shoeW,ay=(still?-.3*shoeW:-.3*shoeW+Math.sin(T*.00035)*amp)+px,ax=-.1*shoeW+py,ca=Math.cos(ay),sa=Math.sin(ay),cb=Math.cos(ax),sb=Math.sin(ax),cam=3.4;
 // projector: a light cone and two dashed rings under the shape
 const by=cy+.6*S;ctx.globalCompositeOperation='lighter';
 const cone=ctx.createLinearGradient(0,by,0,cy-.6*S);cone.addColorStop(0,'rgba(255,216,92,.14)');cone.addColorStop(.75,'rgba(255,216,92,0)');
 ctx.fillStyle=cone;ctx.beginPath();ctx.moveTo(cx-.8*S,by);ctx.lineTo(cx+.8*S,by);ctx.lineTo(cx+1.15*S,cy-.6*S);ctx.lineTo(cx-1.15*S,cy-.6*S);ctx.closePath();ctx.fill();
 ctx.lineWidth=1.2;[[.95,.15,'rgba(255,216,92,.55)',.02],[.7,.1,'rgba(255,105,47,.7)',-.03]].forEach(([rx,ry,c,v])=>{ctx.strokeStyle=c;ctx.setLineDash([10,7]);ctx.lineDashOffset=T*v;ctx.beginPath();ctx.ellipse(cx,by,rx*S,ry*S,0,0,6.283);ctx.stroke();});ctx.setLineDash([]);
 // glitch: now and then a thin band of the hologram slips sideways
 if(!still&&t>gNext){gUntil=t+130;gNext=t+3500+Math.random()*3000;gy0=Math.random()-.55;gy1=gy0+.05+Math.random()*.06;gdx=(Math.random()<.5?-1:1)*(.04+Math.random()*.05);}
 const gOn=!still&&t<gUntil,scanY=still?9:-.58+((T*.00032)%1)*1.16,scanOn=shoeW>.05||uS>1.9,jit=still?0:.006;
 for(let i=0;i<N;i++){const j=i*3;let e=cl((f-dl[i]*.3)/.7);e=e*e*(3-2*e);
  let x=A[j]+(B[j]-A[j])*e,y=A[j+1]+(B[j+1]-A[j+1])*e,z=A[j+2]+(B[j+2]-A[j+2])*e;
  if(!still){const w=Math.sin(Math.PI*e);x+=w*ox[i];y+=w*oy[i];z+=w*oz[i];x+=jit*Math.sin(T*.0013+ph[i]);y+=jit*Math.cos(T*.0011+ph[i]*1.3);
   if(i<DUST){x+=Math.sin(T*.00021+ph[i])*.08;y+=Math.cos(T*.00017+ph[i])*.05;}}
  const x1=x*ca+z*sa,z1=-x*sa+z*ca,y1=y*cb-z1*sb,z2=y*sb+z1*cb,pf=cam/(cam+z2);
  let X=cx+x1*S*pf;const Y=cy+y1*S*pf;if(gOn&&y1>gy0&&y1<gy1)X+=gdx*S;
  PX[i]=X;PY[i]=Y;const front=z2<0;
  if(i<DUST){PB[i]=front?1:0;PS[i]=1.1;continue;}
  if(scanOn&&Math.abs(y1-scanY)<.022){PB[i]=6;PS[i]=2.3*pf;continue;}
  PB[i]=tone[i]*2+(front?1:0);PS[i]=(small?1.4:1.55)*pf*(tone[i]===1?1.2:1);}
 const AL=[.3,.72];
 for(let b=0;b<7;b++){ctx.fillStyle=b===6?'#ffffff':COL[b>>1];ctx.globalAlpha=b===6?.95:AL[b&1];ctx.beginPath();
  for(let i=0;i<N;i++){if(PB[i]!==b)continue;const s=PS[i];ctx.rect(PX[i]-s/2,PY[i]-s/2,s,s);}ctx.fill();}
 ctx.globalAlpha=1;
 // scan line across the frame
 if(scanOn&&!still){const sy=cy+scanY*S,g=ctx.createLinearGradient(cx-1.2*S,0,cx+1.2*S,0);g.addColorStop(0,'rgba(255,216,92,0)');g.addColorStop(.5,'rgba(255,239,190,.55)');g.addColorStop(1,'rgba(255,216,92,0)');ctx.fillStyle=g;ctx.fillRect(cx-1.2*S,sy-.6,2.4*S,1.2);}
 // callout leader lines, from a point on the shape to the edge of each label
 ctx.globalCompositeOperation='source-over';
 callouts.forEach(c=>{const on=c.s===act&&(act>0||uS>.85);if(on!==c.on){c.on=on;c.el.classList.toggle('on',on);}c.v+=((on?1:0)-c.v)*(still?1:.1);if(c.v<.02)return;const a=anchors[c.s][c.slot];
  const x1=a[0]*ca+a[2]*sa,z1=-a[0]*sa+a[2]*ca,y1=a[1]*cb-z1*sb,z2=a[1]*sb+z1*cb,pf=cam/(cam+z2),X=cx+x1*S*pf,Y=cy+y1*S*pf;
  const ex=Math.max(c.x-6,Math.min(c.x+c.w+6,X)),ey=Math.max(c.y-6,Math.min(c.y+c.h+6,Y));
  ctx.globalAlpha=c.v;ctx.strokeStyle='rgba(255,230,140,.75)';ctx.lineWidth=1;ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(ex,ey);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#faf1ee';ctx.beginPath();ctx.arc(X,Y,2.6,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,216,92,.8)';ctx.beginPath();ctx.arc(X,Y,6+2*Math.sin(T*.004),0,6.283);ctx.stroke();});
 ctx.globalAlpha=1;};

// ---- Run only while the section is on screen
let vis=!('IntersectionObserver' in window);
const loop=t=>{if(vis&&built&&!document.hidden&&(!reduced.matches||need)){need=false;draw(t);}requestAnimationFrame(loop);};
if(!vis)new IntersectionObserver(([e])=>{vis=e.isIntersecting;need=true;},{rootMargin:'200px 0px'}).observe(sec);
addEventListener('scroll',()=>{need=true;},{passive:true});addEventListener('resize',layout);
layout();(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{build();layout();});
build();requestAnimationFrame(loop);
})();
