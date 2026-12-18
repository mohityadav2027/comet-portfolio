// Resume: open the page full size in a dialog; offer the PDF only where this view lets the page hand over a file
(() => {
const lb=document.querySelector('.rs-lb');
const open=()=>{if(lb&&typeof lb.showModal==='function'){lb.showModal();lb.querySelector('.rs-close')?.focus();}};
document.querySelectorAll('[data-resume-open]').forEach(b=>b.addEventListener('click',open));
if(lb){lb.querySelector('.rs-close')?.addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});}
const btns=[...document.querySelectorAll('[data-resume-pdf]')];
if(!btns.length||!window.claude?.use)return;
window.claude.use('downloads').then(dl=>{if(!dl)return;
 btns.forEach(b=>{b.hidden=false;const label=b.innerHTML;
  b.addEventListener('click',async()=>{if(b.disabled)return;b.disabled=true;
   try{const blob=await (await fetch('assets/resume/Mohit-Yadav-Resume.pdf')).blob();await dl.save({filename:'Mohit Yadav - Resume.pdf',data:blob});b.textContent='Saved ✓';setTimeout(()=>{b.innerHTML=label;},2500);}
   catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited'){}else if(['host_unavailable','unavailable','not_granted','capability_disabled','capability_removed'].includes(c)){btns.forEach(x=>x.hidden=true);}else{b.textContent='Download failed';setTimeout(()=>{b.innerHTML=label;},2500);}}
   finally{b.disabled=false;}});});}).catch(()=>{});
})();
