// 離線快取：先拿網路上的最新版，沒網路時用快取。新增遊戲時把路徑加進 FILES。
const CACHE = 'games-v18';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './games/fruit-slice/',
  './games/bubble-pop/',
  './games/pet/',
  './games/coloring/',
  './games/match/',
  './games/tidy-up/',
  './games/colors/',
  './games/cars/',
  './games/tidy-house/',
  './common/kid.js',
  './common/voice.js',
  './common/voice/list.js',
  './common/voice/an-ok-bird.mp3',
  './common/voice/an-ok-cat.mp3',
  './common/voice/an-ok-cow.mp3',
  './common/voice/an-ok-dog.mp3',
  './common/voice/an-ok-duck.mp3',
  './common/voice/an-ok-elephant.mp3',
  './common/voice/an-ok-frog.mp3',
  './common/voice/an-ok-goat.mp3',
  './common/voice/an-ok-horse.mp3',
  './common/voice/an-ok-owl.mp3',
  './common/voice/an-ok-pig.mp3',
  './common/voice/an-ok-rooster.mp3',
  './common/voice/an-ok-sheep.mp3',
  './common/voice/an-quiz.mp3',
  './common/voice/an-say-bird.mp3',
  './common/voice/an-say-cat.mp3',
  './common/voice/an-say-cow.mp3',
  './common/voice/an-say-dog.mp3',
  './common/voice/an-say-duck.mp3',
  './common/voice/an-say-elephant.mp3',
  './common/voice/an-say-frog.mp3',
  './common/voice/an-say-goat.mp3',
  './common/voice/an-say-horse.mp3',
  './common/voice/an-say-owl.mp3',
  './common/voice/an-say-pig.mp3',
  './common/voice/an-say-rooster.mp3',
  './common/voice/an-say-sheep.mp3',
  './common/kid.css',
  './common/vehicles.js',
  './games/piano/',
  './games/band/',
  './games/shapes/',
  './games/carwash/',
  './games/fireworks/',
  './games/aquarium/',
  './games/cooking/',
  './games/peekaboo/',
  './games/teeth/',
  './games/bedtime/',
  './games/blocks/',
  './games/milk/',
  './games/doctor/',
  './games/fire/',
  './games/train/',
  './games/shop/',
  './games/garden/',
  './games/dino/',
  './games/animals/',
  './games/animals/sounds/dog.mp3',
  './games/animals/sounds/cat.mp3',
  './games/animals/sounds/cow.mp3',
  './games/animals/sounds/pig.mp3',
  './games/animals/sounds/sheep.mp3',
  './games/animals/sounds/rooster.mp3',
  './games/animals/sounds/horse.mp3',
  './games/animals/sounds/frog.mp3',
  './games/animals/sounds/elephant.mp3',
  './games/animals/sounds/goat.mp3',
  './games/animals/sounds/duck.mp3',
  './games/animals/sounds/owl.mp3',
  './games/animals/sounds/bird.mp3',
  './games/coloring/fonts/noto-emoji-lines.woff2',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
