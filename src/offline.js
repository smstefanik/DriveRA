// The build inserts a content hash and the list of files needed for a full lap.
const prefix='drive-ra-'+self.registration.scope+'-'
const cacheName=prefix+'BUILD_HASH'
const files=BUILD_FILES
self.addEventListener('install',event=>{
 // Activate only after the full build is available, even with an older tab open.
 event.waitUntil(caches.open(cacheName)
   .then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))
   .then(()=>self.skipWaiting()))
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
