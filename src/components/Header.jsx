export default function Header() {
    return (
        <header className="header">
            <div className="logo">TheMoment.</div>
            <nav>
                <ul className="nav-links">
                    <li><a href="/" className="active">Trang chủ</a></li>
                    <li><a href="/about">Về chúng tôi</a></li>
                    <li><a href="#">Blog cảm xúc</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>
            </nav>
            <div className="auth-buttons">
                <a href="/login" className="btn-login">Đăng nhập</a>
                <a href="/register" className="btn-cta">Trải nghiệm ngay</a>
            </div>
        </header>
    );
}