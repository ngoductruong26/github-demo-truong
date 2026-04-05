# Design: Cấu trúc tính năng Account Management

Dựa trên nguyên tắc cấu trúc **Boundary - Control - Entity (BCE)** của dự án.

## Component Hierarchy & Class Diagram

```mermaid
classDiagram
  class AccountScreenBoundary {
    <<Boundary>>
    +displayMessage(msg: String)
    +renderAccountList(accounts: List)
    +handleUserInput()
  }

  class AccountManagementControl {
    <<Control>>
    -accountDB: AccountDatabase
    +getAccountDetails(cardNumber: String)
    +validateDeletion(accountId: String)
    +deleteAccount(accountId: String): Boolean
  }

  class Account {
    <<Entity>>
    +accountId: String
    +balance: Double
    +status: AccountStatus
    +canBeDeleted(): Boolean
  }

  AccountScreenBoundary --> AccountManagementControl : Lệnh người dùng
  AccountManagementControl --> Account : Thay đổi trạng thái/Kiểm tra
```

## Sequence Diagram (Happy Path - Xóa tài khoản)

```mermaid
sequenceDiagram
    actor Customer as Khách hàng
    participant UI as AccountScreenBoundary
    participant Ctrl as AccountManagementControl
    participant DB as InMemoryDB

    Customer->>UI: Chọn "Quản lý tài khoản"
    UI->>Ctrl: getAccountDetails(cardNumber)
    Ctrl->>DB: queryAccounts(cardNumber)
    DB-->>Ctrl: return List~Account~
    Ctrl-->>UI: return viewModel
    UI-->>Customer: Hiển thị danh sách

    Customer->>UI: Chọn tài khoản A và Request "Xóa"
    UI->>Ctrl: validateDeletion(accountId)
    Ctrl->>DB: getAccount(accountId)
    DB-->>Ctrl: returned Account (Balance = 0)
    Ctrl-->>UI: validation Passed

    UI->>Customer: "Xác nhận xóa tài khoản?"
    Customer->>UI: "Đồng ý"
    UI->>Ctrl: deleteAccount(accountId)
    Ctrl->>DB: updateAccountStatus(Closed)
    DB-->>Ctrl: status OK
    Ctrl-->>UI: Success Message + In biên lai
    UI-->>Customer: Hiển thị màn hình thành công
```

## Data Model (In-Memory Database)
- **Card**: `{ cardNumber: "123456", pin: "1234", linkedUser: "USR001" }`
- **Customer**: `{ userId: "USR001", name: "Nguyen Van A" }`
- **Account**: `{ accountId: "ACC001", userId: "USR001", balance: 0.0, status: "ACTIVE" | "CLOSED" }`
