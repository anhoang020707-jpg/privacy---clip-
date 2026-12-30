# Privex v8

Che thông tin trên ảnh ngay trên máy người dùng, két mã hóa đồng bộ qua Supabase.

- `index.html`, `app.css`: giao diện
- `engine.js`: quét, che, két, lịch sử
- `features.js`: che theo nơi nhận, soi như kẻ xấu, bản riêng từng người, mẫu giấy tờ, soi lừa đảo
- `read.js`: đọc chữ trong ảnh, nhận ra thông tin cá nhân kiểu Việt Nam
- `scam.js`: các kiểu lừa đảo
- `tools.js`: Chụp kín, Mật khẩu, Đang có người gọi, chạm vào chữ để che
- `brand.js`: logo, hiệu ứng, trang giới thiệu, Mực nhìn theo chuột
- `more.js`: đọc ảnh chụp tin nhắn, hướng dẫn khi lỡ lộ, câu từ chối, lời nhắc, chế độ chữ to
- `muc.js`: trợ lý Mực, chạy trên máy
- `cloud-sync.js`, `supabase-config.js`: tài khoản và đồng bộ
- `sw.js`: chạy khi mất mạng. Mỗi lần sửa file, đổi số trong `CACHE_NAME` để máy người dùng nhận bản mới
- `chinh-sach.html`: bản nháp chính sách riêng tư, cần điền phần trong ngoặc vuông

Trong thư mục này không được có khóa `sb_secret_`, `service_role` hay mật khẩu nào.

## v10

- `send.js`: gửi một ảnh cho nhiều nơi, mỗi người một bản có dấu ẩn
- `docs.js`: két giấy tờ, mã hóa rồi mới gửi lên kho `privacy-clip-sync`
- `pass.js`: kiểm tra mật khẩu và Sổ mật khẩu
- `hoi.js`: Hỏi Mực

## v12

- `nghe.js`: hiểu lời kể người dùng tự gõ (họ là ai, đòi gì, bạn đã lỡ làm gì), chạy trên máy
- `hoi.js`: Mực đảm nhận cả ba phần của mục Lừa đảo: Hỏi Mực, Đang có người gọi, Lỡ lộ thông tin

## v13

- `kien.js`: lời giải thích kỹ cho các câu hay hỏi về lừa đảo, chạy trên máy

## v14
- Gửi ảnh: mục đích được in nhỏ trên ảnh khi có nhập; chữ watermark mặc định tắt; thêm ô bật/tắt dấu ẩn.
- Ai làm lộ: tra ảnh bị cắt tốt hơn (lọc nét chữ, bỏ viền).

## v15
- Bỏ khóa AI, quét ảnh bằng AI ngoài, sao lưu két, đổi Gmail và kiểu che mặc định trong hồ sơ.
- Két hỏi lại mật khẩu mỗi lần vào.
- Quên mật khẩu: nút dưới ô mật khẩu, tự gửi mã, chỉ cho Gmail đã đăng ký; phải xác nhận việc xóa Két.

## v16
- Che ảnh: bỏ khung cuộn riêng, che/bỏ che hàng loạt, thêm mục đích "Khác".
- Che văn bản: chọn che từng chỗ, mở thêm Word, tải ra TXT, CSV, Word, PDF (extra.js).

## v17
- Sửa lỗi cửa sổ còn giữ mật khẩu cũ ghi đè dữ liệu; tài khoản đã bị hỏng đăng nhập lại được (cloud-sync.js).
