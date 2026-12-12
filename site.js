(function(){
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => { if(a.getAttribute('href') === cur) a.classList.add('act'); });
  window.setSiteLang = function(l){
    localStorage.setItem('ttp_lang', l);
    if(l === 'it'){ document.cookie = 'googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'; location.reload(); return; }
    document.cookie = 'googtrans=/it/' + l + ';path=/';
    const sel = document.querySelector('.goog-te-combo');
    if(sel){ sel.value = l; sel.dispatchEvent(new Event('change')); } else { location.reload(); }
  };
  window.googleTranslateElementInit = function(){
    new google.translate.TranslateElement({pageLanguage:'it', includedLanguages:'en,es,fr,de,pt,ru,ar,ro,pl,nl', autoDisplay:false}, 'gt_el');
  };
  window.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav-links');
    if(nav && !document.getElementById('langPick')){
      const s = document.createElement('select');
      s.id = 'langPick';
      s.style.cssText = 'background:#0F172A;color:#67E8F9;border:1px solid #22D3EE;border-radius:9px;padding:6px 10px;font-weight:800;font-size:12.5px;cursor:pointer';
      [['it','🇮🇹 IT'],['en','🇬🇧 EN'],['es','🇪🇸 ES'],['fr','🇫🇷 FR'],['de','🇩🇪 DE'],['pt','🇵🇹 PT']].forEach(([v,t])=>{
        const o = document.createElement('option'); o.value=v; o.textContent=t; s.appendChild(o);
      });
      const saved = localStorage.getItem('ttp_lang') || 'it';
      s.value = saved;
      s.onchange = () => setSiteLang(s.value);
      nav.appendChild(s);
    }
    const gDiv = document.createElement('div'); gDiv.id = 'gt_el'; gDiv.style.display = 'none'; document.body.appendChild(gDiv);
    const sc = document.createElement('script'); sc.src = 'https://google.com'; document.body.appendChild(sc);
    setTimeout(() => {
      const slot = document.querySelector('.ad-slot');
      if(slot && (slot.offsetHeight === 0 || getComputedStyle(slot).display === 'none')){
        const ab = document.getElementById('abNotice');
        if(ab && !sessionStorage.getItem('ab_closed')) ab.style.display = 'flex';
      }
    }, 1500);
  });
})();