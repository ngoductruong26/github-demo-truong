// Mô phỏng Database In-Memory (giống như Entity/Control backend)
let usersDB = [
    { id: 'USR-001', name: 'Nguyễn Văn A', email: 'vana@gmail.com', phone: '0901234567', totalOrders: 0, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random' },
    { id: 'USR-002', name: 'Trần Thị B', email: 'thib@gmail.com', phone: '0919876543', totalOrders: 5, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=random' },
    { id: 'USR-003', name: 'Lê Hoàng C (Trường học)', email: 'truongc@edu.vn', phone: '0243111222', totalOrders: 120, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Le+Hoang+C&background=random' },
    { id: 'USR-004', name: 'Tài Khoản Mới', email: 'newbie@mail.com', phone: '088777666', totalOrders: 0, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Tai+Khoan+Moi&background=random' }
];

let currentUserSelected = null;

// DOM Elements
const tbody = document.getElementById('userTableBody');
const detailModal = document.getElementById('detailModal');
const closeBtn = document.getElementById('closeModalBtn');
const deleteBtn = document.getElementById('deleteBtn');
const searchInput = document.getElementById('searchInput');

function renderTable(data) {
    tbody.innerHTML = '';
    data.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="td-user">
                    <img src="${user.avatar}" alt="avatar">
                    <div>
                        <strong>${user.name}</strong>
                        <small>${user.email}</small>
                    </div>
                </div>
            </td>
            <td>${user.phone}</td>
            <td><span class="badge active">${user.status}</span></td>
            <td><strong>${user.totalOrders}</strong> đơn hàng</td>
            <td>
                <button class="btn-action" onclick="openDetail('${user.id}')">Chi tiết & Quản lý</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openDetail(userId) {
    currentUserSelected = usersDB.find(u => u.id === userId);
    if (!currentUserSelected) return;

    // Fill data to modal
    document.getElementById('detailAvatar').src = currentUserSelected.avatar;
    document.getElementById('detailName').innerText = currentUserSelected.name;
    document.getElementById('detailId').innerText = currentUserSelected.id;
    document.getElementById('detailPhone').value = currentUserSelected.phone;
    document.getElementById('detailOrders').value = currentUserSelected.totalOrders;
    document.getElementById('detailEmail').value = currentUserSelected.email;

    // Password field is hardcoded mask in HTML directly adhering to: "Tuyệt đối không rò rỉ"
    
    // Control logic constraints
    if(currentUserSelected.totalOrders > 0) {
        deleteBtn.innerHTML = '<ion-icon name="alert-circle-outline"></ion-icon> Không thể Xóa (Đã có đơn)';
        // Mặc dù ta không disable button để biểu diễn popup từ chối (shake), nhưng thay đổi UI để Admin biết
    } else {
        deleteBtn.innerHTML = '<ion-icon name="trash-outline"></ion-icon> Yêu cầu Xóa tài khoản';
    }

    detailModal.classList.add('open');
}

// Chức năng Xóa Tài Khoản (Enforcing rule: Orders > 0 = Deny)
deleteBtn.addEventListener('click', () => {
    if(!currentUserSelected) return;

    // RULE TỪ ẢNH MÔ TẢ: "Chỉ xóa được nếu người dùng đó chưa từng đặt đơn hàng nào"
    if (currentUserSelected.totalOrders > 0) {
        // Play shake animation
        deleteBtn.classList.remove('shake');
        void deleteBtn.offsetWidth; // trigger reflow
        deleteBtn.classList.add('shake');
        
        showToast("LỖI BẢO MẬT HIỆP VỤ: Không thể xóa! Tài khoản này đã tồn tại ít nhất 1 đơn hàng.", 'error');
        return;
    }

    // Nếu TotalOrders == 0 -> Cho phép xóa
    const isConfirmed = confirm(`BẠN CÓ CHẮC CHẮN MUỐN XÓA TÀI KHOẢN [${currentUserSelected.name}] RẪT KHỎI HỆ THỐNG? Hành động này không thể hoàn tác.`);
    if(isConfirmed) {
        // Xóa khỏi In-Memory DB
        usersDB = usersDB.filter(u => u.id !== currentUserSelected.id);
        
        detailModal.classList.remove('open');
        renderTable(usersDB);
        showToast(`Tài khoản ${currentUserSelected.name} đã bị xóa triệt để khỏi cơ sở dữ liệu.`, 'success');
    }
});

closeBtn.addEventListener('click', () => {
    detailModal.classList.remove('open');
});
detailModal.addEventListener('click', (e) => {
    if(e.target === detailModal) {
        detailModal.classList.remove('open');
    }
});

// Tìm kiếm người dùng
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = usersDB.filter(u => 
        u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
    );
    renderTable(filtered);
});

// Thông báo Toast Animation UI
function showToast(message, type) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toastMsg');
    const icon = document.getElementById('toastIcon');

    toast.className = 'toast show toast-' + type;
    msg.innerText = message;
    
    if(type === 'error') icon.setAttribute('name', 'warning-outline');
    else icon.setAttribute('name', 'checkmark-circle-outline');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Khởi tạo
renderTable(usersDB);
