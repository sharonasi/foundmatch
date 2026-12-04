self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function(e){
  var data={title:'Match',body:'הודעה חדשה'};
  try{ if(e.data) data=e.data.json(); }catch(err){}
  e.waitUntil(
    self.registration.showNotification(data.title||'Match', {
      body: data.body||'הודעה חדשה',
      icon: '/favicon.ico',
      tag: 'match-msg',
      renotify: true,
      vibrate: [200,100,200]
    })
  );
});

self.addEventListener('message', function(e){
  var d=e.data||{};
  if(d.type==='notify'){
    self.registration.showNotification(d.title||'Match', {
      body: d.body||'הודעה חדשה',
      icon: '/favicon.ico',
      tag: 'match-msg',
      renotify: true,
      vibrate: [200,100,200]
    });
  }
});

self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(function(list){
    if(list.length) return list[0].focus();
    return clients.openWindow('/');
  }));
});
