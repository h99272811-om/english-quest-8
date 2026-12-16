const CACHE="eq8-v932-audio5";
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/0116d6c866237061e5c65f12.jpg", "./assets/0341f048a98132f270c9b380.jpg", "./assets/050330f42bcfcd2a1351f737.jpg", "./assets/063312c804af94131f1c7fbe.jpg", "./assets/0634341589962f126989ccf4.jpg", "./assets/09110a117a39ed2717f49ec2.jpg", "./assets/09fa6f3f19c77b77126a87ee.jpg", "./assets/0ae93b7709660b8e5d6f952b.jpg", "./assets/0c9fb1a4d19e63a60b546c4b.jpg", "./assets/0e9b163bd831fe09ea603e03.jpg", "./assets/0f7b6b3cce129a32b79ba7dd.jpg", "./assets/106dbefe0dc5c760a42980eb.mp3", "./assets/14451eadb9280b0f3bbaf0ba.jpg", "./assets/14589930a9fb46403941d92f.jpg", "./assets/16321d9c2c3c76c3ac66a382.jpg", "./assets/169bb8860e8758e4b8de42df.jpg", "./assets/18e147edea0c946bd57eeda7.jpg", "./assets/1a5444861f94361e8ceb6c9c.jpg", "./assets/1d66f9cdecff916041aacc4a.mp3", "./assets/1dc64d7e9908260de5d2491c.jpg", "./assets/1f56b4543a62cfbd1a5d7f26.jpg", "./assets/2102022f8e7439f13e5d073c.jpg", "./assets/21221c562a6f4351e9080a88.jpg", "./assets/28ca313d4fd60d023f829667.jpg", "./assets/296725ecc412335bb3ff1423.jpg", "./assets/29de1bc9c29d77c07e5c5a8e.jpg", "./assets/2cf0b0db9b8e314dc10d0c61.jpg", "./assets/2ded040950c2804ba1abeeea.mp3", "./assets/2f241e2efaf88e2cb4ce4ac9.jpg", "./assets/2fb9d6bf56746fbc8a78ba19.jpg", "./assets/32b1c28e891f81ace0860f83.jpg", "./assets/344304b0b04b1f6d42dd8fba.jpg", "./assets/34b45caf26c8e73a564ac22f.jpg", "./assets/350d18607b718b738900888c.jpg", "./assets/35a021ffc6cde55feedbecca.jpg", "./assets/362e415b30e3d154ff853de3.mp3", "./assets/3682020adbca9bebbdf68dc3.jpg", "./assets/3757cac4c64f09eadfbad626.jpg", "./assets/375e20f4d7888876e724b3cf.jpg", "./assets/3783637f82fc66938d09a119.mp3", "./assets/4070bad6dbbb218553dd611e.jpg", "./assets/42b878c3878f0e5c08527047.jpg", "./assets/42fca70f74196c173f87468b.jpg", "./assets/45a37ab10999d981875e830e.jpg", "./assets/4738ae97766ae916adf473ab.jpg", "./assets/474dfebb83492682ce7a7fe8.jpg", "./assets/483f0adecc8d3131c87dc1ad.jpg", "./assets/4a06a29574ab140ff2c80e47.jpg", "./assets/4c6ccd536e5d55888cba4928.mp3", "./assets/4d284a5080a89baa7ad75c09.jpg", "./assets/4ddee074a06a9f6ad836b35f.jpg", "./assets/4e2d7ad8f44faadc3e04cf47.jpg", "./assets/4f9d6b1d553c9425f1b4befe.jpg", "./assets/50ed4a4d87bbcb01655e30de.jpg", "./assets/51102d6bde830679efd4b3bd.jpg", "./assets/55261752bb1970a0071812f5.jpg", "./assets/5aebfd7cf948c67827b2966f.jpg", "./assets/5be4bbda96359da48faf75fe.jpg", "./assets/5cc512d0ccc9d049ca0000c0.jpg", "./assets/5eaab7157908bdac22529d86.jpg", "./assets/5ecc9f3d7c21305227794ae2.jpg", "./assets/5f8c3e88ccfbe28aff3f2ba3.jpg", "./assets/5fa0a7a06a38d951e0d909c9.jpg", "./assets/611f90897f5e963f37a1c6bc.jpg", "./assets/613dcf60c07f537a0753f075.jpg", "./assets/6261b47877bc22b6c2aca512.jpg", "./assets/66834b631fa2c68c051f0a81.mp3", "./assets/6c1c3a888c89e9353f11a7f5.jpg", "./assets/6d9de1b87d7d394c6e05877b.jpg", "./assets/7470264f1728f62738243842.jpg", "./assets/7837ee71c26f1f154daa082a.jpg", "./assets/7849c92564ced2e0c5534f17.jpg", "./assets/79af723b89c8e90412fae639.jpg", "./assets/7a1d86a726148539dce7f52e.jpg", "./assets/7ae4ec34bc43bb8cf835a03e.jpg", "./assets/7cae959ff7f70a9bfc3f2cab.jpg", "./assets/7d19faa82c4ee42225603c53.jpg", "./assets/7daac24b597c796c70251726.jpg", "./assets/7fd9b158e3d7d4b3cd7af841.jpg", "./assets/81667d4ce290955d1ac8fc48.jpg", "./assets/84643d8c74fe64adce9cd702.jpg", "./assets/84c5d04bd08ac6d25b0e83fd.jpg", "./assets/860cc304084c6a09e1f75d96.jpg", "./assets/86d7b5ea164c9c38e8fc4f2b.jpg", "./assets/88f50524dc3d837a860b63e9.jpg", "./assets/88f60a31250069ae236771cc.jpg", "./assets/89f0d0d2ccc93a3f8529c110.jpg", "./assets/8b8466c8d76401e64079abfe.jpg", "./assets/92cfda20ddfaa4e80402e6cd.jpg", "./assets/935b7b2acf4ac120dacb6a16.jpg", "./assets/946946df07ee87f9db806a5e.jpg", "./assets/947fcda0ae92aaf9fa3867ae.jpg", "./assets/94b8dce3c8baae669c00a63f.jpg", "./assets/977560a4a0b8dad01e5a6d4d.jpg", "./assets/9a8258d5c8decec37687b678.jpg", "./assets/9ba9baa394ad4e5fa1f9130e.jpg", "./assets/9cb401e5a850f54d06d82ce5.jpg", "./assets/9dbcb9c4e689a86633604c3a.mp3", "./assets/a00258efbed3e62ca787453b.jpg", "./assets/a0920934470b8a8e85295682.jpg", "./assets/a17810cbe6085e9427686813.jpg", "./assets/a31d54e4b7cd781f5806cf00.jpg", "./assets/a49457ebddcff9bed3347e9d.jpg", "./assets/a55e6026f10949d31a9451b8.jpg", "./assets/a866a0a57f75b3a8afd8836e.jpg", "./assets/a8f354656874f6678c99d81b.jpg", "./assets/a940f13a98ae6267802215f5.jpg", "./assets/aa77b840a1111888fc0ecaf2.jpg", "./assets/aadd67108f01b6b09a2da972.jpg", "./assets/b197b7a7464d7d17eaeb54ab.jpg", "./assets/b3167751fee8da5a34638599.jpg", "./assets/b3c178c4f7f3aa0c527b6f56.jpg", "./assets/b40a8108f8c00bf393e4a87e.jpg", "./assets/b5db7fce483c66dce347c763.jpg", "./assets/b6cc7286e1870afbfad79660.jpg", "./assets/b78fc1cc7aedd6cd49da6811.jpg", "./assets/b859c12f9c2a4218414cdcd6.jpg", "./assets/bc710282e12370bdd452795f.jpg", "./assets/be7653015d753cdeab71a1d1.jpg", "./assets/bef8652a3ea219a2b9a44458.jpg", "./assets/c05307ca3c95c95278d7d388.jpg", "./assets/c26aae3c892250573bd872bd.jpg", "./assets/c2b567a36eccbf72e5bfe142.jpg", "./assets/c2fc1a77a7b35b38cdf5e8b0.jpg", "./assets/c3ebd1cf5a151f6fc1322f8d.mp3", "./assets/c488fa0d0b9d2191e2569e44.jpg", "./assets/c7362448127d3f82acf4b8f9.jpg", "./assets/c74307241099243e1b1f6baf.jpg", "./assets/c79d3789f81f891de2b5e2db.jpg", "./assets/c82958faa0e005c9ec25c036.jpg", "./assets/c8b5373e8225e9b654f88130.jpg", "./assets/c8e081c17812cb4f0f575806.jpg", "./assets/cabb61484add60591c24a47d.jpg", "./assets/ce02a2967ad9c875c0cb0e85.jpg", "./assets/d1587963aa8294ccbcc65f9c.jpg", "./assets/d30faf8b02a60027b06c0ff5.jpg", "./assets/d3f5266793cba6d95870754f.jpg", "./assets/dd285e73571c33365f651179.jpg", "./assets/dd5becea11cd4fd44adbc8d4.jpg", "./assets/dff63f63711a8cdf783a5815.jpg", "./assets/e3bcaa0ef4a13efbfaa5cee4.jpg", "./assets/e4dd33d2b0d8fbddc6cb2e64.jpg", "./assets/e5d92e0c50ec8c00ef6d17ac.jpg", "./assets/e628169fedb626bd65effea7.jpg", "./assets/e67435ddecdb014d9190efee.jpg", "./assets/e974a85d2985f0dbe207ef3d.jpg", "./assets/eab3915876374706093bf816.jpg", "./assets/edf5357c1ae4d04a0aa41937.jpg", "./assets/ee5901390fabb14c2c4300bc.jpg", "./assets/f2cc569885b39fa7644b3a8c.jpg", "./assets/f48c2b895fc5227669fb1ac6.jpg", "./assets/f4d8e5f0060402576d813a76.jpg", "./assets/f5b637b42cc21a411d1d2c96.jpg", "./assets/f92f976e3510962b11a0a2da.mp3", "./assets/f94e16ee14de5b07c97153b2.jpg", "./assets/fbc6d19fa6859e7fbe573ad6.jpg", "./assets/fd1205ddf1c7a258660f2599.jpg", "./assets/fd14c52af2ddbb445c3f9d2f.jpg", "./assets/fd79e90e72f1727437e3fdbb.jpg", "./assets/fd891c398037a7f053f5d3d4.jpg"];
FILES.push(...["./pdf/English_Quest_8_Model_A.pdf", "./pdf/English_Quest_8_Model_B.pdf", "./pdf/English_Quest_8_Model_C.pdf", "./pdf/English_Quest_8_Model_D.pdf", "./pdf/English_Quest_8_Model_E.pdf"]);
const tracks={"./assets/106dbefe0dc5c760a42980eb.mp3": 3199197, "./assets/1d66f9cdecff916041aacc4a.mp3": 2585757, "./assets/2ded040950c2804ba1abeeea.mp3": 2879805, "./assets/362e415b30e3d154ff853de3.mp3": 2317917, "./assets/3783637f82fc66938d09a119.mp3": 3065853, "./assets/4c6ccd536e5d55888cba4928.mp3": 2619453, "./assets/66834b631fa2c68c051f0a81.mp3": 3175005, "./assets/9dbcb9c4e689a86633604c3a.mp3": 2466237, "./assets/c3ebd1cf5a151f6fc1322f8d.mp3": 2205885, "./assets/f92f976e3510962b11a0a2da.mp3": 2858205};
async function storeOne(c,path,prior){
 const req=new Request(new URL(path,self.registration.scope),{cache:'reload'});
 for(let i=0;i<3;i++){
  try{
   const existing=i===0&&prior&&await prior.match(req);
   if(existing&&existing.status===200&&(!tracks[path]||(await existing.blob()).size===tracks[path]))return;
   const res=await fetch(req);
   if(res.status!==200)throw Error('HTTP '+res.status);
   if(tracks[path]){
    const bytes=await res.arrayBuffer();
    if(bytes.byteLength!==tracks[path])throw Error('Incomplete audio');
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
    if(!path.includes(hash.slice(0,24)))throw Error('Audio mismatch');
    await c.put(req,new Response(bytes,{headers:{'Content-Type':'audio/mpeg','Content-Length':String(bytes.byteLength),'Accept-Ranges':'bytes'}}));
   }else await c.put(req,res);
   return
  }catch(err){if(i===2)throw err;await new Promise(resolve=>setTimeout(resolve,750*(i+1)))}
 }
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 if((await caches.keys()).includes('eq8-v932-audio6')&&!(await (await caches.open('eq8-v932-audio6')).match(self.registration.scope)))await caches.delete('eq8-v932-audio6');
 const c=await caches.open(CACHE);
 const prior=(await caches.keys()).includes('eq8-v932-audio5')?await caches.open('eq8-v932-audio5'):null;
 const home=await fetch(new URL('./papers.html',self.registration.scope).href,{cache:'reload'});
 if(!home.ok)throw Error('Update unavailable');
 const markup=await home.text();
 if(!markup.includes('const developed=sentences.filter'))throw Error('Waiting for updated page');

 const files=FILES.filter(p=>!tracks[p]&&p!=='./'&&p!=='./index.html');
 for(let i=0;i<files.length;i+=6)await Promise.all(files.slice(i,i+6).map(p=>storeOne(c,p,prior)));
 let count=0;
 const audio=Object.keys(tracks);
 for(let i=0;i<audio.length;i+=2){
  await Promise.all(audio.slice(i,i+2).map(p=>storeOne(c,p,prior)));
  count+=2;
  for(const client of await self.clients.matchAll({includeUncontrolled:true,type:'window'}))if(client.url.startsWith(self.registration.scope))client.postMessage({cache:CACHE,count});
 }
 for(const name of ['./','./index.html','./download.html','./install.html','./exams.html','./papers.html'])await c.put(new URL(name,self.registration.scope).href,new Response(markup,{headers:{'Content-Type':'text/html;charset=utf-8'}}));
 await self.skipWaiting();
})()));
self.addEventListener('message',e=>{
 if(e.data?.action!=='repair-audio'||!e.source?.url.startsWith(self.registration.scope)||!e.ports[0])return;
 e.waitUntil((async()=>{
 try{
 const c=await caches.open(CACHE);let count=0;
 for(const path of Object.keys(tracks)){
 const hit=await c.match(new URL(path,self.registration.scope).href);
 if(!hit||hit.status!==200||(await hit.blob()).size!==tracks[path])await storeOne(c,path);
 e.source.postMessage({cache:CACHE,count:++count});
 }
 e.ports[0].postMessage(true)
 }catch{e.ports[0].postMessage(false)}
 })())
});

self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('eq8-v932-')&&k!==CACHE)await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE); const hit=await c.match(r,{ignoreSearch:r.mode==='navigate'}); if(hit){const range=r.headers.get('Range');if(range){const b=await hit.arrayBuffer();const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(m){const a=Number(m[1]),z=m[2]?Math.min(Number(m[2]),b.byteLength-1):b.byteLength-1;if(a>=b.byteLength||a>z)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${b.byteLength}`}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});}}return hit;}try{return await fetch(r)}catch(err){if(r.mode==='navigate')return (await c.match('./index.html'))||Response.error();return Response.error();}})());});
