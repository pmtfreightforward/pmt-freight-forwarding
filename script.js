const menu=document.querySelector('.hamburger');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const form=document.getElementById('quoteForm');
const msg=document.getElementById('formMessage');

form.addEventListener('submit',async(e)=>{
  e.preventDefault();
  msg.style.color='#ed5b17';
  msg.textContent='Sending your inquiry...';
  try{
    const res=await fetch('https://formsubmit.co/ajax/pmtinternatioalfreightforward@gmail.com',{
      method:'POST',
      headers:{'Accept':'application/json'},
      body:new FormData(form)
    });
    if(!res.ok) throw new Error('Submission failed');
    form.reset();
    msg.style.color='#16805a';
    msg.textContent='Thank you! Your inquiry was sent to PMT International Freight Forwarding Services.';
  }catch(err){
    msg.style.color='#c84d17';
    msg.innerHTML='The online form could not send right now. Please email <a href="mailto:pmtinternatioalfreightforward@gmail.com">pmtinternatioalfreightforward@gmail.com</a> or call 0915 064 7140.';
  }
});
