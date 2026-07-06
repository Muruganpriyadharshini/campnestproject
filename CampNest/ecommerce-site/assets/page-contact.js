document.addEventListener('DOMContentLoaded', ()=>{
  initChrome('contact.html');

  const form = document.getElementById('contactForm');
  const rules = {
    name: v=>v.trim().length>=2,
    email: v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    subject: v=>v.trim().length>=3,
    message: v=>v.trim().length>=10,
  };
  form.addEventListener('submit', e=>{
    e.preventDefault();
    let valid = true;
    Object.keys(rules).forEach(name=>{
      const input = form.querySelector(`[name="${name}"]`);
      const wrap = form.querySelector(`[data-field="${name}"]`);
      const ok = rules[name](input.value);
      wrap.classList.toggle('error', !ok);
      if(!ok) valid = false;
    });
    if(!valid){ showToast('Please fix the highlighted fields'); return; }
    showToast("Message sent — we'll reply within 2 business days");
    form.reset();
  });
});
