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

export default function Login() {
  const usernameRef = useRef();
  const passwordRef = useRef();

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const username = usernameRef.current.value;
      const password = passwordRef.current.value;

      const res = await axiosApi.post("https://localhost:7228/api/Auth/login", {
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
      if (role === "customer") {
        navigate("/customer");
      } else if (role === "listener") {
        navigate("/listener/bookings");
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
        "https://localhost:7228/api/Auth/verify-google-id-token",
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
      if (role === "customer") {
        navigate("/customer");
      } else if (role === "listener") {
        navigate("/listener/bookings");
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
              <Button>
                <FaFacebook />
              </Button>
            </div>
          </div>
          <div className="login__side__right">
            <img
              src={"../src/img/logoMoment1.png"}
              alt="TheMoment Logo"
              style={{ width: "70%" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
