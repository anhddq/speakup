/* Service worker: mở app tức thì từ bộ nhớ máy, tự cập nhật ngầm khi có mạng */
const V = "speakup-v5";
const VER = "?v=5"; // khớp với index.html
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-180.png"]
  .concat(["js/store.js", "js/speech.js", "js/music.js", "js/ai.js", "js/ui.js", "js/lesson.js", "js/app.js", "data/pron-data.js", "data/placement-test.js", "data/audio-index.js"]
    .concat(Array.from({ length: 12 }, (_, i) => "data/unit-" + String(i + 1).padStart(2, "0") + ".js")).map((p) => p + VER));
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
function refresh(req) {
  return fetch(req).then((r) => { if (r && r.ok) { const cp = r.clone(); caches.open(V).then((c) => c.put(req, cp)); } return r; });
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  const same = u.origin === location.origin;
  const cdn = /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.host);
  if (!same && !cdn) return;
  // Dùng bản lưu ngay (nhanh, chạy được khi mạng yếu), đồng thời tải bản mới để lần sau dùng
  e.respondWith(caches.match(req, { ignoreSearch: same && !u.search.includes("v=") }).then((hit) => {
    const net = refresh(req).catch(() => hit);
    return hit || net;
  }));
});
