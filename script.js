const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const form=document.getElementById('quoteForm');
const msg=document.getElementById('formMessage');
form.addEventListener('submit',async(e)=>{
  e.preventDefault();
  msg.style.color='#f36a18';
  msg.textContent='Sending your inquiry...';
  try{
    const r=await fetch('https://formsubmit.co/ajax/pmtinternatioalfreightforward@gmail.com',{
      method:'POST',
      headers:{Accept:'application/json'},
      body:new FormData(form)
    });
    if(!r.ok) throw new Error('send failed');
    form.reset();
    msg.style.color='#087a63';
    msg.textContent='Thank you! Your quote request has been sent to PMT.';
  }catch(err){
    msg.style.color='#c54d10';
    msg.innerHTML='Automatic sending failed. Please email <a href="mailto:pmtinternatioalfreightforward@gmail.com">pmtinternatioalfreightforward@gmail.com</a>.';
  }
});
