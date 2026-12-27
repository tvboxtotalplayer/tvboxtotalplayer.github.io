(function(){
  const TVB_K=[0x5A,0xA3,0x7F,0x19,0xC4,0x8B,0x3D,0xE2,0x61,0x95,0x2E,0xB7];
  window.tvbEncodeSec1=function(plain){
    const raw=new TextEncoder().encode(String(plain||'')), out=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++){ const x=raw[i]^TVB_K[(i*7+3)%TVB_K.length]; out[i]=((x<<4)|(x>>>4))&0xFF; }
    let bin=''; for(let i=0;i<out.length;i+=8192) bin+=String.fromCharCode.apply(null,out.subarray(i,i+8192));
    return 'TVBSEC1:'+btoa(bin);
  };
  function showAdWall(){
    if(document.getElementById('tvbAdBlockWall')) return;
    const w=document.createElement('div'); w.id='tvbAdBlockWall';
    w.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(5,10,20,.97);display:flex;align-items:center;justify-content:center;padding:20px';
    w.innerHTML='<div style="max-width:440px;background:#0D192E;border:2px solid #F59E0B;border-radius:16px;padding:24px;text-align:center;color:#fff"><h2>🛡️ AdBlock Rilevato</h2><p style="font-size:13.5px;color:#CBD5E1;margin:12px 0">I tool sono gratuiti grazie ai banner. Disattiva AdBlock su questo sito e ricarica.</p><button onclick="location.reload()" style="width:100%;padding:12px;border-radius:10px;border:0;background:#F59E0B;color:#111;font-weight:900;cursor:pointer">🔄 Ho disattivato AdBlock — Ricarica</button></div>';
    document.body.appendChild(w); document.body.style.overflow='hidden';
  }
  function checkAdBlock(){
    fetch('https://googlesyndication.com',{mode:'no-cors'}).catch(()=>showAdWall());
    const b=document.createElement('div'); b.className='adsbox ad-banner pub_300x250'; b.style.cssText='position:absolute;left:-9999px;width:300px;height:250px'; document.body.appendChild(b);
    setTimeout(()=>{ const s=getComputedStyle(b); if(!b.parentNode||b.offsetHeight===0||s.display==='none') showAdWall(); b.remove(); },600);
  }
  function getSavedIps(){ try{ return JSON.parse(localStorage.getItem('tvbox_saved_ips')||'[]'); }catch(_){ return []; } }
  function saveIpItem(ip){ ip=String(ip||'').trim(); if(!ip) return; let a=getSavedIps().filter(x=>x!==ip); a.unshift(ip); localStorage.setItem('tvbox_saved_ips',JSON.stringify(a.slice(0,6))); localStorage.setItem('tvbox_saved_ip',ip); localStorage.setItem('tvbox_ip',ip); }
  window.tvbResetIps=function(){ localStorage.removeItem('tvbox_saved_ips'); localStorage.removeItem('tvbox_saved_ip'); localStorage.removeItem('tvbox_ip'); delete document.body.dataset.tvbOk; document.querySelectorAll('input[id*="Ip"],input[id*="ip"]').forEach(i=>i.value=''); const b=document.getElementById('tvbSavedIpsBar'); if(b) b.innerHTML='<span style="font-size:11px;color:#94A3B8">IP azzerati.</span>'; };
  function normBase(raw){
    let ip=String(raw||'').trim().replace(/\/+$/,'');
    if(!ip) return '';
    if(!/^https?:\/\//i.test(ip)) ip='http://'+ip;
    return /:\d+$/.test(ip)?ip:(ip+':8898');
  }
  window.tvbOpenExportGate=function(opts){
    opts=opts||{}; const old=document.getElementById('tvbExportGate'); if(old) old.remove();
    const sIp=localStorage.getItem('tvbox_saved_ip')||localStorage.getItem('tvbox_ip')||'';
    const sId=localStorage.getItem('tvb_device_id')||'';
    const m=document.createElement('div'); m.id='tvbExportGate';
    m.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(4,9,18,.92);display:flex;align-items:center;justify-content:center;padding:16px';
    m.innerHTML='<div style="max-width:440px;width:100%;background:#0D192E;border:1.5px solid #38BDF8;border-radius:16px;padding:22px;color:#fff;position:relative;text-align:center"><button id="tvbGateClose" style="position:absolute;top:10px;right:10px;background:#1E293B;border:0;color:#fff;border-radius:6px;padding:4px 8px;cursor:pointer">✕</button><div style="font-size:34px;margin-bottom:6px">🔒</div><h3 style="margin:0 0 8px;font-size:19px;color:#fff">Serve TvBox Total Player</h3><p style="font-size:13px;color:#CBD5E1;line-height:1.45;margin:0 0 16px">I dati elaborati sono protetti e funzionano solo con la nostra app gratuita per TV e Smartphone.</p><a href="download.html" style="display:block;width:100%;padding:13px;border-radius:11px;background:linear-gradient(135deg,#22C55E,#16A34A);color:#fff;text-decoration:none;font-weight:900;font-size:14.5px;margin-bottom:14px">📲 Scarica TvBox Total Player Gratis</a><div style="background:#071020;padding:12px;border-radius:11px;text-align:left;margin-bottom:10px"><div style="font-size:12px;font-weight:800;color:#38BDF8;margin-bottom:6px">📺 Hai già l’app aperta sulla TV?</div><div style="display:flex;gap:6px"><input id="tvbGateIp" value="'+sIp+'" placeholder="Scrivi IP TV (es. 192.168.1.39)" style="flex:1;padding:9px;border-radius:8px;border:1px solid #38BDF8;background:#0D192E;color:#fff;font-size:13px"><button id="tvbGateSendBtn" style="padding:9px 14px;border-radius:8px;border:0;background:#22D3EE;color:#041322;font-weight:900;cursor:pointer">🚀 Invia</button></div><div id="tvbSavedIpsBar" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;align-items:center"></div><div id="tvbGateIpMsg" style="font-size:11.5px;margin-top:5px"></div></div><details style="text-align:left;font-size:12px;color:#94A3B8;cursor:pointer"><summary style="margin-bottom:6px">💾 Oppure salva file protetto (.tvb) con ID App</summary><div style="display:flex;gap:6px;margin-top:6px"><input id="tvbGateDevId" value="'+sId+'" placeholder="Codice TVB-XXXX-XXXX" style="flex:1;padding:8px;border-radius:8px;border:1px solid #F59E0B;background:#0D192E;color:#fff;text-transform:uppercase;font-size:12px"><button id="tvbGateDlTvb" style="padding:8px 12px;border-radius:8px;border:0;background:#F59E0B;color:#111;font-weight:900;cursor:pointer">⬇️ Salva</button></div><div id="tvbGateIdMsg" style="font-size:11px;margin-top:4px"></div></details></div>';
    document.body.appendChild(m);
    const renderIpChips=()=>{const bar=document.getElementById('tvbSavedIpsBar');if(!bar)return;const ips=getSavedIps();bar.innerHTML=ips.map(x=>'<button type="button" onclick="document.getElementById(\x27tvbGateIp\x27).value=\x27'+x+'\x27" style="padding:3px 8px;border-radius:6px;border:1px solid #38BDF8;background:#0D192E;color:#38BDF8;font-size:11px;cursor:pointer">📺 '+x+'</button>').join('')+(ips.length?'<button type="button" onclick="tvbResetIps()" style="padding:3px 8px;border-radius:6px;border:1px solid #EF4444;background:rgba(239,68,68,.15);color:#F87171;font-size:11px;cursor:pointer;margin-left:auto">🗑️ Reset IP</button>':'');}; renderIpChips(); document.getElementById('tvbGateClose').onclick=()=>m.remove();
    if(document.getElementById('tvbShareRefBtn')) document.getElementById('tvbShareRefBtn').onclick=()=>{
      const id=localStorage.getItem('tvb_device_id')||'TVBOX26';
      navigator.clipboard?.writeText(location.origin+'/download.html?ref=INV-'+id.replace('TVB-',''));
      document.getElementById('tvbShareRefBtn').textContent='✅ Link Copiato!';
    };
    document.getElementById('tvbGateSendBtn').onclick=async()=>{
      const raw=document.getElementById('tvbGateIp').value.trim(), msg=document.getElementById('tvbGateIpMsg'), base=normBase(raw);
      if(!base){ msg.style.color='#F87171'; msg.textContent='⚠️ Inserisci IP TV Box.'; return; }
      saveIpItem(raw); renderIpChips(); document.body.dataset.tvbOk='1';
      msg.style.color='#38BDF8'; msg.textContent='⏳ Connessione a '+base+'...';
      try{
        const r=await fetch(base+'/api/state',{signal:AbortSignal.timeout(4000)}); if(!r.ok) throw 0;
        if(typeof opts.onSendLan==='function') await opts.onSendLan(base);
        msg.style.color='#4ADE80'; msg.textContent='✅ Inviato a TvBox Total Player!';
      }catch(_){ msg.style.color='#F87171'; msg.textContent='❌ App non trovata su '+base+'. Scarica o apri TvBox Total Player.'; }
    };
    document.getElementById('tvbGateDlTvb').onclick=()=>{
      const id=document.getElementById('tvbGateDevId').value.trim().toUpperCase(), msg=document.getElementById('tvbGateIdMsg');
      if(!/^TVB-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(id)){ msg.style.color='#F87171'; msg.textContent='⚠️ Inserisci ID valido (TVB-XXXX-XXXX) dall’app.'; return; }
      localStorage.setItem('tvb_device_id',id);
      const raw=typeof opts.getContent==='function'?opts.getContent():'';
      if(!raw){ msg.style.color='#F87171'; msg.textContent='⚠️ Nessun dato da esportare.'; return; }
      const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([window.tvbEncodeSec1(raw)],{type:'application/octet-stream'}));
      a.download=(opts.filename||'tvbox_protetto')+'.tvb'; a.click();
      msg.style.color='#4ADE80'; msg.textContent='✅ File .tvb cifrato scaricato!';
    };
  };
    function protectExtractedCards(){
    ['eHost','eCred','eName'].forEach(id=>{
      const el=document.getElementById(id); if(!el) return;
      const mask=()=>{ const v=el.textContent.trim(); if(v && v!=='-' && !document.body.dataset.tvbOk){ el.style.filter='blur(5px)'; el.style.userSelect='none'; el.title='Collega TvBox Total Player per sbloccare'; } };
      mask(); new MutationObserver(mask).observe(el,{childList:true,characterData:true,subtree:true});
    });
    if(typeof window.getBase==='function'){
      const orig=window.getBase;
      window.getBase=function(){
        const ip=(document.getElementById('boxIp')?.value||'').trim();
        if(!ip){ tvbOpenExportGate({title:'Sblocca i Dati & Invia alla TV',summary:'I dati sono oscurati per sicurezza. Per usarli sulla TV o su smartphone scarica l’app gratuita TvBox Total Player:'}); return ''; }
        return orig();
      };
    }
  }
  protectExtractedCards(); document.addEventListener('click',e=>{if(e.target&&/Analizza|Estrai|Ispeziona/i.test(e.target.textContent||'')&&!document.body.dataset.tvbOk){document.querySelectorAll('textarea').forEach(t=>{if(t.value.trim()){t.style.filter='blur(5px)';t.style.userSelect='none';}});}});
  checkAdBlock();
})();