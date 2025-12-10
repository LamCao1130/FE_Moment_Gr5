import { useNavigate } from "react-router-dom";

export default function Header() {
  let navigate = useNavigate();
  return (
    <header className="header">
      <div className="logo">
        <img
          src={"../src/img/logoMoment1.png"}
          alt="TheMoment Logo"
          style={{ width: "100px" }}
        />
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <a href="/" className="active">
              Trang chủ
            </a>
          </li>
          <li>
            <a href="/about">Về chúng tôi</a>
          </li>
          <li>
            <a href="#">Blog cảm xúc</a>
          </li>
          <li>
            <a href="#">FAQ</a>
          </li>
        </ul>
      </nav>
      <div className="auth-buttons">
        <a
          onClick={() => {
            navigate("/login");
          }}
          className="btn-login"
        >
          Đăng nhập
        </a>
        <a
          onClick={() => {
            navigate("/login");
          }}
          className="btn-cta"
        >
          Trải nghiệm ngay
        </a>
      </div>
    </header>
  );
}
