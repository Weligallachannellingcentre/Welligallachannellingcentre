const langToggle = document.getElementById('langToggle');
let currentLang = 'en';
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en][data-si]').forEach((el) => {
    el.textContent = el.dataset[lang];
  });
  langToggle.textContent = lang === 'en' ? 'සිංහල' : 'English';
  langToggle.setAttribute('aria-label', lang === 'en' ? 'Switch to Sinhala' : 'Switch to English');
}
langToggle.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'si' : 'en'));
document.getElementById('year').textContent = new Date().getFullYear();
