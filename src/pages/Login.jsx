import React, { useEffect } from "react";
import "../styles/LoginPage.css";
import { Button } from "antd";
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";

export default function Login() {
  const handleGoogleSuccess = (response) => {
    console.log("Google login success:", response);
    // gửi token lên backend để verify và đăng nhập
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
            <input type="text" placeholder="Nhập email" />
            <input type="password" placeholder="Nhập mật khẩu" />
            <Button type="primary">Đăng nhập</Button>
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
          <div></div>
        </div>
      </div>
    </>
  );
}
