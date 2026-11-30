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

  // The page is the whole app. Online, fetch it fresh and keep that copy as
  // the offline fallback (only the app page itself, never a screenshot or
  // LICENSE opened directly). On weak signal, serve the saved copy after
  // 3.5s while the network response still refreshes it in the background.
  if (request.mode === 'navigate'){
    const { pathname } = new URL(request.url);
    const cached = caches.open(CACHE_NAME)
      .then(cache => cache.match(INDEX_URL))
      .catch(() => undefined);
    const network = fetch(request);

    event.waitUntil(network.then(async response => {
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && response.type === 'basic' &&
          (pathname === new URL(self.registration.scope).pathname ||
           pathname === new URL(INDEX_URL).pathname) &&
          contentType.toLowerCase().includes('text/html')){
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(INDEX_URL, copy);
      }
    }).catch(() => {}));

    const preferred = network.then(async response =>
      response.status >= 500 ? (await cached) || response : response
    ).catch(async () => (await cached) || Response.error());

    let timer;
    const timeout = new Promise(resolve => {
      timer = setTimeout(async () => resolve((await cached) || preferred), 3500);
    });
    event.respondWith(Promise.race([preferred, timeout]).finally(() => clearTimeout(timer)));
    return;
  }

  event.respondWith(caches.open(CACHE_NAME).then(async cache =>
    (await cache.match(request)) || fetch(request)
  ));
});
