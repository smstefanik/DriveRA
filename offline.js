// The build inserts a content hash and the list of files needed for a full lap.
const prefix='drive-ra-'+self.registration.scope+'-'
const cacheName=prefix+'63c17289524556110ddf1ae21e339ae477f3d4ed3f41e036091741113eec00a2'
const files=["index.html","drive.js","style.css","manifest.webmanifest","assets/icon-192.png","assets/icon-512.png","assets/title.woff2","assets/body.woff2","assets/bold.woff2","assets/garage.jpg","assets/redbull.jpg","assets/passat.jpg","assets/atlas.jpg","assets/odyssey.jpg","assets/element.jpg","assets/camry.jpg","assets/tempo.jpg","assets/prizm.jpg","assets/crown.jpg"]
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)))
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys
   .filter(key=>key.startsWith(prefix)&&key!==cacheName)
   .map(key=>caches.delete(key)))))
})
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET')return
 const base=self.registration.scope
 const key=request.url===base?base+'index.html':request.url
 if(!files.some(file=>base+file===key))return
 event.respondWith(caches.open(cacheName).then(async cache=>await cache.match(key)||fetch(request)))
})
