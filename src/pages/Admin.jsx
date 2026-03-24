import React, {useEffect, useState} from 'react';
import '../styles/AdminStyle.css';
import apiAdmin from '../services/AdminServices';
import UserManagement from './UserManagement'; // IMPORT TỪ FILE NGOÀI VÀO
import apiUser from '../services/UserServices.js'; // Sửa lại đường dẫn cho đúng với project của bạn

// ==========================================
// 1. COMPONENT SIDEBAR
// ==========================================
const Sidebar = ({activeTab, setActiveTab}) => {
    const handleLogout = async (e) => {
        e.preventDefault();

        if (window.confirm("Bạn có chắc chắn muốn đăng xuất khỏi trang Quản trị?")) {
            try {
                const refreshToken = localStorage.getItem("refreshToken");

                if (refreshToken) {
                    await apiUser.logOut(refreshToken);
                }
            } catch (error) {
                console.error("Lỗi khi gọi API đăng xuất:", error);
            } finally {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                localStorage.removeItem("userRole");

                window.location.href = "/login";
            }
        }
    };

    return (<aside className="sidebar admin-sidebar">
            <div className="logo-area">
                <img src="/logoMoment1.png" alt="TheMoment Logo" className="admin-logo-img"/>
                <span className="admin-badge">ADMIN</span>
            </div>
            <nav className="sidebar-menu">
                <a href="#" className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('overview');
                }}>
                    <i className="ri-dashboard-line"></i><span>Tổng quan</span>
                </a>
                <a href="#" className={`menu-item ${activeTab === 'users' ? 'active' : ''}`} onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('users');
                }}>
                    <i className="ri-user-smile-line"></i><span>Người dùng</span>
                </a>
                {/*<a href="#" className="menu-item"><i className="ri-disc-line"></i><span>Khóa học & Nhạc</span></a>*/}
                {/*<a href="#" className="menu-item"><i className="ri-bar-chart-box-line"></i><span>Thống kê Cảm xúc</span></a>*/}
            </nav>
            <div className="sidebar-footer">
                {/* NÚT ĐĂNG XUẤT */}
                <a href="#" className="menu-item logout-btn" onClick={handleLogout} style={{ color: '#d32f2f' }}>
                    <i className="ri-logout-box-r-line"></i><span>Đăng xuất</span>
                </a>
            </div>
        </aside>
    );
};

// ==========================================
// 2. COMPONENT TOPBAR
// ==========================================
const TopBar = () => (
    <header className="top-bar" style={{ justifyContent: 'flex-end' }}>

        <div className="user-profile">
            <div className="notification-bell"><i className="ri-notification-3-line"></i><span className="dot"></span></div>
            <div className="avatar-small">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&q=80" alt="Admin Avatar"/>
            </div>
        </div>
    </header>
);

// ==========================================
// 3. COMPONENT THẺ THỐNG KÊ
// ==========================================
const StatCard = ({label, value, trendText, trendClass, trendIcon, iconClass, iconBg, iconColor}) => (
    <div className="stat-card">
        <div className="stat-info">
            <p className="stat-label">{label}</p>
            <h3 className="stat-value">{value}</h3>
            <p className={`stat-trend ${trendClass}`}>
                {trendIcon && <i className={trendIcon}></i>} {trendText}
            </p>
        </div>
        <div className="stat-icon" style={{background: iconBg, color: iconColor}}>
            <i className={iconClass}></i>
        </div>
    </div>
);

// ==========================================
// 4. COMPONENT CHÍNH: ADMIN DASHBOARD
// ==========================================
const AdminDashboard = () => {
    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        const role = localStorage.getItem("userRole");

        // Nếu không có Token, hoặc có Token mà Role KHÔNG PHẢI là Admin
        if (!token || (role !== "Admin" && role !== "admin")) {
            alert("Bạn không có quyền truy cập trang Quản trị!");
            window.location.href = "/login";
        }
    }, []);
    const [activeTab, setActiveTab] = useState('overview');

    const [stats, setStats] = useState({
        totalUsers: 0,
        todayMood: "Đang tải...",
        dass21Tests: 0,
        userGrowth: "0%",
        dassGrowth: "0%"
    });
    const [loadingStats, setLoadingStats] = useState(true);

    useEffect(() => {
        if (activeTab === 'overview') {
            fetchStats();
        }
    }, [activeTab]);

    const fetchStats = async () => {
        try {
            setLoadingStats(true);
            const data = await apiAdmin.getDashboardStats();
            if (data) {
                setStats({
                    totalUsers: data.totalUsers || 0,
                    todayMood: data.todayMood || "Bình yên 🌿",
                    dass21Tests: data.dass21Tests || 0,
                    userGrowth: data.userGrowth || "0%",
                    dassGrowth: data.dassGrowth || "0%"
                });
            }
        } catch (error) {
            console.error("Không tải được thống kê dashboard:", error);
        } finally {
            setLoadingStats(false);
        }
    };

    return (
        <div className="dashboard-container admin-layout">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab}/>
            <main className="main-content">
                <TopBar/>

                {activeTab === 'overview' && (
                    <>
                        <div className="section-header">
                            <h3>Bảng điều khiển</h3>
                            {loadingStats && <span style={{marginLeft: 15, fontSize: '0.9rem', color: '#888'}}>Đang cập nhật...</span>}
                        </div>
                        <div className="admin-stats-grid">
                            <StatCard
                                label="Tổng người dùng"
                                value={stats.totalUsers.toLocaleString()}
                                trendText={`${stats.userGrowth} tháng này`}
                                trendClass="positive" trendIcon="ri-arrow-up-line" iconClass="ri-group-line"
                                iconBg="#E8F5E9" iconColor="#2E7D32"
                            />
                            <StatCard
                                label="Cảm xúc hôm nay"
                                value={stats.todayMood}
                                trendText="Dữ liệu tổng hợp hôm nay"
                                trendClass="" trendIcon="" iconClass="ri-heart-pulse-line" iconBg="#E3F2FD"
                                iconColor="#1565C0"
                            />
                        </div>
                    </>
                )}

                {/* GỌI ĐÚNG COMPONENT TỪ FILE BÊN NGOÀI */}
                {activeTab === 'users' && <UserManagement/>}
            </main>
        </div>
    );
};

export default AdminDashboard;