const status=document.getElementById('offline-status'),button=document.getElementById('install');let promptEvent;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;button.hidden=false});
button.onclick=async()=>{if(!promptEvent)return;try{await promptEvent.prompt();await promptEvent.userChoice}finally{promptEvent=null;button.hidden=true}};
window.addEventListener('appinstalled',()=>{button.hidden=true});
function report(){status.textContent=(navigator.onLine?'Online':'Offline')+(navigator.serviceWorker?.controller?' · Offline shell active':' · Offline shell not yet active')}
window.addEventListener('online',report);window.addEventListener('offline',report);report();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js',{type:'module'}).then(reg=>{navigator.serviceWorker.addEventListener('controllerchange',report);reg.addEventListener('updatefound',()=>{reg.installing?.addEventListener('statechange',()=>{if(reg.waiting)status.textContent='Update ready — save and close all MUSE tabs, then reopen.'})});if(reg.waiting)status.textContent='Update ready — save and close all MUSE tabs, then reopen.'}).catch(()=>{status.textContent='Offline setup unavailable; studio can still run online.'})}
