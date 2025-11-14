// Simple interactivity: set years, contact form save to localStorage
(function(){
  const years = document.querySelectorAll('[id^="year"]');
  const y = new Date().getFullYear();
  years.forEach(e => e.textContent = y);

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('cname').value.trim();
      const email = document.getElementById('cemail').value.trim();
      const msg = document.getElementById('cmessage').value.trim();
      const status = document.getElementById('status');
      if (!name || !email || !msg) {
        status.textContent = 'Please fill all fields.';
        return;
      }
      const messages = JSON.parse(localStorage.getItem('nk_messages') || '[]');
      messages.unshift({name,email,msg,time: new Date().toLocaleString()});
      localStorage.setItem('nk_messages', JSON.stringify(messages));
      status.textContent = 'Message saved locally. Thank you!';
      contactForm.reset();
    });
  }
})();
