  (() => {
    const status = document.getElementById('pwa-status');
    const title = document.getElementById('pwa-title');
    const message = document.getElementById('pwa-message');
    const installButton = document.getElementById('pwa-install');
    const dismissButton = document.getElementById('pwa-dismiss');
    if (!status || !title || !message || !installButton) return;

    let installPrompt = null;
    let statusDismissed = false;
    const showStatus = (heading, detail, showInstall = false) => {
      if (statusDismissed) return;
      title.textContent = heading;
      message.textContent = detail;
      installButton.hidden = !showInstall;
      if (/^Cài đặt Privacy/.test(heading)) { try { if (localStorage.getItem('pclip_pwa_seen')) return; localStorage.setItem('pclip_pwa_seen', '1'); } catch { } }
      status.classList.add('show');
      clearTimeout(status._t); status._t = setTimeout(() => status.classList.remove('show'), 7000);
    };

    dismissButton?.addEventListener('click', () => {
      statusDismissed = true;
      status.classList.remove('show');
    });

    const standalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (standalone()) {
      showStatus('Privex đã được cài đặt', 'Ứng dụng đang chạy ở chế độ độc lập.');
    } else {
      showStatus('Cài đặt Privex', 'Thêm ứng dụng vào màn hình chính để mở nhanh và sử dụng ngoại tuyến.', false);
    }

    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      installPrompt = event;
      showStatus('Cài đặt Privex', 'Cài ứng dụng để mở độc lập và dùng lại các tài nguyên đã lưu.', true);
    });

    installButton.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      installButton.hidden = true;
      if (choice?.outcome === 'accepted') {
        showStatus('Đang cài đặt Privex', 'Bạn có thể mở ứng dụng từ màn hình chính hoặc danh sách ứng dụng.');
      }
    });

    window.addEventListener('appinstalled', () => {
      installButton.hidden = true;
      showStatus('Cài đặt thành công', 'Privex đã được thêm vào thiết bị.');
    });

    window.addEventListener('online', () => {
      showStatus('Đã có kết nối Internet', 'Các tài nguyên đã lưu vẫn có thể sử dụng khi ngoại tuyến.');
    });
    window.addEventListener('offline', () => {
      showStatus('Bạn đang ngoại tuyến', 'Ứng dụng sẽ dùng bản lưu cục bộ. Một số tính năng gọi API trực tuyến sẽ tạm ngừng.');
    });

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', async () => {
        try {
          const registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
          await navigator.serviceWorker.ready;
          const notifyController = () => {
            const controller = navigator.serviceWorker.controller;
            if (controller) controller.postMessage({ type: 'GET_CACHE_STATUS' });
          };
          notifyController();
          navigator.serviceWorker.addEventListener('controllerchange', notifyController);
          navigator.serviceWorker.addEventListener('message', event => {
            const data = event.data || {};
            if (data.type === 'CACHE_STATUS') {
            }
          });
          // Giúp trang nhận bản SW mới sau khi triển khai phiên bản cập nhật.
          registration.update().catch(() => {});
        } catch (error) {
          console.warn('[Privex PWA] Không thể đăng ký Service Worker:', error);
          showStatus('Chế độ offline chưa khả dụng', 'Hãy mở ứng dụng qua HTTPS hoặc localhost; không hỗ trợ mở trực tiếp bằng file://.');
        }
      });
    } else {
      showStatus('Không thể bật PWA', 'Trình duyệt này không hỗ trợ Service Worker hoặc trang đang mở bằng file://.');
    }
  })();