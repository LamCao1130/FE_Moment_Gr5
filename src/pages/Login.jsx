import React, { useEffect, useRef, useState } from "react";
import "../styles/LoginPage.css";
import { Button } from "antd";
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";
import { message } from "antd";
import axiosApi from "../config/AxiosApi";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import logoImg from '../img/logoMoment1.png';

export default function Login() {
  const usernameRef = useRef();
  const passwordRef = useRef();

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const username = usernameRef.current.value;
      const password = passwordRef.current.value;

      const res = await axiosApi.post("/api/Auth/login", {
        Email: username,
        Password: password,
      });
      console.log("Response from backend:", res.data);
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      const decodedToken = jwtDecode(res.data.accessToken);

      const role =
        decodedToken[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ];
      localStorage.setItem("userRole", role);
      if (role === "customer" || role === "Customer") {
        navigate("/customer");
      } else if (role === "admin" || role === "Admin") {
        navigate("/admin"); // ĐÁNH THẲNG VÀO ADMIN DASHBOARD
      } else {
        navigate("/"); // Mặc định nếu không rõ role
      }
    } catch (err) {
      console.error("Login failed:", err);
      message.error("Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
      return;
    }
  };

  const handleGoogleSuccess = async (response) => {
    try {
      const res = await axiosApi.post(
        "/api/Auth/verify-google-id-token",
        {
          credential: response.credential,
        }
      );
      console.log("Response from backend:", res.data);
      localStorage.setItem("accessToken", res.data.token.accessToken);
      localStorage.setItem("refreshToken", res.data.token.refreshToken);

      const decodedToken = jwtDecode(res.data.token.accessToken);

      const role =
        decodedToken[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ];
      localStorage.setItem("userRole", role);
      if (role === "customer" || role === "Customer") {
        navigate("/customer");
      } else if (role === "admin" || role === "Admin") {
        navigate("/admin"); // ĐÁNH THẲNG VÀO ADMIN DASHBOARD
      } else {
        navigate("/"); // Mặc định nếu không rõ role
      }
    } catch (err) {
      message.error("Đăng nhập thất bại");
    }
  };

  const handleGoogleFailure = () => {
    console.log("Google login failed");
  };
  return (
    <>
      <div className="login__page">
        <div className="login__side">
          <div className="login__side__left">
            <h1>Đăng nhập</h1>
            <input type="text" placeholder="Nhập email" ref={usernameRef} />
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              ref={passwordRef}
            />
            <Button type="primary" onClick={handleLogin}>
              Đăng nhập
            </Button>
            <div style={{ display: "flex", gap: "10px" }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleFailure}
                useOneTap
              />
            </div>
          </div>
          <div className="login__side__right">
            <img
              src={logoImg}
              alt="TheMoment Logo"
              style={{ width: "70%" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
