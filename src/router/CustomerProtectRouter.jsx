import React from "react";
import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";

export default function CustomerProtectRouter({ children }) {
  let token = localStorage.getItem("accessToken");
  if (!token) {
    return <Navigate to={"/login"} replace />;
  } else {
    const decodedToken = jwtDecode(token);
    if (
      decodedToken[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ] === "customer"
    ) {
      return children;
    } else {
      return <Navigate to={"/fail403"} />;
    }
  }
}
