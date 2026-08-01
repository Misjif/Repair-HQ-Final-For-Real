const C="blackmoor-v21";
const CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin!==location.origin)return;                 // never cache Firebase traffic
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{
    if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(req,cl));}
    return res;}).catch(()=>{
      if(req.mode==="navigate")return caches.match("./index.html");
      return new Response("",{status:504,statusText:"offline"});})));});
