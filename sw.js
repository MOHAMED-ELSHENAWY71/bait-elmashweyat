// بيت المشويات — الشبكة أولاً: أي نسخة جديدة مرفوعة بتظهر على طول، والنسخة المحفوظة احتياطي لو النت قاطع
const CACHE = 'bem-cs-v1';
self.addEventListener('install', e=>{ self.skipWaiting(); });
self.addEventListener('activate', e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e=>{
  const req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache:'no-store' }).then(res=>{
      if(res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put(req, copy)); }
      return res;
    }).catch(()=> caches.match(req).then(r=> r || caches.match('./')))
  );
});
