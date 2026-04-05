# Tasks: Các bước vòng phát triển (Development Cycle)

Theo quy định `config (2).yaml`, code triển khai phải tuân thủ Testing BDD trước, do vậy các task sẽ được phân rã như sau:

## 1. Viết code Acceptance Test (BDD Cucumber)
- Viết file `account_management.feature` trong thư mục `src/test/resources/features`.
- Implement các steps `Given/When/Then` cho kịch bản xem thông tin tài khoản vào file `AccountManagementSteps.java`.
- Implement các steps `Given/When/Then` cho kịch bản xóa tài khoản (thành công + thất bại).

## 2. Phát triển Control và Entity (Business Logic)
- Khởi tạo `Account` Entity class: Chứa enum `AccountStatus` và các fields cơ bản.
- Viết method xác định logic đóng tài khoản `canBeDeleted()`.
- Tạo `AccountManagementControl` (Class trung gian Control) để điều phối tác vụ.
- Viết JUnit Unit Test cho các method nghiệp vụ (`canBeDeleted`, `validateDeletion`).

## 3. Storage / State Management
- Xây dựng In-memory API mock lưu dữ liệu Account kết nối với Core System.

## 4. Tích hợp Boundary (Java Swing GUI)
- Code View `AccountListScreen` (Java Swing) để render danh sách accounts.
- Code View `AccountActionScreen` để hiện nút "Xóa tài khoản" khi đang xem chi tiết một Account.
- Thực hiện Binding Action Listeners vào event Handler của UI.
