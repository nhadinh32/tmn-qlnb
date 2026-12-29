// Đặt ở địa chỉ cũ (GitHub Pages, repo tmn-qlnb) thay cho service worker của app. App cũ thấy file này như 1 bản mới nên báo
// "Có bản mới" và hỏi khi còn thứ chưa lưu, rồi mới gửi SKIP_WAITING và tải lại trang: lúc đó index.html đưa sang địa chỉ mới.
// Không tự giành quyền điều khiển, vì như vậy trang đang mở bị đổi giữa lúc người dùng đang làm.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

// Chỉ xoá bản lưu của app này: địa chỉ github.io dùng chung với các trang khác của cùng tài khoản.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name.includes(self.registration.scope)).map((name) => caches.delete(name))),
      ),
  );
});
