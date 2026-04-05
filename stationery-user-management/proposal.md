# Proposal: Quản lý và Xóa tài khoản (Trang Admin Văn phòng phẩm)

## Tóm tắt (Summary)
Hệ thống cung cấp chức năng dành riêng cho Admin (Quản trị viên) để xem, quản lý chi tiết và kiểm soát danh sách người dùng văn phòng phẩm. Kèm theo đó là logic xử lý cứng ngắc quy định về bảo mật mật khẩu và điều kiện xóa tài khoản.

## Phạm vi (Goals)
- Admin có thể xem danh sách tất cả người dùng trong hệ thống.
- Admin có thể xem chi tiết thông tin và cập nhật thông tin tài khoản cho người dùng mà không bị rò rỉ mật khẩu từ Backend.
- Admin có khả năng bấm lệnh xóa thiết lập người dùng.

## Non-goals (Ngoài phạm vi)
- Admin sẽ gặp lỗi nếu cố gắng lấy plain-text password hoặc thay đổi password của họ một cách trực tiếp từ DB.
- Cấm xóa tài khoản cho Customer đã từng có lịch sử đặt hàng (Total orders > 0).
