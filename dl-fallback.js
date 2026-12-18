// Outside claude.ai: make PDF buttons plain downloads
(()=>{if(window.claude?.use)return;
document.querySelectorAll('[data-pdf],[data-resume-pdf]').forEach(b=>{
 const href=b.dataset.pdf||'assets/resume/Mohit-Yadav-Resume.pdf';
 const name=b.dataset.name||'Mohit Yadav - Resume.pdf';
 b.hidden=false;b.addEventListener('click',()=>{const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();});
});})();
