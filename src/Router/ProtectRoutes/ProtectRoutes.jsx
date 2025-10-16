import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectRoutes() {
  const user = localStorage.getItem("currentUser");

  return user ? <Outlet /> : <Navigate to="/register" />;
}

export default ProtectRoutes;
