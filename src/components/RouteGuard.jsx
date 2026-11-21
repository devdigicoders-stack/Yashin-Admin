import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// 1. Protected Route: Bina login ke dashboard ya internal pages open nahi honge
export function ProtectedRoute() {
  const token = localStorage.getItem("yashin_admin_token");
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

// 2. Public / Guest Route: Agar already logged in hai toh login page pe na ja sake (redirect to dashboard)
export function PublicRoute() {
  const token = localStorage.getItem("yashin_admin_token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
