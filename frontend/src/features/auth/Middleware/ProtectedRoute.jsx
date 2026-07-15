import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, isAdmin = false }) => {
  const { isAuthenticated, loading, user } = useSelector(
    (state) => state.auth
  );

  const location = useLocation();

  /* =====================================================
     🔥 1. SHOW NOTHING WHILE AUTH IS BEING CHECKED
  ===================================================== */
  if (loading) {
    return null; // or a spinner component
  }

  /* =====================================================
     🔥 2. NOT LOGGED IN → REDIRECT
  ===================================================== */
  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  /* =====================================================
     🔥 3. ADMIN PROTECTION
  ===================================================== */
  if (isAdmin && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  /* =====================================================
     ✅ ALLOW ACCESS
  ===================================================== */
  return children;
};

export default ProtectedRoute;
