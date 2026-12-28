// Không cho trang khác nhúng Privex vào khung để lừa bấm nút (clickjacking)
if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { window.top.location = window.self.location.href; } catch (e) { } }
