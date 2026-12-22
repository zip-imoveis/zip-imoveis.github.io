// O portal mudou para /portal/. Este arquivo só desliga o antigo, que ficava na página inicial.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));
