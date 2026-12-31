// Setiap kali Anda mengunggah pembaruan kode, cukup naikkan angka versi ini
const CACHE_NAME = 'grocify-v34';

const CORE_ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './favicon.ico'
];

// Hanya aset statis eksternal ini yang boleh di-cache (agar aman saat offline)
const CACHEABLE_EXTERNAL_HOSTS = [
    'fonts.googleapis.com',
    'fonts.gstatic.com'
];

// 1. Install: Unduh ulang semua file terbaru dan langsung aktifkan (skipWaiting)
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            const requests = CORE_ASSETS.map((url) => new Request(url, { cache: 'reload' }));
            await Promise.all(
                requests.map((req) =>
                    fetch(req)
                        .then((res) => {
                            if (res.ok) return cache.put(req.url, res);
                        })
                        .catch(() => null)
                )
            );
        }).then(() => self.skipWaiting())
    );
});

// 2. Activate: Hapus semua cache lama dan langsung ambil alih halaman yang sedang terbuka
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) return caches.delete(key);
                })
            )
        ).then(() => self.clients.claim())
    );
});

// 3. Fetch: Siap Offline (Cache-First untuk aset lokal & font, lewati Google Drive/Auth API)
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const reqUrl = new URL(event.request.url);

    // Abaikan skema non-http(s) seperti chrome-extension://
    if (reqUrl.protocol !== 'http:' && reqUrl.protocol !== 'https:') return;

    // Jangan pernah cache permintaan ber-token atau Google Drive / Login API
    if (
        event.request.headers.has('Authorization') ||
        reqUrl.hostname === 'www.googleapis.com' ||
        reqUrl.hostname === 'oauth2.googleapis.com' ||
        reqUrl.hostname === 'content.googleapis.com' ||
        reqUrl.hostname === 'accounts.google.com'
    ) {
        return;
    }

    // Untuk file di domain aplikasi sendiri
    if (reqUrl.origin === self.location.origin) {
        event.respondWith(
            caches.match(event.request, { ignoreSearch: true }).then((cached) => {
                if (cached) return cached;
                return fetch(event.request)
                    .then((networkRes) => {
                        if (networkRes && networkRes.ok) {
                            const resClone = networkRes.clone();
                            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
                        }
                        return networkRes;
                    })
                    .catch(() => {
                        if (event.request.mode === 'navigate') {
                            return caches.match('./index.html');
                        }
                    });
            })
        );
        return;
    }

    // Hanya cache aset eksternal statis (Google Fonts) agar tetap aman saat offline
    if (CACHEABLE_EXTERNAL_HOSTS.includes(reqUrl.hostname)) {
        event.respondWith(
            caches.match(event.request).then((cached) => {
                return cached || fetch(event.request).then((networkRes) => {
                    if (networkRes && networkRes.ok) {
                        const resClone = networkRes.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
                    }
                    return networkRes;
                }).catch(() => cached);
            })
        );
    }
});