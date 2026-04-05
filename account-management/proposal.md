# Proposal: Quản lý và Xóa tài khoản (Account Management)

## Tóm tắt (Summary)
Tính năng này nằm trong phạm vi của [ATM Business], cho phép người dùng tại máy ATM có thể thực hiện kiểm tra thông tin tài khoản và yêu cầu xóa tài khoản một cách bảo mật sau khi xác thực hợp lệ bằng cơ chế mã PIN.

## Mục tiêu (Goals)
- Cho phép khách hàng xem danh sách tài khoản liên kết với thẻ đang được sử dụng.
- Cho phép khách hàng xem chi tiết thông tin phụ của tài khoản (Số dư, trạng thái tài khoản).
- Cho phép khách hàng đóng (xóa) hoàn toàn tài khoản trực tiếp tại ATM.
- Đảm bảo tính nhất quán dữ liệu của hệ thống, từ chối xóa tài khoản nếu vi phạm các điều kiện (còn số dư hoặc khoản gốc nợ chưa thanh toán).
- Cung cấp giao diện trực quan và có phản hồi tức thì cho người dùng.

## Non-Goals (Ngoài phạm vi)
- Không cung cấp dịch vụ cập nhật thông tin nhận diện khách hàng (CMS / CRM Core Bank như sửa tên, sinh trắc học, nơi cấp ID, ...).
- Không cung cấp tính năng "Khóa tài khoản khẩn cấp bằng điện thoại" (do đây là giới hạn của ATM, không phải hệ thống e-banking).
- Mô phỏng Core bank system không được lưu trữ dữ liệu tập trung ngoài giao tiếp qua API hoặc In-Memory DB giả định của máy.
