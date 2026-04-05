# Design: Kiến trúc hệ thống Admin User Management (Stationery)

## Component Class Diagram

Theo mô hình Boundary - Control - Entity cài đặt bằng Java Swing:

```mermaid
classDiagram
  class AdminDashboardBoundary {
    <<Boundary>>
    +displayError(msg)
    +renderUserList(users)
    +renderUserDetailDialog(user)
  }

  class AdminControl {
    <<Control>>
    +getUserDetailSecured(userId: String): UserDTO
    +updateUser(userId, data)
    +validateDelete(userId: String): Boolean
    +deleteUser(userId: String)
  }

  class User {
    <<Entity>>
    -userId: String
    -email: String
    -passwordHash: String
    +hidePasswordForAdmin(): UserDTO
  }
  
  class UserOrderRepository {
     <<Entity-Service>>
     +countUserOrders(userId: String): int
  }

  AdminDashboardBoundary --> AdminControl : User actions
  AdminControl --> User : Mapper
  AdminControl --> UserOrderRepository : condition check (count = 0)
```

## Giải thích Ghi chú kỹ thuật Admin
- Tại quá trình ánh xạ dữ liệu User sang View (trước khi ra `AdminDashboardBoundary`), hệ thống gọi hàm DTO Transfer (Ex: `hidePasswordForAdmin()`) trong `Entity` để biến thuộc tính Password thành Null.
- Logic kiểm tra `countUserOrders() == 0` được đặt cứng tại Control trước khi gọi Database xóa. 

## Data Model (In-Memory Database)
- **User**: `{ userId: "U1", phone: "0901234", address: "123 P.xyz", passwordHash: "bcrypt...", status: "ACTIVE" }`
- **Order**: `{ orderId: "ORD-99", userId: "U3", items: ["Bút bi Thiên Long", "Giấy A4"], status: "COMPLETED" }`
