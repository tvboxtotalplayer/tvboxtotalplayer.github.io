(function(){
  window.addEventListener('load', function(){
    setTimeout(function(){
      var b = document.createElement('div');
      b.className = 'adsbygoogle adsbox ad-banner ad-placement';
      b.style.cssText = 'position:fixed;left:-9999px;width:16px;height:16px;';
      document.body.appendChild(b);
      var blocked = (b.offsetHeight === 0 || b.clientHeight === 0 || window.getComputedStyle(b).display === 'none');
      b.remove();
      if(!blocked) return;

      var path = (window.location.pathname || '').toLowerCase();
      var isToolPage = /(tool-|tools\.html)/.test(path);

      if(isToolPage){
        document.querySelectorAll('button, input, textarea, select').forEach(function(el){
          if(!el.closest('#tvboxAdGate')) el.disabled = true;
        });
        var ov = document.createElement('div');
        ov.id = 'tvboxAdGate';
        ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,10,12,0.94);backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:24px;';
        ov.innerHTML = '<div style="max-width:480px;width:100%;background:#131317;border:1px solid rgba(226,177,91,0.45);border-radius:18px;padding:28px;box-shadow:0 24px 64px rgba(0,0,0,0.75);text-align:center;color:#F4F4F6">' +
          '<div style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(226,177,91,0.12);border:1px solid rgba(226,177,91,0.3);color:#E2B15B;font-size:11.5px;font-weight:800;margin-bottom:14px">STRUMENTI WEB GRATUITI</div>' +
          '<h2 style="font-size:22px;font-weight:800;margin:0 0 10px">Consenti gli annunci per usare i Tool</h2>' +
          '<p style="color:#9898A2;font-size:14px;line-height:1.6;margin:0 0 18px">Manteniamo questi strumenti web completamente gratuiti grazie a 2 banner discreti e zero pop-up. Per sbloccare l&apos;accesso, disattiva AdBlock su questo sito.</p>' +
          '<div style="background:#1A1A20;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:14px;text-align:left;font-size:13px;color:#D4D4DC;margin-bottom:20px;line-height:1.6">' +
          '1. Clicca sull&apos;icona del tuo <b>AdBlock</b> nella barra del browser.<br>' +
          '2. Seleziona <b>Consenti annunci su questo sito</b> (o metti in pausa).<br>' +
          '3. Premi il pulsante qui sotto per sbloccare subito lo strumento.</div>' +
          '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
          '<button onclick="window.location.reload()" style="background:linear-gradient(180deg,#E2B15B,#C5923A);color:#111;border:none;border-radius:10px;padding:11px 20px;font-weight:800;font-size:13.5px;cursor:pointer">🔄 Ho consentito gli annunci — Sblocca</button>' +
          '<a href="download.html" style="background:#1A1A20;color:#E2B15B;border:1px solid rgba(226,177,91,0.35);border-radius:10px;padding:11px 16px;font-weight:800;font-size:13.5px;text-decoration:none">&#128142; Versione PRO (No Ads)</a><a href="index.html" style="background:#1A1A20;color:#F4F4F6;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:11px 16px;font-weight:700;font-size:13.5px;text-decoration:none">Torna alla Home</a>' +
          '</div></div>';
        document.body.appendChild(ov);
        return;
      }

      if(sessionStorage.getItem('tvbox_ab_info_ok')) return;
      var toast = document.createElement('div');
      toast.id = 'tvboxAbToast';
      toast.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:9999;max-width:390px;background:rgba(19,19,23,0.97);backdrop-filter:blur(14px);border:1px solid rgba(226,177,91,0.45);border-radius:14px;padding:18px;box-shadow:0 18px 45px rgba(0,0,0,0.65);color:#F4F4F6;font-family:inherit;font-size:13px;line-height:1.55;';
      toast.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><strong style="color:#E2B15B;font-size:14px">🛡️ Un piccolo gesto per supportarci</strong><button id="abCloseX" style="background:none;border:none;color:#9898A2;font-size:16px;cursor:pointer;padding:0 4px">✕</button></div><p style="color:#B8B8C2;margin:0 0 14px">Usiamo solo 2 banner discreti e zero pop-up per offrire app e guide gratuite. Se ti fa piacere, consenti gli annunci su questo sito (necessario per usare i Tool Web).</p><div style="display:flex;gap:8px;justify-content:flex-end"><button id="abLaterBtn" style="background:#1A1A20;color:#D4D4DC;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px 12px;font-weight:700;font-size:12px;cursor:pointer">Continua lettura</button><button onclick="window.location.reload()" style="background:linear-gradient(180deg,#E2B15B,#C5923A);color:#111;border:none;border-radius:8px;padding:7px 14px;font-weight:800;font-size:12px;cursor:pointer">Ho consentito • Ricarica</button></div>';
      document.body.appendChild(toast);
      function dismiss(){ sessionStorage.setItem('tvbox_ab_info_ok','1'); toast.remove(); }
      document.getElementById('abCloseX').onclick = dismiss;
      document.getElementById('abLaterBtn').onclick = dismiss;
    }, 800);
  });
})();