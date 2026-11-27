(() => {
 const selector=document.getElementById('language');
 const isUr=()=>document.documentElement.lang==='ur';
 const msg=(en,ur)=>isUr()?ur:en;
 function setLanguage(lang){
  lang=lang==='ur'?'ur':'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ur'?'rtl':'ltr';selector.value=lang;
  document.querySelectorAll('[data-en][data-ur]').forEach(el=>el.textContent=el.dataset[lang]);
  document.title=msg('Madarsa Imdadul Uloom — Saharsa','مدرسہ امداد العلوم — سہرسہ');
  document.querySelector('.navbar-toggler').setAttribute('aria-label',msg('Toggle navigation','مینو کھولیں یا بند کریں'));
  document.getElementById('scrollTop').setAttribute('aria-label',msg('Scroll to top','اوپر جائیں'));
  document.getElementById('admissionStatus').textContent='';document.getElementById('formStatus').textContent='';
  try{localStorage.setItem('madarsa-language',lang)}catch(e){}
  if(window.AOS) AOS.refresh();
 }
 let saved='en';try{saved=localStorage.getItem('madarsa-language')||'en'}catch(e){} setLanguage(saved);
 selector.addEventListener('change',()=>setLanguage(selector.value));
 document.querySelectorAll('[data-course]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('course').value=link.dataset.course;}));
 function downloadText(filename,content){const url=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 document.getElementById('dob').max=new Date().toISOString().slice(0,10);
 document.getElementById('admissionForm').addEventListener('submit',e=>{
  e.preventDefault();const form=e.currentTarget; if(!form.reportValidity())return;
  const fields=Array.from(form.querySelectorAll('input,select,textarea')).map(el=>`${form.querySelector('label[for="'+el.id+'"]').textContent}: ${el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.value}`);
  downloadText('madarsa-admission.txt',[msg('Madarsa Imdadul Uloom — Admission application','مدرسہ امداد العلوم — داخلہ درخواست'),msg('Demo application — not submitted','نمونہ درخواست — جمع نہیں ہوئی'),'',...fields].join('\n'));
  document.getElementById('admissionStatus').textContent=msg('Application prepared. Bring the downloaded copy to the office.','درخواست تیار ہے۔ ڈاؤن لوڈ شدہ نقل دفتر میں لائیں۔');
 });
 document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();e.stopImmediatePropagation(); const form=e.currentTarget;if(!form.reportValidity())return;
  const values=['cf-name','cf-email','cf-subject','cf-message'].map(id=>`${form.querySelector('label[for="'+id+'"]').textContent}: ${document.getElementById(id).value}`);
  downloadText('madarsa-contact-message.txt',values.join('\n'));document.getElementById('formStatus').textContent=msg('Message downloaded only. Nothing has been sent.','پیغام صرف ڈاؤن لوڈ ہوا ہے۔ کچھ بھی ارسال نہیں ہوا۔');
 },true);
 // Keep content visible when the optional external animation library is unavailable.
 if(!window.AOS) document.querySelectorAll('[data-aos]').forEach(el=>el.removeAttribute('data-aos'));
})();
