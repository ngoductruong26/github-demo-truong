# Tasks: Lập trình chức năng Tài khoản (Góc nhìn Admin)

Quy định từ mục `rules` của config (2).yaml: Viết code Acceptance Test (BDD Cucumber) trước rồi mới code Java (Control, Entity) và giao tiếp Boundary.

## 1. Acceptance Test (BDD Cucumber)
- Viết file `admin_manage_users.feature` cho quản lý của Admin.
- TDD case: Password trả về String bị Null/Empty.
- TDD case: User chưa từng có đơn hàng -> Được xóa thành công.
- TDD case: User đã có ít nhất 1 dòng Order -> Từ chối báo Exception.

## 2. Phát triển Control & Entity
- Lập trình Java class Entity `User` với field `password` và `UserDTO`.
- Viết Class `AdminControl`.
  - Cài đặt `validateDelete(userId)` kiểm tra `UserOrderRepository.count > 0`
  - Cài đặt Mapper bảo mật password.
- Cài đặt Backend logic kho lưu trữ tại memory pool.
- `JUnit` test coverage cho các logic này.

## 3. Tích hợp Boundary (Giao diện Swing Admin)
- Code `AdminDashboardBoundary extends JFrame`.
- Sắp xếp Component bảng danh sách người dùng.
- Thêm Panel chi tiết không chứa field mật khẩu.
- Nút "Delete User" bắt sự kiện gửi Command xuống Control.
