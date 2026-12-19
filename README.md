# 🏹 Nỏ bắn bóng

Điện thoại là cây nỏ, tivi (hoặc laptop/iPad) hiện game. Bé nghiêng điện thoại để ngắm, giữ ngón tay để kéo dây, nhả tay để bắn quả bóng có số tivi đọc to.

## Chạy thử trên máy

```bash
npm install
npm start
```

Mở http://localhost:3000 trên laptop, bấm **Mở trên TIVI**. Chơi thử một màn hình: rê chuột để ngắm, giữ chuột rồi nhả để bắn, phím **H** đổi chế độ người lớn.

> Cảm biến nghiêng trên điện thoại chỉ chạy khi trang dùng **HTTPS**. Vì vậy để dùng điện thoại thật, hãy đưa lên Render (bên dưới) thay vì dùng địa chỉ mạng nội bộ.

## Đưa lên GitHub

```bash
git init
git add .
git commit -m "Nỏ bắn bóng"
git branch -M main
git remote add origin https://github.com/<tên-bạn>/no-ban-bong.git
git push -u origin main
```

## Chạy trên Render (gói Free)

1. Vào render.com, đăng nhập bằng GitHub.
2. **New → Web Service**, chọn repo `no-ban-bong`.
3. Render đọc `render.yaml` (Node, Free, `npm install`, `npm start`). Bấm **Deploy**.
4. Có địa chỉ dạng `https://no-ban-bong.onrender.com`.

Lưu ý gói Free:
- Sau 15 phút không có truy cập, dịch vụ tự ngủ. Lần mở kế tiếp mất khoảng 1 phút. **Mở trang trên tivi trước khi cho bé chơi** để dịch vụ thức dậy.
- Có 750 giờ chạy miễn phí mỗi tháng cho cả tài khoản. Chơi vài lần mỗi tuần là dư.
- Gói Free dành cho thử nghiệm, nên Render có thể khởi động lại dịch vụ bất kỳ lúc nào.

## Cách chơi

1. Tivi: mở địa chỉ, bấm **Mở trên TIVI**, ghi nhớ mã 4 số.
2. Điện thoại: mở cùng địa chỉ, bấm **Điện thoại làm CÂY NỎ**, nhập mã.
3. Chĩa điện thoại vào giữa tivi, bấm **Sẵn sàng**. iPhone sẽ hỏi quyền cảm biến, bấm Cho phép.
4. Giữ ngón tay trên cây nỏ để kéo dây (khoảng 1 giây là đầy lực), nhả tay để bắn.

Nút trên điện thoại có 3 mức: dành cho bé (có tâm, tự hút vào bóng), ẩn tâm (điện thoại rung khi ngắm trúng bóng), và khó (ẩn hết).

## Cấu trúc

- `server.js`: máy chủ Express + Socket.IO, chỉ chuyển tin giữa điện thoại và tivi trong cùng phòng 4 số.
- `public/index.html`: toàn bộ game (tivi và điện thoại dùng chung một trang).
