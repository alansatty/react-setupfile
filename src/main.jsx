import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import { HeroUIProvider } from "@heroui/react";
import { ToastProvider } from '@heroui/toast';
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LoginPage from "./app/(public)/mainlayout/login/Page";
import PublicLayout from "./app/(public)/layout";
import PrivateLayout from "./app/(private)/layout";
import AdminLayout from "./app/(private)/admin/layout";
import DashBoard from "./app/(private)/admin/dashboard/Page";
import AuthProvider from "./provider/Userloginprovider";
import Mainlayout from "./app/(public)/mainlayout/layout";
import ForgetPassword from "./app/(public)/mainlayout/forgotpassword/Page";
import ResetPassword from "./app/(public)/mainlayout/ResetPassword/Page";
import Licensekey from "./app/(private)/admin/license/Page";
import AdminList from "./app/(private)/admin/adminlist/Page";
import AdminForm from "./app/(private)/admin/adminForm/page";
import CustomerDetails from "./app/(private)/admin/dashboard/CustomerDetails";
import LicenseDetails from "./app/(private)/admin/dashboard/LicenseDetails";
import LicenseInfo from "./app/(private)/admin/license/LicenseInfo";

const router = createBrowserRouter([
  {
    element: <PrivateLayout />,   // 🔒 Private routes
    children: [
      {
        path: "/",
        element: <AdminLayout />,
        children: [
          {
            path: "/customer-list",
            element: <DashBoard />,
          },
          {
            path: "/",
            element: <Navigate to="/customer-list" replace />, // redirect
          },
          {
            path: "/customer-list/key-list",
            element: <CustomerDetails />,
          },
          {
            path: "/license-key",
            element: <Licensekey />,
          },
          {
            path: "/license-key/details",
            element: <LicenseInfo />,
          },
          {
            path: "/customer-list/license-key/details",
            element: <LicenseDetails />,
          },
          {
            path: "/admin-list",
            element: <AdminList />,
          },
          {
            path: "/admin-list/create",
            element: <AdminForm mode="create" />,
          },
          // {
          //   path: "/admin/edit/:id",
          //   element: <AdminForm mode="edit" />,
          // },
        ],
      },
    ],
  },
  {
    element: <PublicLayout />,   // 🌐 Public routes
    children: [
      {
        element: <Mainlayout />,   // 🆕 Common layout for login/signup/forgot
        children: [
          {
            path: "/login",
            element: <LoginPage />,
          },
       
          {
            path: "/forgot-password",
            element: <ForgetPassword />,
          },
          {
            path: "/reset-password",
            element: <ResetPassword />,
          },
        ],
      },
    ],
  },
]);





const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeroUIProvider>
      <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ToastProvider position="top-center" reverseOrder={false} />
        </QueryClientProvider>
      </AuthProvider>
    </HeroUIProvider>
  </StrictMode>
);
