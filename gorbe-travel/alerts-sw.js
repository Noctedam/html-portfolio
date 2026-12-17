self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
 const ts=Number(event.notification.data?.ts)||0;
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const match=windows.find(c=>c.url.startsWith(self.registration.scope));
 if(match){await match.focus();match.postMessage({openAlert:ts});return}
 return self.clients.openWindow(new URL('./?alert='+ts,self.registration.scope).href);
 })());
});
