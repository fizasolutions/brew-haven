/* Brew Haven service worker — cache-first, so the game runs with no network. */
var CACHE = 'brew-haven-v1';
var ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "art/barista.png",
  "art/c00.png",
  "art/c01.png",
  "art/c02.png",
  "art/c03.png",
  "art/c04.png",
  "art/c05.png",
  "art/c10.png",
  "art/c11.png",
  "art/c12.png",
  "art/c13.png",
  "art/c14.png",
  "art/c15.png",
  "art/c20.png",
  "art/c21.png",
  "art/c22.png",
  "art/c23.png",
  "art/c24.png",
  "art/c25.png",
  "art/chair.png",
  "art/counter_front.png",
  "art/counter_wall.jpg",
  "art/d_board.png",
  "art/d_clock.png",
  "art/d_frame.png",
  "art/d_hplant.png",
  "art/d_lamp.png",
  "art/d_lights.png",
  "art/d_pampas.png",
  "art/d_plant.png",
  "art/d_record.png",
  "art/d_rug.png",
  "art/d_shelf.png",
  "art/d_vase.png",
  "art/floor_airport.jpg",
  "art/floor_bg.jpg",
  "art/floor_river.jpg",
  "art/floor_uptown.jpg",
  "art/grinder.png",
  "art/ic_americano.png",
  "art/ic_cake.png",
  "art/ic_coldbrew.png",
  "art/ic_espresso.png",
  "art/ic_flatwhite.png",
  "art/ic_latte.png",
  "art/ic_lemonade.png",
  "art/ic_mocha.png",
  "art/ic_orange.png",
  "art/ic_sandwich.png",
  "art/jug.png",
  "art/machine.png",
  "art/s00.png",
  "art/s01.png",
  "art/s02.png",
  "art/s03.png",
  "art/s04.png",
  "art/s05.png",
  "art/s10.png",
  "art/s11.png",
  "art/s12.png",
  "art/s13.png",
  "art/s14.png",
  "art/s15.png",
  "art/s20.png",
  "art/s21.png",
  "art/s22.png",
  "art/s23.png",
  "art/s24.png",
  "art/s25.png",
  "art/sack1.png",
  "art/sack2.png",
  "art/sack3.png",
  "art/sack4.png",
  "art/sack5.png",
  "art/syrup.png",
  "art/table.png",
  "art/title_bg.jpg",
  "art/w00.png",
  "art/w01.png",
  "art/w02.png",
  "art/w03.png",
  "art/w04.png",
  "art/w05.png",
  "art/w10.png",
  "art/w11.png",
  "art/w12.png",
  "art/w13.png",
  "art/w14.png",
  "art/w15.png",
  "art/w20.png",
  "art/w21.png",
  "art/w22.png",
  "art/w23.png",
  "art/w24.png",
  "art/w25.png",
  "art/waiter.png",
  "art/waiter_w.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-16.png",
  "icons/favicon-32.png",
  "icons/favicon-48.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(ASSETS.map(function(u){
      return c.add(new Request(u, {cache:'reload'})).catch(function(){ /* one missing file must not fail the install */ });
    }));
  }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k !== CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var r = e.request;
  if(r.method !== 'GET') return;
  if(new URL(r.url).origin !== self.location.origin) return;   /* fonts and other hosts go straight to the network */
  e.respondWith(
    caches.match(r).then(function(hit){
      if(hit) return hit;
      return fetch(r).then(function(res){
        if(res && res.status === 200 && res.type === 'basic'){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(r, copy); });
        }
        return res;
      }).catch(function(){ return caches.match('index.html'); });
    })
  );
});
