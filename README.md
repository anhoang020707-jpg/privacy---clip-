# Privacy Clip — GitHub Pages

## Deploy
1. Tạo repository GitHub mới, chọn Public.
2. Upload toàn bộ nội dung thư mục này (không upload ZIP thay cho nội dung).
3. Vào Settings → Pages.
4. Build and deployment: Deploy from a branch.
5. Branch: `main`, folder: `/(root)` → Save.
6. Chờ GitHub Pages triển khai, mở URL GitHub Pages được cung cấp.

## Lưu ý
- Trang được đóng gói dưới dạng website tĩnh/PWA.
- Một số thư viện được tải từ CDN nên lần tải đầu cần Internet.
- Service worker cache app shell và các tài nguyên GET đã tải khi sử dụng; không đảm bảo mọi mô hình OCR/AI lớn đều offline.
- Các tính năng tài khoản trong HTML hiện tại là lưu cục bộ trên trình duyệt. GitHub Pages không cung cấp backend hoặc database dùng chung giữa nhiều người.
- Không đưa API key bí mật hoặc dữ liệu cá nhân thật lên repository công khai.
