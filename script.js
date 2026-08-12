const menu=document.querySelector('.menu'), nav=document.querySelector('.nav nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

document.getElementById('trackForm').addEventListener('submit', e=>{
  e.preventDefault();
  const n=document.getElementById('tracking').value.trim();
  document.getElementById('trackResult').textContent =
    `Reference ${n}: This demo tracking page is ready to connect to your live shipment database/API.`;
});

document.getElementById('quoteForm').addEventListener('submit', e=>{
  e.preventDefault();
  const data=new FormData(e.target);
  const subject=encodeURIComponent('Freight Forwarding Quote Request - '+data.get('name'));
  const body=encodeURIComponent(
`Name: ${data.get('name')}
Contact: ${data.get('phone')}
Email: ${data.get('email')}
Service: ${data.get('service')}
Origin: ${data.get('origin')}
Destination: ${data.get('destination')}
Cargo Details: ${data.get('cargo')||'N/A'}`
  );
  // Replace the email address below with your real business email.
  window.location.href=`mailto:pmtinternatioalfreightforward@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('quoteResult').textContent='Your email app should open with the quote request prepared. The quote request is prepared in your email app.';
});
