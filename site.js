(function(){
  if(!document.getElementById('tvbNavAlignCss')){
    var s = document.createElement('style');
    s.id = 'tvbNavAlignCss';
    s.textContent = '.topbar .nav-inner{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:nowrap}.topbar .brand{flex-shrink:0;white-space:nowrap}.topbar nav,.topbar .nav-links{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;min-width:0}.topbar nav a,.topbar .nav-links a{font-size:13px;white-space:nowrap}.topbar .lang-sel,.topbar .btn-gold{flex-shrink:0;white-space:nowrap}';
    document.head.appendChild(s);
  }
})();
(function(){
  if(!document.getElementById('tvboxAdSlotCss')){
    var st = document.createElement('style');
    st.id = 'tvboxAdSlotCss';
    st.textContent = '.ad-slot{display:flex;align-items:center;justify-content:center;min-height:90px;max-width:760px;margin:22px auto;padding:12px 16px;border-radius:12px;background:rgba(255,255,255,0.025);border:1px dashed rgba(226,177,91,0.38);color:#9898A2;font-size:12.5px;font-weight:700;letter-spacing:.3px;text-align:center}';
    document.head.appendChild(st);
  }
})();
(function(){
  var path = (window.location.pathname || '').toLowerCase();
  var isToolPage = /(tool-|tools\.html|qr\.html|skinstudio\.html|store\.html|store-cat-)/.test(path);
  var gateTriggered = false;

  function renderGate(){
    if(gateTriggered) return;
    gateTriggered = true;
    var m = document.querySelector('main');
    if(m) m.innerHTML = '';
    document.querySelectorAll('.sk-shell, .tool-box, input, textarea, select').forEach(function(el){
      if(!el.closest('#tvboxAdGate')) el.remove();
    });
    function mountOv(){
      if(document.getElementById('tvboxAdGate')) return;
      var ov = document.createElement('div');
      ov.id = 'tvboxAdGate';
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(10,10,12,0.96);backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:24px;';
      ov.innerHTML = '<div style="max-width:480px;width:100%;background:#131317;border:1px solid rgba(226,177,91,0.5);border-radius:18px;padding:28px;box-shadow:0 24px 64px rgba(0,0,0,0.8);text-align:center;color:#F4F4F6">' +
        '<div style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(226,177,91,0.12);border:1px solid rgba(226,177,91,0.35);color:#E2B15B;font-size:11.5px;font-weight:800;margin-bottom:14px">PROTEZIONE STRUMENTI GRATUITI</div>' +
        '<h2 style="font-size:22px;font-weight:800;margin:0 0 10px">Disattiva AdBlock per usare i Tool</h2>' +
        '<p style="color:#9898A2;font-size:14px;line-height:1.6;margin:0 0 18px">Rilevato blocco annunci attivo (AdBlock, uBlock, Brave Shields o DNS). Questi strumenti restano gratuiti grazie a 2 banner discreti: disattiva il blocco su questo sito per sbloccare la pagina.</p>' +
        '<div style="background:#1A1A20;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:14px;text-align:left;font-size:13px;color:#D4D4DC;margin-bottom:20px;line-height:1.6">' +
        '1. Metti in pausa <b>AdBlock / Brave Shields</b> su questo dominio.<br>' +
        '2. Premi <b>Ho disattivato &mdash; Ricarica</b>.<br>' +
        '3. Oppure usa l&apos;<b>App Tools dedicata No Ads</b> inclusa nella Versione PRO.</div>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
        '<button onclick="window.location.reload()" style="background:linear-gradient(180deg,#E2B15B,#C5923A);color:#111;border:none;border-radius:10px;padding:11px 20px;font-weight:800;font-size:13.5px;cursor:pointer">&#128260; Ho disattivato &mdash; Ricarica</button>' +
        '<a href="download.html" style="background:#1A1A20;color:#E2B15B;border:1px solid rgba(226,177,91,0.35);border-radius:10px;padding:11px 16px;font-weight:800;font-size:13.5px;text-decoration:none">&#128142; Versione PRO (No Ads)</a>' +
        '</div></div>';
      document.body.appendChild(ov);
    }
    mountOv();
    setInterval(mountOv, 1200);
  }

  function showGentleToast(){
    if(gateTriggered || sessionStorage.getItem('tvbox_ab_info_ok')) return;
    gateTriggered = true;
    var toast = document.createElement('div');
    var wrap = document.createElement('div');
    wrap.id = 'tvboxAbToast';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,8,14,0.45);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);';
    wrap.innerHTML = '<div style="width:100%;max-width:480px;background:rgba(16,18,26,0.78);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(226,177,91,0.5);border-radius:18px;padding:24px 26px;box-shadow:0 24px 60px rgba(0,0,0,0.7),0 0 0 1px rgba(255,255,255,0.06) inset;color:#F4F4F6;font-family:inherit;"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><strong style="color:#E2B15B;font-size:17px;letter-spacing:-0.01em">🛡️ Un piccolo gesto per supportarci</strong><button id="abCloseX" style="background:rgba(255,255,255,0.06);border:none;border-radius:8px;color:#CBD5E1;font-size:16px;cursor:pointer;padding:4px 9px">✕</button></div><p style="color:#CBD5E1;margin:0 0 20px;font-size:14.5px;line-height:1.6">Usiamo solo banner discreti e zero pop-up invasivi per offrire app e guide gratuite. Se ti fa piacere, consenti gli annunci su questo sito (necessario per usare i Tool Web).</p><div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button id="abLaterBtn" style="background:rgba(255,255,255,0.06);color:#E2E8F0;border:1px solid rgba(255,255,255,0.14);border-radius:10px;padding:10px 16px;font-weight:700;font-size:13.5px;cursor:pointer">Continua lettura</button><button onclick="window.location.reload()" style="background:linear-gradient(180deg,#E2B15B,#C5923A);color:#111;border:none;border-radius:10px;padding:10px 18px;font-weight:800;font-size:13.5px;cursor:pointer">Ho consentito &bull; Ricarica</button></div></div>';
    document.body.appendChild(wrap);
    function dismiss(){ sessionStorage.setItem('tvbox_ab_info_ok','1'); wrap.remove(); }
    document.getElementById('abCloseX').onclick = dismiss;
    document.getElementById('abLaterBtn').onclick = dismiss;
  }

  function onDetected(){
    if(isToolPage) renderGate();
    else showGentleToast();
  }

  function runCheck(){
    var b = document.createElement('div');
    b.className = 'adsbygoogle adsbox ad-banner ad-placement';
    b.style.cssText = 'position:fixed;left:-9999px;width:16px;height:16px;';
    document.body.appendChild(b);
    var domBlocked = (b.offsetHeight === 0 || b.clientHeight === 0 || window.getComputedStyle(b).display === 'none');
    b.remove();
    var slot = document.querySelector('.ad-slot');
    if(slot && (slot.offsetHeight === 0 || window.getComputedStyle(slot).display === 'none')) domBlocked = true;
    if(domBlocked){ onDetected(); return; }

    var b2 = document.createElement("ins"); b2.className = "adsbygoogle"; b2.style.cssText = "display:block;width:16px;height:16px;position:fixed;left:-9999px"; document.body.appendChild(b2); var insBlk = (b2.offsetHeight === 0 || window.getComputedStyle(b2).display === "none"); b2.remove(); if(insBlk) onDetected();
    try {
      fetch('https://googlesyndication.com', { mode: 'no-cors', cache: 'no-store' })
        .catch(function(){ onDetected(); });
    } catch(e) { onDetected(); }
  }

  if(document.readyState === 'complete' || document.readyState === 'interactive'){
    setTimeout(runCheck, 350);
  } else {
    window.addEventListener('DOMContentLoaded', function(){ setTimeout(runCheck, 350); });
  }
})();
(function(){
  if(window.__tvbI18nLoaded) return;
  window.__tvbI18nLoaded = true;

  var LANGS = [
    ['it','🇮🇹 IT'],['en','🇬🇧 EN'],['es','🇪🇸 ES'],['fr','🇫🇷 FR'],
    ['de','🇩🇪 DE'],['pt','🇵🇹 PT'],['ru','🇷🇺 RU'],['ar','🇸🇦 AR'],
    ['hi','🇮🇳 HI'],['zh','🇨🇳 ZH'],['pl','🇵🇱 PL'],['tr','🇹🇷 TR'],['nl','🇳🇱 NL']
  ];
  var SUPPORTED = LANGS.map(function(x){ return x[0]; });

  // Etichette menu brevi per evitare qualsiasi sbordo della barra superiore
  var NAV_SHORT = {
    en: {'Panoramica':'Overview','Guida 8 Step':'Guide','Strumenti Web':'Web Tools','Store Addon (.ttp)':'Addon Store','Tecnologia':'Tech','Gallery & Video':'Gallery','Scarica App':'Download','Lavora con noi':'Work with us'},
    es: {'Panoramica':'Inicio','Guida 8 Step':'Guía','Strumenti Web':'Herramientas','Store Addon (.ttp)':'Tienda .ttp','Tecnologia':'Tecnología','Gallery & Video':'Galería','Scarica App':'Descargar','Lavora con noi':'Trabaja con nosotros'},
    fr: {'Panoramica':'Aperçu','Guida 8 Step':'Guide','Strumenti Web':'Outils Web','Store Addon (.ttp)':'Boutique .ttp','Tecnologia':'Technologie','Gallery & Video':'Galerie','Scarica App':'Télécharger'},
    de: {'Panoramica':'Überblick','Guida 8 Step':'Anleitung','Strumenti Web':'Web-Tools','Store Addon (.ttp)':'Addon-Store','Tecnologia':'Technik','Gallery & Video':'Galerie','Scarica App':'Download','Lavora con noi':'Work with us'},
    pt: {'Panoramica':'Visão Geral','Guida 8 Step':'Guia','Strumenti Web':'Ferramentas','Store Addon (.ttp)':'Loja .ttp','Tecnologia':'Tecnologia','Gallery & Video':'Galeria','Scarica App':'Baixar','Lavora con noi':'Trabalhe conosco'},
    ru: {'Panoramica':'Обзор','Guida 8 Step':'Гид','Strumenti Web':'Инструменты','Store Addon (.ttp)':'Магазин','Tecnologia':'Технология','Gallery & Video':'Галерея','Scarica App':'Скачать'},
    ar: {'Panoramica':'نظرة عامة','Guida 8 Step':'الدليل','Strumenti Web':'الأدوات','Store Addon (.ttp)':'المتجر','Tecnologia':'التقنية','Gallery & Video':'المعرض','Scarica App':'تحميل'},
    hi: {'Panoramica':'परिचय','Guida 8 Step':'गाइड','Strumenti Web':'टूल्स','Store Addon (.ttp)':'स्टोर','Tecnologia':'तकनीक','Gallery & Video':'गैलरी','Scarica App':'डाउनलोड'},
    zh: {'Panoramica':'概览','Guida 8 Step':'指南','Strumenti Web':'工具','Store Addon (.ttp)':'插件商店','Tecnologia':'技术','Gallery & Video':'画廊','Scarica App':'下载'},
    pl: {'Panoramica':'Przegląd','Guida 8 Step':'Poradnik','Strumenti Web':'Narzędzia','Store Addon (.ttp)':'Sklep .ttp','Tecnologia':'Technologia','Gallery & Video':'Galeria','Scarica App':'Pobierz','Lavora con noi':'WspÃ³Å‚praca'},
    tr: {'Panoramica':'Genel Bakış','Guida 8 Step':'Rehber','Strumenti Web':'Araçlar','Store Addon (.ttp)':'Mağaza','Tecnologia':'Teknoloji','Gallery & Video':'Galeri','Scarica App':'İndir'},
    nl: {'Panoramica':'Overzicht','Guida 8 Step':'Gids','Strumenti Web':'Webtools','Store Addon (.ttp)':'Addon Store','Tecnologia':'Techniek','Gallery & Video':'Galerij','Scarica App':'Download','Lavora con noi':'Work with us'}
  };

  var KEEP_TERMS = ['TvBox Total Player','Skin Studio','Android TV','Google TV','Web App Console','Web App','Total Free Store','FAQ'];
  function maskTerms(s){
    var out = s;
    KEEP_TERMS.forEach(function(t, i){ out = out.split(t).join('__TVB_K' + i + '__'); });
    return out;
  }
  function unmaskTerms(s){
    var out = s;
    KEEP_TERMS.forEach(function(t, i){ out = out.replace(new RegExp('__\\s*TVB_K' + i + '\\s*__', 'gi'), t); });
    return out;
  }

  function detectOsLang(){
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || 'en'];
    for(var i=0; i<list.length; i++){
      var code = String(list[i] || '').toLowerCase().slice(0,2);
      if(SUPPORTED.indexOf(code) !== -1) return code;
    }
    return 'en';
  }

  var textNodes = [];
  function collectTextNodes(){
    textNodes = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while((n = w.nextNode())){
      var p = n.parentElement;
      if(!p || /^(SCRIPT|STYLE|SELECT|OPTION|CODE|PRE|TEXTAREA)$/.test(p.tagName)) continue;
      if(p.closest('.brand, .notranslate')) continue;
      if(!n.nodeValue || !n.nodeValue.trim()) continue;
      n.__origIt = n.nodeValue;
      n.__inTopbar = !!p.closest('.topbar');
      textNodes.push(n);
    }
  }

  function applyCache(lang){
    var raw = localStorage.getItem('tvb_tr_v3_' + lang);
    var map = {};
    if(raw){ try{ map = JSON.parse(raw); }catch(_){} }
    var shortMap = NAV_SHORT[lang] || {};
    var hit = 0;
    textNodes.forEach(function(n){
      var k = n.__origIt.trim();
      if(n.__inTopbar && shortMap[k]){
        n.nodeValue = n.__origIt.replace(k, shortMap[k]);
        hit++;
      } else if(map[k]){
        n.nodeValue = n.__origIt.replace(k, map[k]);
        hit++;
      }
    });
    return hit > 0;
  }

  async function translatePageTo(lang){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    if(!textNodes.length) collectTextNodes();
    if(lang === 'it'){
      textNodes.forEach(function(n){ n.nodeValue = n.__origIt; });
      return;
    }
    applyCache(lang);
    var cache = {};
    try{ cache = JSON.parse(localStorage.getItem('tvb_tr_v3_' + lang) || '{}'); }catch(_){}
    var shortMap = NAV_SHORT[lang] || {};
    var missing = [];
    textNodes.forEach(function(n){
      var k = n.__origIt.trim();
      if(n.__inTopbar && shortMap[k]) return;
      if(k.length >= 2 && !cache[k] && missing.indexOf(k) === -1) missing.push(k);
    });
    if(!missing.length) return;

    var trUrl = ['https://','translate.','googleapis.com','/translate_a/single?client=gtx&sl=it&tl='].join('');
    for(var i=0; i<missing.length; i+=25){
      var batch = missing.slice(i, i+25);
      var sep = ' ||| ';
      var q = encodeURIComponent(batch.map(maskTerms).join(sep));
      try{
        var res = await fetch(trUrl + lang + '&dt=t&q=' + q);
        var data = await res.json();
        var joined = (data && data[0]) ? data[0].map(function(x){ return x[0] || ''; }).join('') : '';
        var parts = joined.split(/\s*\|\|\|\s*/);
        batch.forEach(function(orig, idx){
          if(parts[idx] && parts[idx].trim()) cache[orig] = unmaskTerms(parts[idx].trim());
        });
        localStorage.setItem('tvb_tr_v3_' + lang, JSON.stringify(cache));
        applyCache(lang);
      }catch(_){}
    }
  }

  function initLangSelector(){
    var sel = document.getElementById('langSelect');
    if(!sel){
      var nav = document.querySelector('.nav-inner, header nav, .topbar .wrap');
      if(nav){
        sel = document.createElement('select');
        sel.id = 'langSelect';
        sel.className = 'lang-sel';
        sel.setAttribute('aria-label', 'Language');
        sel.style.cssText = 'background:#16161D;color:#F4F4F6;border:1px solid rgba(255,255,255,0.16);border-radius:8px;padding:6px 8px;font-size:12px;font-weight:700;cursor:pointer;flex-shrink:0';
        nav.appendChild(sel);
      }
    }
    if(!sel) return;
    sel.innerHTML = LANGS.map(function(l){ return '<option value="'+l[0]+'">'+l[1]+'</option>'; }).join('');
    var manual = localStorage.getItem('tvb_site_lang_manual');
    var activeLang = (manual && SUPPORTED.indexOf(manual) !== -1) ? manual : detectOsLang();
    sel.value = activeLang;
    collectTextNodes();
    if(activeLang !== 'it') translatePageTo(activeLang);

    sel.addEventListener('change', function(){
      localStorage.setItem('tvb_site_lang_manual', sel.value);
      translatePageTo(sel.value);
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLangSelector);
  else initLangSelector();
})();
/* TVB_BURGER_INIT */
(function(){
  function initBurger(){
    var ni = document.querySelector('.nav-inner');
    var nav = document.querySelector('nav.main-nav');
    if (!ni || !nav || document.getElementById('tvbBurgerBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'tvbBurgerBtn';
    btn.className = 'tvb-burger';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menu');
    btn.textContent = '☰';
    ni.insertBefore(btn, ni.firstChild);

    var drawer = document.createElement('div');
    drawer.id = 'tvbMobileDrawer';
    drawer.style.cssText = 'display:none;position:fixed;inset:60px 0 0 0;z-index:999999;background:rgba(11,13,20,0.96);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);padding:16px;overflow-y:auto;border-top:1px solid rgba(226,177,91,0.4);';
    var box = document.createElement('div');
    box.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-width:480px;margin:0 auto;';
    nav.querySelectorAll('a').forEach(function(a){
      var cl = a.cloneNode(true);
      cl.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.09);color:#F4F4F6;font-size:15px;font-weight:700;text-decoration:none;';
      cl.innerHTML = '<span>' + a.textContent + '</span><span style="color:#E2B15B">›</span>';
      box.appendChild(cl);
    });
    var tgLink = document.createElement('a');
    tgLink.href = 'https://t.me/tvboxtotalplayer';
    tgLink.target = '_blank';
    tgLink.rel = 'noopener';
    tgLink.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:6px;padding:13px 16px;border-radius:12px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.35);color:#38BDF8;font-size:14.5px;font-weight:800;text-decoration:none;';
    tgLink.innerHTML = '<span>📢 Canale Telegram @tvboxtotalplayer</span><span>↗</span>';
    box.appendChild(tgLink);
    drawer.appendChild(box);
    document.body.appendChild(drawer);

    function toggle(force){
      var open = typeof force === 'boolean' ? force : drawer.style.display === 'none';
      drawer.style.display = open ? 'block' : 'none';
      btn.textContent = open ? '✕' : '☰';
    }
    btn.onclick = function(e){ e.stopPropagation(); toggle(); };
    drawer.onclick = function(e){ if (e.target === drawer) toggle(false); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBurger);
  else initBurger();
})();

/* TVB_ANTI_CUT_ATTRIBUTION */
(function(){
  function getCk(n){ var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)')); return m?decodeURIComponent(m[1]):''; }
  function setCk(n,v){ document.cookie=n+'='+encodeURIComponent(v)+'; path=/; max-age=315360000; SameSite=Lax'; }
  var pid = localStorage.getItem('tvb_partner_id') || getCk('tvb_ref_pid') || '';
  if (pid) {
    localStorage.setItem('tvb_partner_id', pid);
    setCk('tvb_ref_pid', pid);
  } else if (document.referrer) {
    try {
      var refHost = new URL(document.referrer).hostname.replace(/^www\./,'').toLowerCase();
      if (refHost && refHost.indexOf('tvboxtotalplayer') === -1) {
        fetch('https://tvbox-license-api.tvboxtotalplayer.workers.dev/partner-ref', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ referrer: document.referrer, host: refHost })
        }).then(function(r){ return r.json(); }).then(function(d){
          if (d && d.partner) {
            localStorage.setItem('tvb_partner_id', d.partner);
            setCk('tvb_ref_pid', d.partner);
          }
        }).catch(function(){});
      }
    } catch(_){}
  }
})();

/* TVB_PARTNER_TRACK */
(function(){
  var pid = localStorage.getItem('tvb_partner_id') || '';
  var pts = parseInt(localStorage.getItem('tvb_partner_ts') || '0', 10);
  if (!pid) return;
  var slots = document.querySelectorAll('.ad-slot').length || 1;
  var isNewVisit = !sessionStorage.getItem('tvb_pv_sent');
  if (isNewVisit) sessionStorage.setItem('tvb_pv_sent', '1');
  fetch('https://tvbox-license-api.tvboxtotalplayer.workers.dev/partner-hit', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ partner: pid, visit: isNewVisit ? 1 : 0, views: slots })
  }).catch(function(){});
})();
/* TVB_COLLAB_RIBBON */
(function(){
  if (location.pathname.indexOf('collabora.html') !== -1 || location.pathname.indexOf('partner.html') !== -1) return;
  function addRib(){
    var hd = document.querySelector('header.topbar'); if (!hd || document.getElementById('tvbCollabRib')) return;
    var d = document.createElement('div'); d.id = 'tvbCollabRib';
    d.style.cssText = 'background:linear-gradient(90deg,rgba(226,177,91,0.14),rgba(56,189,248,0.10),rgba(226,177,91,0.14));border-bottom:1px solid rgba(226,177,91,0.32);padding:7px 14px;text-align:center;font-size:12.5px;';
    d.innerHTML = '<a href="collabora.html" style="color:#F6D992;font-weight:800;text-decoration:none">🤝 Lavora con noi &amp; Affiliazione: cerchiamo Partner Social &amp; Creator in tutto il mondo &bull; <span style="text-decoration:underline;color:#fff">Scopri i requisiti &rarr;</span></a>';
    hd.insertAdjacentElement('afterend', d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addRib); else addRib();
})();

(function(){
  function addFootContact(){
    var ft = document.querySelector('footer.site-foot .wrap');
    if(!ft || document.getElementById('tvbFootContact')) return;
    var p = document.createElement('div');
    p.id = 'tvbFootContact';
    p.style.cssText = 'margin-top:10px;font-size:12.5px;color:#94A3B8;text-align:center';
    p.innerHTML = 'Contatti ufficiali: <a href="mailto:support@tvboxtotalplayer.com" style="color:#E2B15B">support@tvboxtotalplayer.com</a> &bull; <a href="recensioni.html" style="color:#38BDF8;font-weight:700">Recensioni &amp; Supporto 24h</a> &bull; <a href="privacy.html" style="color:#cbd5e1">Privacy &amp; Cookie Policy</a> &bull; <a href="terms.html" style="color:#cbd5e1">Termini di Servizio</a>';
    ft.appendChild(p);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', addFootContact); else addFootContact();
})();


(function(){
  if(document.getElementById('tvbMobileRespCss')) return;
  var st = document.createElement('style');
  st.id = 'tvbMobileRespCss';
  st.textContent = '@media(max-width:860px){' +
    'html,body{overflow-x:hidden!important;max-width:100vw!important}' +
    '.wrap,.p-box,.tool-box,.sk-shell{padding-left:12px!important;padding-right:12px!important;box-sizing:border-box!important}' +
    '[style*="grid-template-columns"]{grid-template-columns:1fr!important}' +
    '.kpi-grid,#aTotBar{grid-template-columns:repeat(2,1fr)!important}' +
    'input,select,textarea,button{font-size:16px!important;max-width:100%!important;box-sizing:border-box!important}' +
    'table{display:block;overflow-x:auto;width:100%}' +
    '}';
  document.head.appendChild(st);
})();
