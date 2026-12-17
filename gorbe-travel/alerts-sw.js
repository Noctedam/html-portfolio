self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 event.waitUntil(self.registration.showNotification('Görbe Travel',{
   body:'Új üzenet érkezett a kéttelefonos próbában.',data:{trial:true},
   icon:'./assets/logo.png',tag:'gt-private',renotify:true
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
 const trial=!!event.notification.data?.trial;
 const ts=Number(event.notification.data?.ts)||0;
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const match=windows.find(c=>c.url.startsWith(self.registration.scope));
 if(match){await match.focus();match.postMessage(trial?{trial:true}:{openAlert:ts});return}
 return self.clients.openWindow(new URL(trial?'./?trial=1':'./?alert='+ts,self.registration.scope).href);
 })());
});
