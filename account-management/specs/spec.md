# Specification: Quản lý và Xóa tài khoản

## User Story 1: Xem chi tiết tài khoản
**As a** Khách hàng (Customer) đã đăng nhập ATM,  
**I want** xem được danh sách và thông tin chi tiết của tài khoản ngân hàng (số dư, trạng thái),  
**So that** tôi có thể biết tình hình tài chính hiện tại của mình.

### Scenarios (BDD)
**Scenario 1: Xem thông tin tài khoản thành công**
- **GIVEN** thẻ hợp lệ được đưa vào và khách hàng đã nhập mã PIN chính xác
- **AND** khách hàng có ít nhất một tài khoản hoạt động
- **WHEN** khách hàng chọn mục "Quản lý tài khoản"
- **THEN** máy ATM phải hiển thị danh sách tài khoản
- **AND** khi chọn 1 tài khoản, hiển thị Số tài khoản, Số dư và Trạng thái (Active/Locked).

**Scenario 2: Không có tài khoản liên kết (Unhappy Path)**
- **GIVEN** thẻ hợp lệ được đưa vào và PIN đúng
- **AND** hệ thống lõi không tìm thấy tài khoản nào được kết nối với thẻ này
- **WHEN** khách hàng chọn mục "Quản lý tài khoản"
- **THEN** máy ATM hiển thị thông báo lỗi "Không tìm thấy tài khoản hợp lệ" và yêu cầu thực hiện giao dịch khác.

## User Story 2: Xóa/Đóng tài khoản
**As a** Khách hàng (Customer) đã đăng nhập tại ATM,  
**I want** có thể đóng/xóa một tài khoản ngân hàng của mình,  
**So that** tôi không cần phải đi đến chi nhánh khi muốn ngừng sử dụng dịch vụ.

### Scenarios (BDD)
**Scenario 3: Xóa tài khoản hợp lệ thành công (Happy Path)**
- **GIVEN** thẻ hợp lệ được xác thực
- **AND** tài khoản mục tiêu có số dư bằng 0 đồng và không có khoản block nợ
- **WHEN** khách hàng chọn "Xóa tài khoản" và xác nhận thao tác
- **THEN** hệ thống trạng thái tài khoản chuyển thành "Đã đóng" (Closed)
- **AND** máy ATM thông báo "Tài khoản đã được xóa thành công" và in biên lai.

**Scenario 4: Xóa tài khoản khi vẫn còn số dư (Unhappy Path)**
- **GIVEN** thẻ hợp lệ được xác thực
- **AND** tài khoản mục tiêu có số dư > 0
- **WHEN** khách hàng chọn "Xóa tài khoản"
- **THEN** máy ATM từ chối xóa và hiển thị thông báo "Vui lòng rút toàn bộ số dư trước khi đóng tài khoản".
