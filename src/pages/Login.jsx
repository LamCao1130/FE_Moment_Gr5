import React, { useEffect } from "react";
import "../styles/LoginPage.css";
import { Button } from "antd";
import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function Login() {
  const handleGoogleSuccess = async (response) => {
    console.log("Google login success:", response);
    // gửi token lên backend để verify và đăng nhập
    try {
      const res = await axios.post(
        "https://localhost:7228/api/Auth/verify-google-id-token",
        {
          credential: response.credential,
        }
      );
      console.log("Response from backend:", res.data);
    } catch (err) {
      console.log("Error during Google login:", err);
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
