# Letters Social · Tết 2027

## Chạy dự án

```sh
npm install
npm run dev
```

## Cấu hình Supabase Auth

1. Tạo một project Supabase.
2. Sao chép `.env.example` thành `.env.local`, rồi điền Project URL và publishable key (hoặc anon key) trong phần API của project.
3. Trong Supabase Dashboard → Authentication → URL Configuration, thêm các địa chỉ callback:
   - `http://localhost:5173/mangxahoitet/`
   - `https://khanh-xino206.github.io/mangxahoitet/`
4. Chạy lại `npm run dev`. Đăng ký tài khoản dùng email xác nhận; các liên kết xác nhận/khôi phục sẽ quay về ứng dụng.

Không đưa `service_role` key vào frontend hoặc commit `.env.local`. Chỉ dùng publishable/anon key trong ứng dụng trình duyệt. Nếu build để deploy trên máy khác, cấu hình hai biến `VITE_SUPABASE_*` trong môi trường build trước khi chạy `npm run build`.

“Tìm tài khoản” yêu cầu email và gửi cùng luồng khôi phục mật khẩu. Thông báo không xác nhận email có tồn tại hay không để tránh dò tài khoản.

Đăng nhập được Supabase quản lý và tồn tại giữa các phiên. Bài viết, hồ sơ, bình luận và ví hiện vẫn lưu trong localStorage của trình duyệt, được tách theo tài khoản trên cùng trình duyệt; dữ liệu đó chưa đồng bộ giữa thiết bị/người dùng.

## Kiểm tra

```sh
npm run lint
npm run build
```
