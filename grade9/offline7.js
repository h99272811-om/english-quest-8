const cache='eq9-install2',files=["./offline-template.txt","./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest", "./assets/02-4.jpg", "./assets/02-5.jpg", "./assets/04-5.jpg", "./assets/04-7.jpg", "./assets/01-7.jpg", "./assets/03-7.jpg", "./assets/03-3.jpg", "./assets/02-1.jpg", "./assets/01-5.jpg", "./assets/05-3.jpg", "./assets/04-3.jpg", "./assets/02-2.jpg", "./assets/04-1.jpg", "./assets/02-3.jpg", "./assets/05-2.jpg", "./assets/01-3.jpg", "./assets/04-2.jpg", "./assets/01-4.jpg", "./assets/05-7.jpg", "./assets/03-1.jpg", "./assets/05-6.jpg", "./assets/01-6.jpg", "./assets/04-6.jpg", "./assets/05-1.jpg", "./assets/05-5.jpg", "./assets/03-5.jpg", "./assets/02-7.jpg", "./assets/05-4.jpg", "./assets/03-4.jpg", "./assets/01-1.jpg", "./assets/03-6.jpg", "./assets/01-2.jpg", "./assets/03-2.jpg", "./assets/04-4.jpg", "./assets/02-6.jpg", "./pdf/English_Quest_9_Model_04.pdf", "./pdf/English_Quest_9_Model_02.pdf", "./pdf/English_Quest_9_Model_01.pdf", "./pdf/English_Quest_9_Model_05.pdf", "./pdf/English_Quest_9_Model_03.pdf", "./assets/04-2.mp3", "./assets/03-1.mp3", "./assets/02-2.mp3", "./assets/04-1.mp3", "./assets/02-1.mp3", "./assets/05-1.mp3", "./assets/01-1.mp3", "./assets/05-2.mp3", "./assets/03-2.mp3", "./assets/01-2.mp3"];
async function fill(){
 const c=await caches.open(cache);let count=0;
 for(let path of files){
 let r=await fetch(path,{cache:'reload'});if(!r.ok||r.status!==200)throw Error(path);
 await c.put(path,r);
 if(path.endsWith('.mp3')){count++;for(let w of await clients.matchAll({includeUncontrolled:true}))w.postMessage({cache,count})}
 }
 await c.put('./',await c.match('./index.html'))
}
self.oninstall=e=>e.waitUntil(fill().then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(clients.claim())
self.onmessage=e=>{if(e.data.action==='repair-audio')e.waitUntil(fill().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))}
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
