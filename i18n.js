(function(){
  const LANGS = {
    it: { flag:"🇮🇹", name:"Italiano" },
    en: { flag:"🇬🇧", name:"English", map:{
      "Strumenti Web App":"Web App Tools",
      "Verifica Info M3U / MAC":"Verify M3U / MAC Info",
      "Verifica & Scopri Info":"Verify & Discover Info",
      "Editor Liste & Estrattore .M3U":"Playlist Editor & .M3U Extractor",
      "Terminale Server Cleaner":"Server Cleaner Terminal",
      "Estrai":"Extract",
      "Pulisci":"Clear",
      "Verifica Attivi":"Check Active",
      "Esporta":"Export",
      "Invia al Player":"Send to Player",
      "Backup & Ripristino":"Backup & Restore",
      "Salva Backup":"Save Backup",
      "Carica Backup":"Load Backup",
      "Skin Studio":"Skin Studio",
      "Speed Test":"Speed Test",
      "Avvia Test":"Start Test",
      "Copia Codice":"Copy Code",
      "Download APK":"Download APK",

      "Home":"Home","Scarica App":"Download App","Scarica":"Download","Tool Web App":"Web App Tools","Guida":"Guide","FAQ":"FAQ","Web App Console":"Web App Console","Web App":"Web App","Total Free Store":"Total Free Store","Store":"Store","Privacy Policy":"Privacy Policy","Privacy":"Privacy","Termini di Servizio":"Terms of Service","Termini":"Terms",
      "Scarica TvBox Total Player":"Download TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"An Intelligent Player That Adapts to Your Device",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Exclusive Features No Other Player Has",
      "Confronto Completo: Base (Gratis) vs PRO vs Altri Player":"Full Comparison: Basic (Free) vs PRO ( ) vs Other Players",
      "Manuale Completo dei Tool della Web App":"Complete Web App Console Tools Manual",
      "Guida Ufficiale alla Configurazione":"Official Setup Guide",
      "Domande Frequenti (FAQ)":"Frequently Asked Questions (FAQ)",
      "Apri Web App Console":"Open Web App Console"
    }},
    ar: { flag:"🇸🇦", name:"العربية", map:{
      "Strumenti Web App":"أدوات تطبيق الويب",
      "Verifica Info M3U / MAC":"فحص معلومات M3U / MAC",
      "Verifica & Scopri Info":"فحص واكتشاف المعلومات",
      "Editor Liste & Estrattore .M3U":"محرر القوائم ومستخرج .M3U",
      "Terminale Server Cleaner":"منظف السيرفرات .CTP",
      "Estrai":"استخراج",
      "Pulisci":"مسح",
      "Verifica Attivi":"فحص النشط",
      "Esporta":"تصدير",
      "Invia al Player":"إرسال إلى المشغل",
      "Backup & Ripristino":"النسخ الاحتياطي والاستعادة",
      "Salva Backup":"حفظ النسخة الاحتياطية",
      "Carica Backup":"تحميل النسخة الاحتياطية",
      "Skin Studio":"استوديو المظهر",
      "Speed Test":"اختبار السرعة",
      "Avvia Test":"بدء الاختبار",
      "Copia Codice":"نسخ الرمز",
      "Download APK":"تحميل APK",

      "Home":"الرئيسية","Download App":"تحميل التطبيق","Scarica":"تحميل","Tool Web App":"أدوات الويب","Guida":"الدليل","FAQ":"الأسئلة الشائعة","Web App Console":"وحدة تحكم الويب",
      "Scarica TvBox Total Player":"تحميل TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"مشغل ذكي يتكيف تلقائياً مع جهازك",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 ميزات حصرية لا يملكها أي مشغل آخر",
      "Guida Ufficiale alla Configurazione":"دليل الإعداد الرسمي",
      "Domande Frequenti (FAQ)":"الأسئلة الشائعة (FAQ)",
      "Apri Web App Console":"فتح وحدة تحكم الويب"
    }},
    ru: { flag:"🇷🇺", name:"Русский", map:{
      "Strumenti Web App":"Инструменты веб-приложения",
      "Verifica Info M3U / MAC":"Проверка M3U / MAC",
      "Verifica & Scopri Info":"Проверить и узнать данные",
      "Editor Liste & Estrattore .M3U":"Редактор списков и .M3U",
      "Terminale Server Cleaner":"Терминал Server Cleaner",
      "Estrai":"Извлечь",
      "Pulisci":"Очистить",
      "Verifica Attivi":"Проверить активные",
      "Esporta":"Экспорт",
      "Invia al Player":"Отправить в плеер",
      "Backup & Ripristino":"Резервное копирование",
      "Salva Backup":"Сохранить бэкап",
      "Carica Backup":"Загрузить бэкап",
      "Skin Studio":"Студия тем",
      "Speed Test":"Тест скорости",
      "Avvia Test":"Начать тест",
      "Copia Codice":"Копировать код",
      "Download APK":"Скачать APK",

      "Home":"Главная","Download App":"Скачать","Scarica":"Скачать","Tool Web App":"Веб-инструменты","Guida":"Гид","FAQ":"FAQ","Web App Console":"Веб-консоль",
      "Scarica TvBox Total Player":"Скачать TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"Умный плеер, который адаптируется под ваше устройство",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 эксклюзивных функций, которых нет ни в одном другом плеере",
      "Guida Ufficiale alla Configurazione":"Официальное руководство по настройке",
      "Domande Frequenti (FAQ)":"Часто задаваемые вопросы (FAQ)",
      "Apri Web App Console":"Открыть веб-консоль"
    }},
    hi: { flag:"🇮🇳", name:"हिन्दी", map:{
      "Strumenti Web App":"वेब ऐप टूल्स",
      "Verifica Info M3U / MAC":"M3U / MAC जानकारी जाँचें",
      "Verifica & Scopri Info":"जाँचें और जानकारी देखें",
      "Editor Liste & Estrattore .M3U":"प्लेलिस्ट एडिटर और .M3U एक्सट्रैक्टर",
      "Terminale Server Cleaner":"सर्वर क्लीनर टर्मिनल",
      "Estrai":"निकालें",
      "Pulisci":"साफ़ करें",
      "Verifica Attivi":"सक्रिय जाँचें",
      "Esporta":"एक्सपोर्ट करें",
      "Invia al Player":"प्लेयर पर भेजें",
      "Backup & Ripristino":"बैकअप और रीस्टोर",
      "Salva Backup":"बैकअप सहेजें",
      "Carica Backup":"बैकअप लोड करें",
      "Skin Studio":"स्किन स्टूडियो",
      "Speed Test":"स्पीड टेस्ट",
      "Avvia Test":"टेस्ट शुरू करें",
      "Copia Codice":"कोड कॉपी करें",
      "Download APK":"APK डाउनलोड करें",

      "Home":"होम","Download App":"ऐप डाउनलोड करें","Scarica":"डाउनलोड","Tool Web App":"वेब ऐप टूल्स","Guida":"गाइड","FAQ":"FAQ","Web App Console":"वेब कंसोल",
      "Scarica TvBox Total Player":"TvBox Total Player डाउनलोड करें",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"एक स्मार्ट प्लेयर जो आपके डिवाइस के अनुसार काम करता है",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 खास फीचर्स जो किसी अन्य प्लेयर में नहीं हैं",
      "Guida Ufficiale alla Configurazione":"आधिकारिक सेटअप गाइड",
      "Domande Frequenti (FAQ)":"अक्सर पूछे जाने वाले प्रश्न (FAQ)",
      "Apri Web App Console":"वेब कंसोल खोलें"
    }},
    bn: { flag:"🇧🇩", name:"বাংলা", map:{
      "Strumenti Web App":"ওয়েব অ্যাপ টুলস",
      "Verifica Info M3U / MAC":"M3U / MAC তথ্য যাচাই করুন",
      "Verifica & Scopri Info":"যাচাই করুন ও তথ্য দেখুন",
      "Editor Liste & Estrattore .M3U":"প্লেলিস্ট এডিটর ও .M3U এক্সট্র্যাক্টর",
      "Terminale Server Cleaner":"সার্ভার ক্লিনার টার্মিনাল",
      "Estrai":"বের করুন",
      "Pulisci":"মুছে ফেলুন",
      "Verifica Attivi":"সক্রিয় যাচাই করুন",
      "Esporta":"এক্সপোর্ট",
      "Invia al Player":"প্লেয়ারে পাঠান",
      "Backup & Ripristino":"ব্যাকআপ ও রিস্টোর",
      "Salva Backup":"ব্যাকআপ সংরক্ষণ করুন",
      "Carica Backup":"ব্যাকআপ লোড করুন",
      "Skin Studio":"স্কিন স্টুডিও",
      "Speed Test":"স্পিড টেস্ট",
      "Avvia Test":"টেস্ট শুরু করুন",
      "Copia Codice":"কোড কপি করুন",
      "Download APK":"APK ডাউনলোড করুন",

      "Home":"হোম","Download App":"অ্যাপ ডাউনলোড","Scarica":"ডাউনলোড","Tool Web App":"ওয়েব অ্যাপ টুলস","Guida":"গাইড","FAQ":"FAQ","Web App Console":"ওয়েব কনসোল",
      "Scarica TvBox Total Player":"TvBox Total Player ডাউনলোড করুন",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"একটি স্মার্ট প্লেয়ার যা আপনার ডিভাইসের সাথে মানিয়ে নেয়",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"৮টি এক্সক্লুসিভ ফিচার যা অন্য কোনো প্লেয়ারে নেই",
      "Guida Ufficiale alla Configurazione":"অফিসিয়াল সেটআপ গাইড",
      "Domande Frequenti (FAQ)":"সাধারণ জিজ্ঞাসিত প্রশ্নাবলী (FAQ)",
      "Apri Web App Console":"ওয়েব কনসোল খুলুন"
    }},
    es: { flag:"🇪🇸", name:"Español", map:{
      "Home":"Inicio","Scarica App":"Descargar App","Scarica":"Descargar","Tool Web App":"Herramientas Web","Guida":"Guía","FAQ":"Preguntas","Web App Console":"Consola Web App","Web App":"Web App","Total Free Store":"Tienda Gratis","Store":"Tienda","Privacy Policy":"Privacidad","Privacy":"Privacidad","Termini di Servizio":"Términos","Termini":"Términos",
      "Scarica TvBox Total Player":"Descargar TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"Un Reproductor Inteligente que se Adapta a tu Dispositivo",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Funciones Exclusivas que Ningún Otro Reproductor Tiene",
      "Manuale Completo dei Tool della Web App":"Manual Completo de Herramientas Web App",
      "Guida Ufficiale alla Configurazione":"Guía Oficial de Configuración",
      "Domande Frequenti (FAQ)":"Preguntas Frecuentes (FAQ)"
    }},
    fr: { flag:"🇫🇷", name:"Français", map:{
      "Home":"Accueil","Scarica App":"Télécharger","Scarica":"Télécharger","Tool Web App":"Outils Web App","Guida":"Guide","FAQ":"FAQ","Web App Console":"Console Web App","Web App":"Web App","Total Free Store":"Boutique Gratuite","Store":"Boutique","Privacy Policy":"Confidentialité","Privacy":"Confidentialité","Termini di Servizio":"Conditions","Termini":"Conditions",
      "Scarica TvBox Total Player":"Télécharger TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"Un Lecteur Intelligent qui s'Adapte à Votre Appareil",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Fonctions Exclusives qu'Aucun Autre Lecteur n'a",
      "Manuale Completo dei Tool della Web App":"Manuel Complet des Outils Web App",
      "Guida Ufficiale alla Configurazione":"Guide Officiel de Configuration",
      "Domande Frequenti (FAQ)":"Foire Aux Questions (FAQ)"
    }},
    de: { flag:"🇩🇪", name:"Deutsch", map:{
      "Home":"Startseite","Scarica App":"App Laden","Scarica":"Download","Tool Web App":"Web-App-Tools","Guida":"Anleitung","FAQ":"FAQ","Web App Console":"Web-App-Konsole","Web App":"Web App","Total Free Store":"Gratis Store","Store":"Store","Privacy Policy":"Datenschutz","Privacy":"Datenschutz","Termini di Servizio":"Nutzungsbedingungen","Termini":"AGB",
      "Scarica TvBox Total Player":"TvBox Total Player Herunterladen",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"Ein Intelligenter Player, der sich Ihrem Gerät Anpasst",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Exklusive Funktionen, die Kein Anderer Player Hat",
      "Manuale Completo dei Tool della Web App":"Vollständiges Handbuch der Web-App-Tools",
      "Guida Ufficiale alla Configurazione":"Offizielle Einrichtungsanleitung",
      "Domande Frequenti (FAQ)":"Häufig Gestellte Fragen (FAQ)"
    }},
    pt: { flag:"🇵🇹", name:"Português", map:{
      "Home":"Início","Scarica App":"Baixar App","Scarica":"Baixar","Tool Web App":"Ferramentas Web","Guida":"Guia","FAQ":"FAQ","Web App Console":"Console Web App","Web App":"Web App","Total Free Store":"Loja Grátis","Store":"Loja","Privacy Policy":"Privacidade","Privacy":"Privacidade","Termini di Servizio":"Termos","Termini":"Termos",
      "Scarica TvBox Total Player":"Baixar TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"Um Player Inteligente que se Adapta ao Seu Dispositivo",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Recursos Exclusivos que Nenhum Outro Player Tem",
      "Manuale Completo dei Tool della Web App":"Manual Completo das Ferramentas Web App",
      "Guida Ufficiale alla Configurazione":"Guia Oficial de Configuração",
      "Domande Frequenti (FAQ)":"Perguntas Frequentes (FAQ)"
    }}
  };
  async function autoTranslateMissing(code, nodes){
    const cKey='ttp_tr_cache_'+code, cache=JSON.parse(localStorage.getItem(cKey)||'{}');
    const todo=[];
    for(const item of nodes){
      const orig=item.orig.trim();
      if(!orig || orig.length<2 || /^[\d\s•·×\-\+:/\.]+$/.test(orig)) continue;
      if(cache[orig]){ item.node.nodeValue=item.node.nodeValue.replace(orig,cache[orig]); }
      else if(orig!==item.node.nodeValue.trim()){ cache[orig]=item.node.nodeValue.trim(); }
      else if(!todo.includes(orig)){ todo.push(orig); }
    }
    for(const txt of todo.slice(0,80)){
      try{
        const r=await fetch('https://googleapis.com);
        const d=await r.json();
        const tr=(d&&d[0])?d[0].map(x=>x[0]).join(''):'';
        if(tr){ cache[txt]=tr; for(const item of nodes){ if(item.orig.trim()===txt) item.node.nodeValue=item.node.nodeValue.replace(txt,tr); } }
      }catch(_){}
    }
    try{ localStorage.setItem(cKey,JSON.stringify(cache)); }catch(_){}
  }
  function applyLang(code){
    if(!LANGS[code]) code='it';
    localStorage.setItem('ttp_site_lang', code);
    document.documentElement.lang=code;
    document.documentElement.dir=(code==='ar'?'rtl':'ltr');
    const s1=document.getElementById('langSelect'), s2=document.getElementById('ttpLangSel');
    if(s1) s1.value=code; if(s2) s2.value=code;
    const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    const nodes=[]; let n;
    while((n=walk.nextNode())){
      const p=n.parentElement; if(!p||['SCRIPT','STYLE','CODE'].includes(p.tagName)) continue;
      if(n._ttpOrig===undefined) n._ttpOrig=n.nodeValue;
      nodes.push({node:n,orig:n._ttpOrig});
    }
    if(code==='it'){ nodes.forEach(x=>x.node.nodeValue=x.orig); return; }
    const dict=LANGS[code].map||{};
    const keys=Object.keys(dict).sort((a,b)=>b.length-a.length);
    for(const item of nodes){
      let t=item.orig;
      for(const k of keys){ if(t.includes(k)) t=t.split(k).join(dict[k]); }
      item.node.nodeValue=t;
    }
    autoTranslateMissing(code,nodes);
  }
  function initLang(){
    const s1=document.getElementById('langSelect');
    if(s1){ s1.onchange=()=>applyLang(s1.value); }
    else {
      const hdr=document.querySelector('header');
      if(hdr && !document.getElementById('ttpLangSel')){
        const sel=document.createElement('select'); sel.id='ttpLangSel';
        for(const [k,v] of Object.entries(LANGS)){ const o=document.createElement('option'); o.value=k; o.textContent=v.flag+' '+k.toUpperCase(); sel.appendChild(o); }
        sel.onchange=()=>applyLang(sel.value); hdr.appendChild(sel);
      }
    }
    const saved=localStorage.getItem('ttp_site_lang')||'it';
    applyLang(LANGS[saved]?saved:'it');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initLang); else initLang();
})();