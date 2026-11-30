const CACHE_PREFIX = 'couturelf-';
const CACHE_NAME = CACHE_PREFIX + 'v1';
const INDEX_URL = new URL('index.html', self.registration.scope).href;
const PRECACHE_URLS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-maskable.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-192.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
].map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache =>
    cache.addAll(PRECACHE_URLS.map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name))
  )));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // The page is the whole app: fetch it fresh when online and keep that
  // copy as the offline fallback, so offline users get the last version
  // they saw instead of the one from the first install.
  if (request.mode === 'navigate'){
    event.respondWith(fetch(request).then(async response => {
      if (response.ok && response.type === 'basic'){
        const cache = await caches.open(CACHE_NAME);
        await cache.put(INDEX_URL, response.clone());
      }
      return response;
    }).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(INDEX_URL)) || Response.error();
    }));
    return;
  }

  event.respondWith(caches.open(CACHE_NAME).then(async cache =>
    (await cache.match(request)) || fetch(request)
  ));
});
