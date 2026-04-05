# Specification: Quản lý Tài khoản (Dành cho Admin)

## User Story 1: Admin quản lý tài khoản người dùng
**As an** Admin,  
**I want** xem danh sách người dùng và chi tiết tài khoản của họ,  
**So that** tôi có thể cập nhật thông tin khách hàng khi họ nhờ hỗ trợ.

### Scenarios (BDD)
**Scenario 1: Xem chi tiết tài khoản nhưng bị ẩn mật khẩu**
- **GIVEN** tôi đăng nhập với tư cách Admin
- **WHEN** tôi click vào "Xem chi tiết" của người dùng "Nguyen Van A"
- **THEN** hệ thống Control hiển thị Data gồm: Tên, Email, Số điện thoại
- **AND** phần thông tin mật khẩu hoàn toàn bị ẩn (chỉ trả null hoặc masked password) về cho Front-End.

## User Story 2: Xóa tài khoản của người mua
**As an** Admin,  
**I want** có thể loại bỏ dữ liệu của một người dùng ra khỏi hệ thống,  
**So that** hệ thống quản lý loại bỏ được danh sách rác ảo.

### Scenarios (BDD)
**Scenario 2: Xóa tài khoản với User chưa từng đặt hàng (Happy Path)**
- **GIVEN** tôi đang mở thông tin tài khoản "User_New"
- **AND** người dùng này chưa từng tạo bất kỳ đơn hàng văn phòng phẩm nào (0 đơn)
- **WHEN** tôi click nút "Xóa"
- **THEN** thông tin tài khoản sẽ bị xóa khỏi cơ sở dữ liệu Boundary
- **AND** hệ thống báo "Xóa tài khoản thành công".

**Scenario 3: Xóa tài khoản thất bại do có lịch sử đơn hàng**
- **GIVEN** tôi đang mở tài khoản "User_Old"
- **AND** người dùng này đã từng đặt 1 đơn hàng (order) trong quá khứ
- **WHEN** tôi click nút "Xóa"
- **THEN** Cấu trúc Control sẽ văng Exception chặn lệnh
- **AND** hệ thống UI báo "Không thể xóa: người dùng hệ thống đã có đơn đặt hàng".
