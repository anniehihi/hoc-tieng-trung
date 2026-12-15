self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
 e.waitUntil(Promise.all([self.clients.matchAll({includeUncontrolled:true}).then(l=>l.forEach(c=>c.postMessage('push'))),self.registration.showNotification(d.title||'Thẻ từ',{body:d.body||'',tag:d.tag||'card',renotify:true,icon:'band-icon.png'})]))});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('band.html')}))});
