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


// A link to something inside a closed panel opens that panel first
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;
 const t=document.getElementById(a.hash.slice(1)),p=t&&t.closest('.xp');if(p&&p.hidden)tiles.find(x=>x.getAttribute('aria-controls')===p.id)?.click();},true);
}
