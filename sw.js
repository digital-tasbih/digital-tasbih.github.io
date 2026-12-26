/* অফলাইন: প্রথমবার সব ফাইল ফোনে রাখে, পরে নেট ছাড়াও চলে */
const V='tasbih-69cfae470b',FILES=["./", "dua.json", "fonts.css", "fonts/amiri-quran.woff2", "fonts/baloo-da-2-bengali.woff2", "fonts/baloo-da-2-latin.woff2", "fonts/hind-bengali-400.woff2", "fonts/hind-bengali-500.woff2", "fonts/hind-bengali-600.woff2", "fonts/hind-bengali-700.woff2", "fonts/hind-latin-400.woff2", "fonts/hind-latin-500.woff2", "fonts/hind-latin-600.woff2", "fonts/hind-latin-700.woff2", "fonts/noto-sans-bengali-bengali.woff2", "fonts/noto-sans-bengali-latin.woff2", "fonts/noto-serif-bengali-bengali.woff2", "fonts/noto-serif-bengali-latin.woff2", "fonts/scheherazade-400.woff2", "fonts/scheherazade-700.woff2", "fonts/uthmanic-hafs.otf", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable.png", "index-sura.json", "learn.json", "manifest.webmanifest", "quran-1.json", "quran-2.json", "quran-3.json", "quran-4.json", "quran-5.json", "quran-6.json", "quran-7.json", "quran-8.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tasbih-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>r.ok?r:caches.match('./').then(c=>c||r)).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>c||fetch(e.request)));
});
