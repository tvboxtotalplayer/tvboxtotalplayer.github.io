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
    m.innerHTML='<div style="max-width:490px;width:100%;background:#0D192E;border:1.5px solid #38BDF8;border-radius:16px;padding:20px;color:#fff;position:relative"><button id="tvbGateClose" style="position:absolute;top:10px;right:10px;background:#1E293B;border:0;color:#fff;border-radius:6px;padding:4px 8px;cursor:pointer">✕</button><h3 style="margin:0 0 6px;color:#38BDF8">🔒 '+(opts.title||'Risultato Pronto e Protetto')+'</h3><p style="font-size:12.5px;color:#CBD5E1;margin:0 0 12px">'+(opts.summary||'I dati sono oscurati per sicurezza. Inviali a TvBox Total Player o scarica il file .tvb.')+'</p><div style="background:#071020;padding:11px;border-radius:10px;margin-bottom:10px"><div style="font-size:12px;font-weight:800;color:#38BDF8;margin-bottom:6px">📡 1. Invia al TV Box (LAN)</div><div style="display:flex;gap:6px"><input id="tvbGateIp" value="'+sIp+'" placeholder="IP TV Box (es. 192.168.1.39)" style="flex:1;padding:9px;border-radius:8px;border:1px solid #38BDF8;background:#0D192E;color:#fff"><button id="tvbGateSendBtn" style="padding:9px 12px;border-radius:8px;border:0;background:#22D3EE;color:#041322;font-weight:900;cursor:pointer">🚀 Invia</button></div><div id="tvbGateIpMsg" style="font-size:11px;margin-top:5px"></div></div><div style="background:#071020;padding:11px;border-radius:10px;margin-bottom:10px"><div style="font-size:12px;font-weight:800;color:#F59E0B;margin-bottom:6px">🔐 2. Scarica .tvb (ID App richiesto)</div><div style="display:flex;gap:6px"><input id="tvbGateDevId" value="'+sId+'" placeholder="TVB-XXXX-XXXX" style="flex:1;padding:9px;border-radius:8px;border:1px solid #F59E0B;background:#0D192E;color:#fff;text-transform:uppercase"><button id="tvbGateDlTvb" style="padding:9px 12px;border-radius:8px;border:0;background:#F59E0B;color:#111;font-weight:900;cursor:pointer">⬇️ .tvb</button></div><div id="tvbGateIdMsg" style="font-size:11px;margin-top:5px"></div></div><div style="display:flex;gap:8px"><a href="download.html" style="flex:1;text-align:center;padding:9px;border-radius:9px;background:#16A34A;color:#fff;text-decoration:none;font-weight:900;font-size:12px">📲 Scarica Player</a><button id="tvbShareRefBtn" style="flex:1;padding:9px;border-radius:9px;border:1px solid #38BDF8;background:#1E293B;color:#38BDF8;font-weight:800;font-size:12px;cursor:pointer">🎁 Invita Amico</button></div></div>';
    document.body.appendChild(m);
    document.getElementById('tvbGateClose').onclick=()=>m.remove();
    document.getElementById('tvbShareRefBtn').onclick=()=>{
      const id=localStorage.getItem('tvb_device_id')||'TVBOX26';
      navigator.clipboard?.writeText(location.origin+'/download.html?ref=INV-'+id.replace('TVB-',''));
      document.getElementById('tvbShareRefBtn').textContent='✅ Link Copiato!';
    };
    document.getElementById('tvbGateSendBtn').onclick=async()=>{
      const raw=document.getElementById('tvbGateIp').value.trim(), msg=document.getElementById('tvbGateIpMsg'), base=normBase(raw);
      if(!base){ msg.style.color='#F87171'; msg.textContent='⚠️ Inserisci IP TV Box.'; return; }
      localStorage.setItem('tvbox_saved_ip',raw); localStorage.setItem('tvbox_ip',raw);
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
    ['eHost','eCred'].forEach(id=>{
      const el=document.getElementById(id);
      if(!el) return;
      const obs=new MutationObserver(()=>{
        const v=el.textContent.trim();
        if(v && v!=='-' && !v.includes('🔒') && !window._tvbConnected){
          el.style.filter='blur(5px)'; el.style.userSelect='none'; el.title='Collega TvBox Total Player per sbloccare';
        }
      });
      obs.observe(el,{childList:true,characterData:true,subtree:true});
    });
    if(typeof window.getBase==='function'){
      const orig=window.getBase;
      window.getBase=function(){
        const ip=(document.getElementById('boxIp')?.value||'').trim();
        if(!ip){ tvbOpenExportGate({title:'Collega o Scarica TvBox Total Player',summary:'I dati estratti sono oscurati per sicurezza. Inserisci l’IP del tuo TV Box oppure scarica subito l’app gratuita.'}); return ''; }
        return orig();
      };
    }
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',protectExtractedCards);} document.addEventListener('DOMContentLoaded',checkAdBlock); else checkAdBlock();
})();
