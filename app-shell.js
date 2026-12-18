(() => {
 const status=document.getElementById('ava-status');
 const button=document.getElementById('ava-install');
 let prompt;
 let ready=false;
 const show=()=>{status.textContent=navigator.onLine
    ? (ready ? 'Offline ready · Records stay on this device' : 'Records stay on this device · Back up regularly')
    : 'Offline · Records stay on this device';};
 addEventListener('online',show); addEventListener('offline',show);
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;button.hidden=false;});
 addEventListener('appinstalled',()=>{prompt=null;button.hidden=true;});
 button.onclick=async()=>{if(!prompt)return;const event=prompt;prompt=null;button.hidden=true;try{await event.prompt();}catch{status.textContent='Use your browser menu to install Ava Scanner.';}};
 if ('serviceWorker' in navigator && isSecureContext && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;show();}).catch(()=>show());
 }
 show();
})();