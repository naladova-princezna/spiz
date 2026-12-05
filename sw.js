// Service worker – offline režim + připomínání spotřeby (i na pozadí, kde to zařízení umí).
// Verzi zvyš při každé změně souborů, aby se vynutila aktualizace cache.
const CACHE = 'spiz-v12';

const APP_SHELL = [
  './', './index.html', './manifest.json', './html5-qrcode.min.js', './supabase.min.js',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './apple-touch-icon.png', './favicon-32.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Sdílená data vždy ze sítě (ať jsou nejnovější).
  if (url.pathname.endsWith('/data.json')) {
    e.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(
    caches.match(req).then((cached) => {
      const fromNet = fetch(req).then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fromNet;
    })
  );
});

/* ---------- Připomínání spotřeby ---------- */
// Čte malý "snapshot" dat, který aplikace ukládá do IndexedDB.
function swIdb(){ return new Promise((res,rej)=>{ const o=indexedDB.open('spiz-db',1);
  o.onupgradeneeded=()=>{ if(!o.result.objectStoreNames.contains('meta')) o.result.createObjectStore('meta'); };
  o.onsuccess=()=>res(o.result); o.onerror=()=>rej(o.error); }); }
function swGet(k){ return swIdb().then(db=>new Promise((res,rej)=>{ const t=db.transaction('meta','readonly');
  const r=t.objectStore('meta').get(k); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); })); }

async function zkontrolujSpotrebu(){
  let snap;
  try{ snap = await swGet('snapshot'); }catch(e){ return; }
  if(!snap || !Array.isArray(snap.polozky)) return;
  const DEN = 86400000;
  const dnes = new Date(); dnes.setHours(0,0,0,0);
  const prah = (typeof snap.prahDni === 'number') ? snap.prahDni : 3;
  let prosle = 0, brzy = 0; const nazvy = [];
  snap.polozky.forEach(p => {
    const d = Math.round((new Date(p.datumSpotreby + 'T00:00:00') - dnes) / DEN);
    if (d < 0) { prosle++; nazvy.push(p.nazev); }
    else if (d <= prah) { brzy++; nazvy.push(p.nazev); }
  });
  const celkem = prosle + brzy;
  if (!celkem) return;

  // Nanejvýš jednou denně.
  try{
    const dnesKlic = dnes.toISOString().slice(0,10);
    const last = await swGet('notif_den');
    if (last === dnesKlic) return;
    const db = await swIdb();
    await new Promise((res)=>{ const t=db.transaction('meta','readwrite'); t.objectStore('meta').put(dnesKlic,'notif_den'); t.oncomplete=()=>res(); t.onerror=()=>res(); });
  }catch(e){}

  const telo = (prosle?`Prošlé: ${prosle}. `:'') + (brzy?`Brzy skončí: ${brzy}. `:'') +
               (nazvy.length?`(${nazvy.slice(0,4).join(', ')}${nazvy.length>4?'…':''})`:'');
  await self.registration.showNotification('Spíž – zkontroluj spotřebu', {
    body: telo, icon:'icon-192.png', badge:'icon-192.png', tag:'spiz-spotreba', renotify:true
  });
}

self.addEventListener('periodicsync', (e) => { if (e.tag === 'spiz-check') e.waitUntil(zkontrolujSpotrebu()); });
self.addEventListener('sync', (e) => { if (e.tag === 'spiz-check') e.waitUntil(zkontrolujSpotrebu()); });

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type:'window' }).then((cs) => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  }));
});
