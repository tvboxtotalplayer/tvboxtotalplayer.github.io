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
  var isToolPage = /(tool-|tools\.html)/.test(path);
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
    toast.id = 'tvboxAbToast';
    toast.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:9999;max-width:390px;background:rgba(19,19,23,0.97);backdrop-filter:blur(14px);border:1px solid rgba(226,177,91,0.45);border-radius:14px;padding:18px;box-shadow:0 18px 45px rgba(0,0,0,0.65);color:#F4F4F6;font-family:inherit;font-size:13px;line-height:1.55;';
    toast.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><strong style="color:#E2B15B;font-size:14px">&#128737;&#65039; Un piccolo gesto per supportarci</strong><button id="abCloseX" style="background:none;border:none;color:#9898A2;font-size:16px;cursor:pointer;padding:0 4px">&#10005;</button></div><p style="color:#B8B8C2;margin:0 0 14px">Usiamo solo banner discreti e zero pop-up per offrire app e guide gratuite. Se ti fa piacere, consenti gli annunci su questo sito (necessario per usare i Tool Web).</p><div style="display:flex;gap:8px;justify-content:flex-end"><button id="abLaterBtn" style="background:#1A1A20;color:#D4D4DC;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px 12px;font-weight:700;font-size:12px;cursor:pointer">Continua lettura</button><button onclick="window.location.reload()" style="background:linear-gradient(180deg,#E2B15B,#C5923A);color:#111;border:none;border-radius:8px;padding:7px 14px;font-weight:800;font-size:12px;cursor:pointer">Ho consentito &bull; Ricarica</button></div>';
    document.body.appendChild(toast);
    function dismiss(){ sessionStorage.setItem('tvbox_ab_info_ok','1'); toast.remove(); }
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
  var DICT = {
    en: {
      "Guida":"Guide","Strumenti":"Tools","Galleria":"Gallery","Store":"Store",
      "Scarica App":"Download App","Scarica per TV Box & Shield":"Download for TV Box & Shield",
      "Apri Web App Console":"Open Web App Console","Domande Frequenti":"Frequently Asked Questions",
      "Licenza PRO Completa":"Complete PRO License","Confronta Base vs PRO":"Compare Free vs PRO",
      "Panoramica Strumenti":"Tools Overview","Privacy Policy":"Privacy Policy","Termini di Servizio":"Terms of Service",
      "Visite totali:":"Total visits:","Pubblicità":"Advertisement",
      "Il Media Center definitivo per Android TV & Google TV":"The ultimate Media Center for Android TV & Google TV",
      "L'applicazione non fornisce né ospita alcun flusso multimediale.":"The application does not provide or host any media streams."
    },
    es: {
      "Guida":"Guía","Strumenti":"Herramientas","Galleria":"Galería","Store":"Tienda",
      "Scarica App":"Descargar App","Scarica per TV Box & Shield":"Descargar para TV Box y Shield",
      "Apri Web App Console":"Abrir Consola Web App","Domande Frequenti":"Preguntas Frecuentes",
      "Licenza PRO Completa":"Licencia PRO Completa","Confronta Base vs PRO":"Comparar Base vs PRO",
      "Panoramica Strumenti":"Resumen de Herramientas","Privacy Policy":"Política de Privacidad","Termini di Servizio":"Términos de Servicio",
      "Visite totali:":"Visitas totales:","Pubblicità":"Publicidad",
      "Il Media Center definitivo per Android TV & Google TV":"El Media Center definitivo para Android TV y Google TV",
      "L'applicazione non fornisce né ospita alcun flusso multimediale.":"La aplicación no proporciona ni aloja ningún flujo multimedia."
    },
    fr: {
      "Guida":"Guide","Strumenti":"Outils","Galleria":"Galerie","Store":"Boutique",
      "Scarica App":"Télécharger","Scarica per TV Box & Shield":"Télécharger pour TV Box & Shield",
      "Apri Web App Console":"Ouvrir Console Web App","Domande Frequenti":"Questions Fréquentes",
      "Licenza PRO Completa":"Licence PRO Complète","Confronta Base vs PRO":"Comparer Base vs PRO",
      "Panoramica Strumenti":"Aperçu des Outils","Privacy Policy":"Confidentialité","Termini di Servizio":"Conditions d'Utilisation",
      "Visite totali:":"Visites totales :","Pubblicità":"Publicité",
      "Il Media Center definitivo per Android TV & Google TV":"Le Media Center ultime pour Android TV & Google TV",
      "L'applicazione non fornisce né ospita alcun flusso multimediale.":"L'application ne fournit ni n'héberge aucun flux multimédia."
    },
    de: {
      "Guida":"Anleitung","Strumenti":"Werkzeuge","Galleria":"Galerie","Store":"Store",
      "Scarica App":"App herunterladen","Scarica per TV Box & Shield":"Für TV Box & Shield laden",
      "Apri Web App Console":"Web App Konsole öffnen","Domande Frequenti":"Häufige Fragen",
      "Licenza PRO Completa":"Komplette PRO-Lizenz","Confronta Base vs PRO":"Basis vs. PRO vergleichen",
      "Panoramica Strumenti":"Werkzeugübersicht","Privacy Policy":"Datenschutz","Termini di Servizio":"Nutzungsbedingungen",
      "Visite totali:":"Gesamtbesuche:","Pubblicità":"Werbung",
      "Il Media Center definitivo per Android TV & Google TV":"Das ultimative Media Center für Android TV & Google TV",
      "L'applicazione non fornisce né ospita alcun flusso multimediale.":"Die Anwendung stellt keine Medienstreams bereit und hostet keine."
    },
    pt: {
      "Guida":"Guia","Strumenti":"Ferramentas","Galleria":"Galeria","Store":"Loja",
      "Scarica App":"Baixar App","Scarica per TV Box & Shield":"Baixar para TV Box e Shield",
      "Apri Web App Console":"Abrir Console Web App","Domande Frequenti":"Perguntas Frequentes",
      "Licenza PRO Completa":"Licença PRO Completa","Confronta Base vs PRO":"Comparar Base vs PRO",
      "Panoramica Strumenti":"Visão Geral das Ferramentas","Privacy Policy":"Privacidade","Termini di Servizio":"Termos de Serviço",
      "Visite totali:":"Visitas totais:","Pubblicità":"Publicidade",
      "Il Media Center definitivo per Android TV & Google TV":"O Media Center definitivo para Android TV e Google TV",
      "L'applicazione non fornisce né ospita alcun flusso multimediale.":"O aplicativo não fornece nem hospeda nenhum fluxo de mídia."
    },
    ru: {
      "Guida":"Руководство","Strumenti":"Инструменты","Galleria":"Галерея","Store":"Магазин",
      "Scarica App":"Скачать","Scarica per TV Box & Shield":"Скачать для TV Box и Shield",
      "Apri Web App Console":"Открыть Веб-Консоль","Domande Frequenti":"Частые вопросы",
      "Licenza PRO Completa":"Полная лицензия PRO","Confronta Base vs PRO":"Сравнить Base и PRO",
      "Visite totali:":"Всего просмотров:","Pubblicità":"Реклама"
    },
    ar: {
      "Guida":"الدليل","Strumenti":"الأدوات","Galleria":"المعرض","Store":"المتجر",
      "Scarica App":"تحميل التطبيق","Scarica per TV Box & Shield":"تحميل لأجهزة TV Box",
      "Apri Web App Console":"فتح لوحة التحكم","Domande Frequenti":"الأسئلة الشائعة",
      "Licenza PRO Completa":"رخصة PRO الكاملة","Confronta Base vs PRO":"مقارنة النسخ",
      "Visite totali:":"إجمالي الزيارات:","Pubblicità":"إعلان"
    },
    hi: {
      "Guida":"गाइड","Strumenti":"टूल्स","Galleria":"गैलरी","Store":"स्टोर",
      "Scarica App":"ऐप डाउनलोड करें","Apri Web App Console":"वेब कंसोल खोलें",
      "Domande Frequenti":"अक्सर पूछे जाने वाले प्रश्न","Licenza PRO Completa":"पूर्ण PRO लाइसेंस",
      "Visite totali:":"कुल विज़िट:","Pubblicità":"विज्ञापन"
    },
    zh: {
      "Guida":"使用指南","Strumenti":"在线工具","Galleria":"界面预览","Store":"插件商店",
      "Scarica App":"下载应用","Scarica per TV Box & Shield":"下载 TV Box 版",
      "Apri Web App Console":"打开网页控制台","Domande Frequenti":"常见问题",
      "Licenza PRO Completa":"完整 PRO 许可证","Confronta Base vs PRO":"对比基础版与 PRO 版",
      "Visite totali:":"总访问量：","Pubblicità":"广告"
    },
    pl: {
      "Guida":"Przewodnik","Strumenti":"Narzędzia","Galleria":"Galeria","Store":"Sklep",
      "Scarica App":"Pobierz aplikację","Apri Web App Console":"Otwórz konsolę Web",
      "Domande Frequenti":"Częste pytania","Licenza PRO Completa":"Pełna licencja PRO",
      "Visite totali:":"Łączna liczba wizyt:","Pubblicità":"Reklama"
    },
    tr: {
      "Guida":"Rehber","Strumenti":"Araçlar","Galleria":"Galeri","Store":"Mağaza",
      "Scarica App":"Uygulamayı İndir","Apri Web App Console":"Web Konsolunu Aç",
      "Domande Frequenti":"Sıkça Sorulan Sorular","Licenza PRO Completa":"Tam PRO Lisansı",
      "Visite totali:":"Toplam ziyaret:","Pubblicità":"Reklam"
    },
    nl: {
      "Guida":"Gids","Strumenti":"Hulpmiddelen","Galleria":"Galerij","Store":"Winkel",
      "Scarica App":"App downloaden","Apri Web App Console":"Web Console openen",
      "Domande Frequenti":"Veelgestelde vragen","Licenza PRO Completa":"Volledige PRO-licentie",
      "Visite totali:":"Totaal aantal bezoeken:","Pubblicità":"Advertentie"
    }
  };

  function walkAndTranslate(lang){
    var map = DICT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while((node = walker.nextNode())){
      if(!node.parentElement || /^(SCRIPT|STYLE|SELECT|OPTION|CODE|PRE)$/.test(node.parentElement.tagName)) continue;
      if(!node.__origText) node.__origText = node.nodeValue;
      var orig = node.__origText;
      var trimmed = orig.trim();
      if(!trimmed) continue;
      if(lang === 'it' || !map){
        node.nodeValue = orig;
      } else if(map[trimmed]){
        node.nodeValue = orig.replace(trimmed, map[trimmed]);
      } else {
        var replaced = orig;
        Object.keys(map).forEach(function(k){
          if(replaced.indexOf(k) !== -1) replaced = replaced.split(k).join(map[k]);
        });
        node.nodeValue = replaced;
      }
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
        sel.style.cssText = 'background:#16161D;color:#F4F4F6;border:1px solid rgba(255,255,255,0.16);border-radius:8px;padding:6px 10px;font-size:12.5px;font-weight:700;cursor:pointer;margin-left:8px';
        nav.appendChild(sel);
      }
    }
    if(!sel) return;
    sel.innerHTML = LANGS.map(function(l){ return '<option value="'+l[0]+'">'+l[1]+'</option>'; }).join('');
    var saved = localStorage.getItem('tvb_site_lang');
    if(!saved){
      var navLang = (navigator.language || 'it').slice(0,2).toLowerCase();
      saved = DICT[navLang] ? navLang : 'it';
    }
    sel.value = saved;
    if(saved !== 'it') walkAndTranslate(saved);
    sel.addEventListener('change', function(){
      localStorage.setItem('tvb_site_lang', sel.value);
      walkAndTranslate(sel.value);
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLangSelector);
  else initLangSelector();
})();