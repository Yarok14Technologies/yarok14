
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'), links=document.querySelector('.navlinks');
 if(toggle&&links) toggle.addEventListener('click',()=>links.classList.toggle('mobile-open'));
 const search=document.querySelector('#catalogueSearch'), filter=document.querySelector('#catalogueFilter'), cards=[...document.querySelectorAll('[data-category]')];
 function apply(){const q=(search?.value||'').toLowerCase(), f=filter?.value||'all';let n=0;cards.forEach(c=>{const ok=(f==='all'||c.dataset.category===f)&&c.innerText.toLowerCase().includes(q);c.style.display=ok?'':'none';if(ok)n++});const e=document.querySelector('.empty');if(e)e.style.display=n?'none':'block'}
 search?.addEventListener('input',apply);filter?.addEventListener('change',apply);
 const form=document.querySelector('#contactForm');
 if(form){form.addEventListener('submit',async ev=>{ev.preventDefault();const endpoint=window.Y14_CONFIG?.appsScriptUrl||'';const status=document.querySelector('#formStatus');if(!endpoint||endpoint.includes('PASTE_')){status.textContent='The enquiry form is not activated yet. Please email info@yarok14.com.';return;}const data=new FormData(form);data.append('source','YAROK14 Website');status.textContent='Submitting your enquiry…';try{await fetch(endpoint,{method:'POST',mode:'no-cors',body:data});status.textContent='Your enquiry has been submitted. If you do not receive an acknowledgement, please email info@yarok14.com.';form.reset()}catch(e){status.textContent='Unable to submit right now. Please email info@yarok14.com.'}})}
});
