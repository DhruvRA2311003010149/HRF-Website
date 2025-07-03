import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/Authcontext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Redirect to login, save the location user was trying to visit
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}

export default ProtectedRoute;
