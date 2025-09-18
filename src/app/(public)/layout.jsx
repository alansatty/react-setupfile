import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../provider/Userloginprovider";

function PublicLayout() {
  const location = useLocation();
  const { user } = useAuth();
  if (user) {
        return <Navigate to="/" state={{ from: location }} replace />;
  }
  return <Outlet />;
}

export default PublicLayout;
