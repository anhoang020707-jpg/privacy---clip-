// Privex: chạy khi mất mạng. Đổi số phiên bản ở CACHE_NAME mỗi khi muốn xoá sạch bộ nhớ đệm cũ.
const CACHE_NAME = "privacy-clip-v22-shell-1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./guard.js",
  "./app.css?v=16",
  "./supabase-config.js",
  "./engine.js?v=16",
  "./cloud-sync.js?v=16",
  "./features.js?v=16",
  "./read.js?v=16",
  "./scam.js?v=16",
  "./brand.js?v=16",
  "./ui.js?v=16",
  "./more.js?v=16",
  "./tools.js?v=16",
  "./send.js?v=16",
  "./docs.js?v=16",
  "./pass.js?v=16",
  "./nghe.js?v=16",
  "./kien.js?v=16",
  "./hoi.js?v=16",
  "./extra.js?v=16", "./muc.js?v=16",
  "./pwa.js?v=16",
  "./chinh-sach.html",
  "./fonts/bevietnam-regular.woff",
  "./fonts/bevietnam-medium.woff",
  "./fonts/bevietnam-semibold.woff",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("privacy-clip-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Dữ liệu tài khoản và API có khoá: luôn hỏi thẳng máy chủ, KHÔNG BAO GIỜ lưu đệm.
  if (url.hostname.endsWith(".supabase.co") || url.hostname === "api.pwnedpasswords.com" || request.headers.has("authorization") || request.headers.has("apikey")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const save = response => {
      if (response && (response.ok || response.type === "opaque")) event.waitUntil(cache.put(request, response.clone()));
      return response;
    };

    // File của ứng dụng: lấy bản mới trên mạng trước, mất mạng mới dùng bản đã lưu.
    if (url.origin === self.location.origin) {
      try {
        return save(await fetch(request, { cache: "no-cache" }));
      } catch (error) {
        return (await cache.match(request)) ||
          (request.mode === "navigate" && await cache.match("./index.html")) || Response.error();
      }
    }

    // Thư viện từ CDN: dùng bản đã lưu trước cho nhanh.
    const cached = await cache.match(request);
    if (cached && !(cached.type === "opaque" && request.mode === "cors")) return cached;
    try {
      return save(await fetch(request));
    } catch (error) {
      return Response.error();
    }
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "GET_CACHE_STATUS") {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      const keys = await cache.keys();
      const clients = await self.clients.matchAll({ type: "window" });
      for (const client of clients) {
        client.postMessage({ type: "CACHE_STATUS", complete: true, cached: keys.length, failed: 0 });
      }
    })());
  }
});
