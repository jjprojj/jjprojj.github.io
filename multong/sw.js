// 예전에 휴대폰에 저장된 게임 파일을 치우고 스스로 꺼진다
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('multong'))await caches.delete(k);await self.registration.unregister()})()));
