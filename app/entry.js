'use strict';
(async function(){
 const q=new URLSearchParams(location.search),rawHash=location.hash.slice(1),gate=q.get('g'),tg=window.Telegram?.WebApp;
 const status=document.querySelector('#status'),view=document.querySelector('#view'),nav=document.querySelector('#nav');
 const splash=document.querySelector('#arohaSplash'),stage=document.querySelector('#arohaStage');
 const phase=s=>{if(stage)stage.textContent=s};
 const reveal=()=>{if(splash){splash.classList.add('done');splash.setAttribute('aria-hidden','true');splash.addEventListener('transitionend',()=>splash.remove(),{once:true});setTimeout(()=>splash.remove(),400)}};
 try{tg?.setHeaderColor('#101319');tg?.setBackgroundColor('#101319')}catch{}try{tg?.ready();tg?.expand()}catch{}
 const route=q.get('view')||tg?.initDataUnsafe?.start_param||q.get('tgWebAppStartParam')||'today';
 window.__arohaLaunch=['today','checkin','plan','targets','reminders','focus','growth','journal','more'].includes(route)?route:'today';
 const digest='b5bd0b4c47c4005300f98e762d2c4e22cc8fc4f3787a5ce48621b60f649aeef9';
 const trusted=async u=>{try{let p=new URL(u);if(p.protocol!=='https:'||p.hostname!=='api.telebotcreator.com'||p.username||p.password||p.hash)return false;let b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(u));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')===digest}catch{return false}};
 const post=async (u,b)=>{let c=new AbortController(),t=setTimeout(()=>c.abort(),12000);try{let r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:c.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error('network');let d=await r.json();return d.result&&typeof d.result==='object'?d.result:d}finally{clearTimeout(t)}};
 const load=f=>new Promise((ok,no)=>{let s=document.createElement('script'),t=setTimeout(()=>{s.remove();no(Error('asset timeout'))},12000);s.src=f;s.onload=()=>{clearTimeout(t);ok()};s.onerror=()=>{clearTimeout(t);no(Error('asset'))};document.body.append(s)});
 function fallback(reason){reveal();status.textContent='Not connected';nav.hidden=true;const labels={gateway:'The app link is incomplete. Open Aroha from the bot profile or group shortcut.',telegram:'Open this workspace inside the Telegram app.',expired_launch:'This launch has expired. Close and reopen Aroha from Telegram.',signature_invalid:'Telegram account verification did not complete. You can reconnect privately.',invalid_launch:'Telegram did not provide a complete account session.',network:'The connection is temporarily unavailable. Please retry.',session:'This private launch expired. Reopen Aroha in the bot.',native_read:'Your account was verified, but the workspace could not load. Please retry.',asset:'The workspace could not finish loading. Please retry.'};const code=Object.prototype.hasOwnProperty.call(labels,reason)?reason:'network';view.innerHTML='<section class="card stack"><p class="eyebrow">AROHA · SECURE WORKSPACE</p><h1>Let’s reconnect</h1><p class="muted" id="connectDetail"></p><button id="tryAgain" class="primary">Try again</button><button id="connectAgain">Open private chat</button><small class="muted" id="connectCode"></small></section>';document.querySelector('#connectDetail').textContent=labels[code];document.querySelector('#connectCode').textContent='Connection: '+code;document.querySelector('#connectAgain').onclick=()=>{let target=window.__arohaLaunch;let u='https://t.me/GrowthLogBot?start=app'+(['checkin','plan','targets','focus','growth','journal','reminders'].includes(target)?'_'+target:'');if(tg?.openTelegramLink)tg.openTelegramLink(u);else location.href=u};document.querySelector('#tryAgain').onclick=()=>location.reload()}

 try{
 phase('Connecting securely…');status.textContent='Connecting securely…';
 if(!gate||!/^[0-9a-f]+$/i.test(gate)||gate.length%2||gate.length>2000)throw Error('gateway');
 let u=gate.match(/../g).map(x=>String.fromCharCode(parseInt(x,16))).join('');
 if(!await trusted(u))throw Error('gateway');
 let init=tg?.initData||'';
 if(!init){for(let i=0;i<10&&!init;i++){await new Promise(r=>setTimeout(r,100));init=window.Telegram?.WebApp?.initData||''}}
 if(!init)throw Error('telegram');
 let p=new URLSearchParams(init),sig=p.get('signature'),hex='';
 if(sig){try{let bin=atob(sig.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(sig.length/4)*4,'='));hex=Array.from(bin,x=>x.charCodeAt(0).toString(16).padStart(2,'0')).join('')}catch{}}
 phase('Verifying your Telegram account…');
 let d=await post(u,{op:'login',initData:init,sig:hex});
 if(!d.ok)throw Error(d.error||'signature_invalid');
 if(!/^\d{1,20}$/.test(d.uid)||typeof d.token!=='string')throw Error('signature_invalid');
 let auth={endpoint:u,uid:d.uid,token:d.token};
 phase('Preparing your workspace…');
 let native=await post(auth.endpoint,{uid:auth.uid,token:auth.token,op:'native_read'});
 if(!native.ok)throw Error('native_read');
 window.__arohaNative=native;window.__arohaNativeMode=true;window.__arohaAuth=auth;
 phase('Almost ready…');await load('core.js?v=20261217-targets-link-v11');delete window.__arohaAuth;await load('workspace.js?v=20261217-targets-link-v11');await load('practice.js?v=20261217-targets-link-v11');reveal();
 }catch(e){fallback(e?.message)}
})();