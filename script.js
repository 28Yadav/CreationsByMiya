document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.querySelector('.loader');
  if(loader){const hide=()=>loader.classList.add('is-done');window.addEventListener('load',()=>setTimeout(hide,720),{once:true});setTimeout(hide,2400)}
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(menu&&nav)menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰'});
  document.querySelectorAll('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());
  const form=document.querySelector('.inquiry-form');
  if(form)form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const message=[`Hi Miya! I’d love to plan a celebration.`,`Name: ${data.get('name')}`,`Email: ${data.get('email')}`,`What we're celebrating: ${data.get('occasion')}`,`Details: ${data.get('details')}`].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
    const status=form.querySelector('.form-status');
    if(status)status.textContent='Your message is ready in WhatsApp. Choose a contact and tap send.';
  });
});
