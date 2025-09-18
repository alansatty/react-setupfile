import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Key, User, UserStar } from "lucide-react";

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const [activeItem, setActiveItem] = useState("");

  useEffect(() => {
    // 🔹 remove leading "/" and set active item
    const path = location.pathname.replace("/", "");
    setActiveItem(path || "customer-list");
    if (path.startsWith("admin")) {
      setActiveItem("admin-list");
    }
    if (path.startsWith("customer")) {
      setActiveItem("customer-list");
    }
    if (path.startsWith("license-key")) {
      setActiveItem("license-key");
    }
    
  }, [location.pathname]);

  const menuItems = [
    {
      id: "customer-list",
      label: "Customer List",

      icon: <User className="w-5 h-5" />,
    },
    {
      id: "license-key",
      label: "License Key",
      icon: <Key className="w-5 h-5" />, // ✅ Key icon
    },
    {
      id: "admin-list",
      label: "Admin List",
      icon: <UserStar className="w-5 h-5" />, // ✅ admin icon
    },
  ];



  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-sidebar border-r border-gray-300
        transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 md:z-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-full flex flex-col">
          <nav className="p-4 flex-1 overflow-y-auto">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/${item.id}`}
                    onClick={() => setActiveItem(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors
        ${
          activeItem === item.id
            ? "bg-primary text-white font-bold shadow-md"
            : "text-black font-medium hover:bg-gray-200 hover:text-black"
        }
      `}
                  >
                    {item.icon} {/* ✅ Directly render icon */}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
