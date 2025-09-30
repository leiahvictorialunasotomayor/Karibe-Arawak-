// Simple language toggle. Shows elements with class `lang-en` or `lang-es`.
// Persists choice in localStorage.
(function(){
  const btnEn = document.getElementById('btn-en');
  const btnEs = document.getElementById('btn-es');
  function setLang(lang){
    document.documentElement.lang = (lang === 'es') ? 'es' : 'en';
    document.querySelectorAll('.lang-en').forEach(el => el.style.display = (lang === 'en') ? '' : 'none');
    document.querySelectorAll('.lang-es').forEach(el => el.style.display = (lang === 'es') ? '' : 'none');
    btnEn.setAttribute('aria-pressed', lang === 'en');
    btnEs.setAttribute('aria-pressed', lang === 'es');
    localStorage.setItem('karibe_lang', lang);
  }
  btnEn.addEventListener('click', ()=> setLang('en'));
  btnEs.addEventListener('click', ()=> setLang('es'));
  // Initialize from localStorage or browser language
  const saved = localStorage.getItem('karibe_lang');
  if(saved) setLang(saved);
  else {
    const browser = (navigator.language || navigator.userLanguage || 'en').slice(0,2);
    setLang((browser === 'es') ? 'es' : 'en');
  }
})();
