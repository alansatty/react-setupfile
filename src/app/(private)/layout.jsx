import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../provider/Userloginprovider";

function PrivateLayout() {
  const location = useLocation();
  const { user } = useAuth();
  if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
  }
  // If user exists → render dashboard routes
  return <Outlet />;
}

export default PrivateLayout;
