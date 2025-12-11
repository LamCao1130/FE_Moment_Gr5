import React from "react";
import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";

export default function PrivateRouter({ children }) {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    return children;
  } else {
    const decodedToken = jwtDecode(token);
    const role =
      decodedToken[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ];
    if (role === "customer") {
      return <Navigate to={"/customer"} replace />;
    }
  }
  return children;
}
