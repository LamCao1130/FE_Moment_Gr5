import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { UserOutlined } from "@ant-design/icons";
import logoImg from '../img/logoMoment1.png';

export default function Header() {
  let [user, setUser] = useState(null);
  let token = localStorage.getItem("accessToken");
  let decodedToken = token ? jwtDecode(token) : null;
  useEffect(() => {
    if (decodedToken) {
      setUser(
        decodedToken[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"
        ]
      );
    }
  }, [decodedToken]);
  let navigate = useNavigate();
  return (
    <header className="header">
      <div className="logo">
        <img
          src={logoImg}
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
        {user ? (
          <span style={{ color: " var(--primary-dark)", fontWeight: "700" }}>
            <UserOutlined /> {user}
          </span>
        ) : (
          <a
            onClick={() => {
              navigate("/login");
            }}
            className="btn-login"
          >
            Đăng nhập
          </a>
        )}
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
