import React, { useEffect, useState } from 'react';
import apiAdmin from '../services/AdminServices';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    // STATE TÌM KIẾM ĐƯỢC CHUYỂN VỀ ĐÚNG NHÀ CỦA NÓ Ở ĐÂY
    const [searchTerm, setSearchTerm] = useState("");

    // Quay về trang 1 nếu người dùng gõ tìm kiếm mới
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    // Gọi API với tính năng Debounce chống lag (đợi 0.5s sau khi ngừng gõ)
    useEffect(() => {
        const delayCall = setTimeout(() => {
            fetchUsers(currentPage, searchTerm);
        }, 500);

        return () => clearTimeout(delayCall);
    }, [currentPage, searchTerm]);

    const fetchUsers = async (page, search) => {
        try {
            setLoading(true);
            const res = await apiAdmin.getAllUsers(page, limit, search);

            if (res && res.data && Array.isArray(res.data)) {
                setUsers(res.data);
                setTotalPages(res.totalPages || 1);
            } else if (Array.isArray(res)) {
                setUsers(res);
                setTotalPages(1);
            } else {
                setUsers([]);
            }
        } catch (error) {
            console.error("Lỗi tải danh sách user:", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleLockUser = async (userId, currentStatus) => {
        const isLocked = currentStatus === 'Bị khóa';
        const actionText = isLocked ? "mở khóa" : "khóa";

        if (window.confirm(`Bạn có chắc chắn muốn ${actionText} tài khoản này?`)) {
            try {
                await apiAdmin.lockUser(userId);
                fetchUsers(currentPage, searchTerm); // Tải lại trang với từ khóa hiện tại
            } catch (error) {
                alert(`Có lỗi xảy ra khi ${actionText} tài khoản.`);
            }
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const safeUsersArray = Array.isArray(users) ? users : [];

    return (
        <div className="admin-tables-area">
            <div className="table-card">

                {/* ĐÂY LÀ PHẦN CHỨA Ô TÌM KIẾM MỚI */}
                <div className="card-header" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4>Danh sách người dùng</h4>

                    <div className="header-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>

                        {/* KHUNG TÌM KIẾM NẰM NGAY ĐÂY */}
                        <div style={{ display: 'flex', alignItems: 'center', background: '#f4f7fe', padding: '8px 15px', borderRadius: '30px' }}>
                            <i className="ri-search-line" style={{ color: '#2b3674', marginRight: '8px' }}></i>
                            <input
                                type="text"
                                placeholder="Tìm email, tên, mã..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ border: 'none', background: 'transparent', outline: 'none', width: '220px', fontSize: '14px', color: '#2b3674' }}
                            />
                        </div>

                        <button className="btn-outline-sm"><i className="ri-filter-3-line"></i> Lọc</button>
                        <button className="btn-primary-sm"><i className="ri-user-add-line"></i> Thêm mới</button>
                    </div>
                </div>
                {/* KẾT THÚC PHẦN HEADER */}

                {/* BẢNG DỮ LIỆU */}
                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Người dùng</th>
                            <th>Email</th>
                            <th>Trạng thái</th>
                            <th>Ngày tạo</th>
                            <th style={{ textAlign: 'center' }}>Hành động</th>
                        </tr>
                        </thead>
                        <tbody>
                        {loading ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>Đang tải dữ liệu...</td></tr>
                        ) : safeUsersArray.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>Không tìm thấy người dùng nào.</td></tr>
                        ) : (
                            safeUsersArray.map((user) => (
                                <tr key={user.id || Math.random()}>
                                    <td>
                                        <div className="user-info-cell">
                                            <img src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60'} alt={user.fullName || user.name} className="user-cell-avatar" />
                                            <div>
                                                <p className="user-cell-name">{user.fullName || user.name}</p>
                                                <span className="user-cell-id">{user.userCode}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td><span className={`status-badge ${user.status === 'Bị khóa' ? 'danger' : 'success'}`}>{user.status}</span></td>
                                    <td className="created-date-cell"><i className="ri-calendar-line"></i> {user.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN') : 'N/A'}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <div className="action-buttons" style={{ justifyContent: 'center' }}>
                                            <button
                                                className={`action-btn ${user.status === 'Bị khóa' ? 'edit' : 'delete'}`}
                                                onClick={() => handleLockUser(user.id || user.userId, user.status)}
                                                title={user.status === 'Bị khóa' ? "Mở khóa tài khoản" : "Khóa tài khoản"}
                                            >
                                                <i className={user.status === 'Bị khóa' ? "ri-lock-unlock-line" : "ri-lock-line"}></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>

                {/* PHÂN TRANG */}
                {totalPages > 1 && (
                    <div className="pagination-area">
                        <button className="page-btn" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                            <i className="ri-arrow-left-s-line"></i> Trước
                        </button>
                        <span className="page-info">Trang {currentPage} / {totalPages}</span>
                        <button className="page-btn" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                            Sau <i className="ri-arrow-right-s-line"></i>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserManagement;