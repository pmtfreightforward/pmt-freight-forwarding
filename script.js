const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');

menu.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const quoteForm = document.getElementById('quoteForm');
const quoteResult = document.getElementById('quoteResult');

quoteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  quoteResult.textContent = 'Sending your quote request...';

  try {
    const response = await fetch('https://formsubmit.co/ajax/pmtinternatioalfreightforward@gmail.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(quoteForm)
    });

    if (!response.ok) throw new Error('Submission failed');

    quoteForm.reset();
    quoteResult.textContent = 'Thank you! Your quote request has been sent to PMT. We will get back to you as soon as possible.';
  } catch (error) {
    quoteResult.textContent = 'We could not send the form right now. Please email pmtinternatioalfreightforward@gmail.com or call 0915 064 7140.';
  }
});
