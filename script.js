
const toggle = document.getElementById('langToggle');
let currentLang = 'en';

toggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'th' : 'en';
  toggle.textContent = currentLang === 'en' ? 'TH' : 'EN';

  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
});
