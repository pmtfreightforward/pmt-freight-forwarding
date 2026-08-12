const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#navMenu");
toggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",open?"true":"false");
});

document.querySelectorAll("#navMenu a").forEach(link=>{
  link.addEventListener("click",()=>nav.classList.remove("open"));
});

const form=document.querySelector("#quoteForm");
const message=document.querySelector("#formMessage");

form.addEventListener("submit",async(e)=>{
  e.preventDefault();
  message.style.color="#f36a18";
  message.textContent="Sending your inquiry...";
  try{
    const response=await fetch("https://formsubmit.co/ajax/pmtinternatioalfreightforward@gmail.com",{
      method:"POST",
      headers:{Accept:"application/json"},
      body:new FormData(form)
    });
    if(!response.ok) throw new Error("Unable to submit");
    form.reset();
    message.style.color="#16805a";
    message.textContent="Thank you! Your quote request has been sent to PMT.";
  }catch(error){
    message.style.color="#c94f12";
    message.innerHTML='Unable to send automatically. Please email <a href="mailto:pmtinternatioalfreightforward@gmail.com">pmtinternatioalfreightforward@gmail.com</a> or call 0915 064 7140.';
  }
});
