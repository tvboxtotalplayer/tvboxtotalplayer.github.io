(function(){
  const LANGS = {
    it: { flag:"🇮🇹", name:"Italiano" },
    en: { flag:"🇬🇧", name:"English", map:{
      "Home":"Home","Scarica App":"Download App","Scarica":"Download","Tool Web App":"Web App Tools","Guida":"Guide","FAQ":"FAQ","Web App Console":"Web App Console","Web App":"Web App","Total Free Store":"Total Free Store","Store":"Store","Privacy Policy":"Privacy Policy","Privacy":"Privacy","Termini di Servizio":"Terms of Service","Termini":"Terms",
      "Scarica TvBox Total Player":"Download TvBox Total Player",
      "Un Player Intelligente che si Adatta al Tuo Dispositivo":"An Intelligent Player That Adapts to Your Device",
      "8 Funzioni Esclusive che Nessun Altro Player Ha":"8 Exclusive Features No Other Player Has",
      "Confronto Completo: Base (Gratis) vs PRO (9,99 €) vs Altri Player":"Full Comparison: Basic (Free) vs PRO (€9.99) vs Other Players",
      "Manuale Completo dei Tool della Web App":"Complete Web App Console Tools Manual",
      "Guida Ufficiale alla Configurazione":"Official Setup Guide",
      "Domande Frequenti (FAQ)":"Frequently Asked Questions (FAQ)",
      "Prova Subito la Web App Console":"Try Web App Console Now",
      "Apri Web App Console":"Open Web App Console"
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
  function applyLang(code){
    if(!LANGS[code]) code='it';
    localStorage.setItem('ttp_site_lang', code);
    const dict = LANGS[code].map || {};
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let n;
    while((n = walk.nextNode())){
      if(!n._orig) n._orig = n.nodeValue;
      let txt = n._orig;
      if(code !== 'it'){
        for(const [k,v] of Object.entries(dict)){
          if(txt.includes(k)) txt = txt.split(k).join(v);
        }
      }
      if(n.nodeValue !== txt) n.nodeValue = txt;
    }
    const sel = document.getElementById('ttpLangSel');
    if(sel && sel.value !== code) sel.value = code;
  }
  window.addEventListener('DOMContentLoaded', ()=>{
    const hdr = document.querySelector('header');
    if(hdr && !document.getElementById('ttpLangSel')){
      const sel = document.createElement('select');
      sel.id = 'ttpLangSel';
      sel.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:5px 9px;font-weight:800;font-size:12.5px;cursor:pointer';
      for(const [k,v] of Object.entries(LANGS)){
        const o = document.createElement('option');
        o.value = k; o.textContent = v.flag + ' ' + k.toUpperCase();
        sel.appendChild(o);
      }
      sel.onchange = () => applyLang(sel.value);
      hdr.appendChild(sel);
    }
    const saved = localStorage.getItem('ttp_site_lang') || (navigator.language||'it').slice(0,2).toLowerCase();
    applyLang(LANGS[saved] ? saved : 'it');
  });
})();