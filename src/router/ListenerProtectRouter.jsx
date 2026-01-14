import React from "react";
import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";

export default function ListenerProtectRouter({ children }) {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    return <Navigate to={"/login"} replace />;
  }

  const decodedToken = jwtDecode(token);
  const role =
    decodedToken[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];

  if (role === "Admin") {
    return children;
  }

  return <Navigate to={"/fail403"} replace />;
}

