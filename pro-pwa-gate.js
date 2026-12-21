(function(){
  const API="https://workers.dev", STORE_K="tvb_pro_pwa_key";
  const bp=new URLSearchParams(location.search).get("box");
  if(bp){ try{ const ip=bp.replace(/^https?:\/\//,"").trim(); const a=JSON.parse(localStorage.getItem("tvbox_devs")||"[]"); if(ip && !a.some(x=>x.ip===ip)){ a.unshift({id:"d_lan_auto",name:"TV Box ("+ip+")",mode:"lan",ip:ip,mac:"",pin:""}); localStorage.setItem("tvbox_devs",JSON.stringify(a)); } }catch(_){} }
  if("serviceWorker" in navigator){ navigator.serviceWorker.register("./sw.js").catch(()=>{}); }
  let defPrompt=null;
  window.addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); defPrompt=e; document.querySelectorAll(".pwa-inst-btn").forEach(b=>b.style.display="inline-flex"); });
  window.installTvBoxPwa=async function(){ if(!defPrompt){ alert("Per installare come App:\n• Android/Chrome: menu ⋮ → Installa app\n• iPhone/Safari: Condividi → Aggiungi a schermata Home"); return; } defPrompt.prompt(); await defPrompt.userChoice; defPrompt=null; document.querySelectorAll(".pwa-inst-btn").forEach(b=>b.style.display="none"); };
  async function checkKey(k){
    k=(k||"").trim().toUpperCase(); if(!k || k.startsWith("TVBADD1-")) return false;
    try{
      let r=await fetch(API+"/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:k})});
      if(!r.ok) r=await fetch(API+"/verify?key="+encodeURIComponent(k));
      const d=await r.json(); return !!(d&&(d.ok||d.valid));
    }catch(_){ return false; }
  }
  function unlock(k){
    localStorage.setItem(STORE_K,k); window.ST=window.ST||{}; window.ST.isPro=true;
    const g=document.getElementById("proPwaGate"); if(g) g.remove();
    if(typeof applyProTierUi==="function") applyProTierUi(true);
    ["adBannerTop","adBannerBottom"].forEach(id=>{const e=document.getElementById(id);if(e)e.remove();});
    const top=document.querySelector(".top");
    if(top && !document.getElementById("pwaTopInst")){ const b=document.createElement("button"); b.id="pwaTopInst"; b.className="btn bs pwa-inst-btn"; b.style.cssText="padding:6px 10px;font-size:11.5px"; b.textContent="📲 Installa App"; b.onclick=window.installTvBoxPwa; top.appendChild(b); }
  }
  function mountGate(){
    if(document.getElementById("proPwaGate")) return;
    const d=document.createElement("div"); d.id="proPwaGate";
    d.style.cssText="position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#132a4e,#060d1a 75%);display:flex;align-items:center;justify-content:center;padding:18px";
    d.innerHTML='<div style="width:100%;max-width:440px;background:#0D192E;border:1.5px solid rgba(56,189,248,.45);border-radius:18px;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,.85);text-align:center"><img src="./logo_player.png" style="width:64px;height:64px;border-radius:14px;margin-bottom:10px"><div style="display:inline-block;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#F59E0B,#D97706);color:#111;font-size:11px;font-weight:900;margin-bottom:8px">⭐ WEB APP PWA ESCLUSIVA PRO</div><h2 style="font-size:20px;color:#fff;margin-bottom:6px">TvBox Total Player Control</h2><p style="font-size:13px;color:#CBD5E1;line-height:1.45;margin-bottom:16px">Inserisci la tua <b>Chiave Licenza PRO</b> per sbloccare la Web App senza pubblicità e installarla su Smartphone o Tablet.</p><input id="proKeyInp" placeholder="TVBPRO-XXXX-XXXX-XXXX" style="width:100%;padding:12px;border-radius:10px;border:1px solid #38BDF8;background:#071020;color:#fff;font-size:14px;font-weight:700;text-align:center;letter-spacing:1px;margin-bottom:10px"><div id="proGateMsg" style="font-size:12px;color:#F87171;min-height:18px;margin-bottom:8px"></div><button id="proGateBtn" style="width:100%;padding:12px;border-radius:10px;border:0;background:linear-gradient(135deg,#22D3EE,#0284C7);color:#041322;font-weight:900;font-size:14px;cursor:pointer;margin-bottom:10px">🔓 Attiva &amp; Entra nella Web App PRO</button><button class="pwa-inst-btn" onclick="installTvBoxPwa()" style="display:inline-flex;width:100%;padding:10px;border-radius:10px;border:1px solid #22C55E;background:rgba(34,197,94,.16);color:#4ADE80;font-weight:800;font-size:13px;cursor:pointer;margin-bottom:10px;justify-content:center">📲 Installa App sulla Home</button><div style="border-top:1px solid rgba(148,163,184,.2);padding-top:12px;margin-top:4px"><p style="font-size:12px;color:#94A3B8;margin-bottom:8px">Usi la <b>Versione Base gratuita</b>? Usa i tool online sul sito:</p><a href="./tool-liste.html" onclick="const b=new URLSearchParams(location.search).get('box');if(b){this.href='./tool-liste.html?box='+encodeURIComponent(b);}" style="display:inline-block;padding:8px 14px;border-radius:9px;background:#1E293B;color:#38BDF8;text-decoration:none;font-size:12.5px;font-weight:800;border:1px solid rgba(56,189,248,.35)">🧰 Vai agli Strumenti Web Base →</a></div></div>';
    document.body.appendChild(d);
    const btn=document.getElementById("proGateBtn"), inp=document.getElementById("proKeyInp"), msg=document.getElementById("proGateMsg");
    btn.onclick=async()=>{ btn.disabled=true; msg.style.color="#38BDF8"; msg.textContent="⏳ Verifica licenza su server..."; const ok=await checkKey(inp.value); if(ok){ unlock(inp.value.trim().toUpperCase()); } else { msg.style.color="#F87171"; msg.textContent="❌ Chiave PRO non valida o non attiva."; btn.disabled=false; } };
  }
  document.addEventListener("DOMContentLoaded",async()=>{
    const saved=localStorage.getItem(STORE_K);
    if(saved && await checkKey(saved)){ unlock(saved); } else { localStorage.removeItem(STORE_K); mountGate(); }
  });
})();
