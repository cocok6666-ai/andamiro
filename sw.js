const BUILD = '2027-01-02';
const CACHE = 'andamiro-v344';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192-3.png', './icons/icon-512-3.png', './data/proverbs.json', './data/words.json', './data/tags.json', './data/wtags.json', './data/quiz.json', './data/wquiz.json', './data/emoji.json', './data/fix.json', './data/tricky.json', './data/pic.json', './data/cho.json', './data/videos.json', './icons/hero-tiger.png','./data/bg/tile.webp','./data/bg/thatch.webp','./data/bg/gate.webp','./data/bg/palace.webp','./data/bg/temple.webp','./data/bg/lawn.webp','./data/bg/pagoda.webp','./data/bg/thatchf.webp','./data/bg/palacef.webp','./data/art/b1.webp','./data/art/b2.webp','./data/art/b3.webp','./data/art/b4.webp','./data/art/k1.webp','./data/art/k2.webp','./data/art/k3.webp','./data/art/k4.webp','./data/art/yak.webp','./data/art/candy.webp','./data/art/cake.webp','./data/art/coin.webp','./data/art/plate.webp','./data/art/bowl.webp','./data/art/pouch.webp','./data/art/kite.webp','./data/art/kt1.webp','./data/art/kt2.webp','./data/art/kt3.webp','./data/art/kt4.webp','./data/art/kt5.webp','./data/art/fan.webp','./data/fly/bee.webp','./data/fly/kite2.webp','./data/fly/kite1.webp','./data/fly/swallow.webp','./data/fly/ray.webp','./data/fly/bfly1.webp','./data/fly/dfly1.webp','./data/fly/bfly2.webp','./data/fly/dfly2.webp','./data/fly/dfly3.webp','./data/fly/kestrel.webp','./data/fly/pigeon.webp','./data/fly/ladybug.webp','./data/fly/sparrow.webp','./data/fly/magpie.webp','./data/fly/pheasant.webp', './icons/hero-rooster.png','./icons/hero-quiz.webp', './icons/dk/01.webp','./icons/dk/02.webp','./icons/dk/03.webp','./icons/dk/04.webp','./icons/dk/05.webp','./icons/dk/06.webp','./icons/dk/07.webp','./icons/dk/08.webp','./icons/dk/09.webp','./icons/dk/10.webp','./icons/dk/11.webp','./icons/dk/12.webp','./icons/dk/13.webp','./icons/dk/14.webp','./icons/dk/15.webp','./icons/dk/16.webp','./icons/dk/17.webp','./icons/dk/18.webp','./icons/dk/19.webp','./icons/dk/20.webp','./icons/dk/21.webp','./icons/dk/22.webp','./icons/dk/23.webp','./icons/dk/24.webp','./icons/dk/25.webp','./icons/dk/26.webp','./icons/dk/27.webp','./icons/dk/28.webp','./icons/dk/29.webp','./icons/dk/30.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 같은 사이트 파일: 인터넷이 되면 최신 파일, 안 되면 저장해 둔 파일
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, {cache:'no-cache'}).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
