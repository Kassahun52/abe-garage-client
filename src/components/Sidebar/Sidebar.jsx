import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { path: "/dashboard", label: "🏠 Dashboard" },
    { path: "/employees", label: "👨‍💼 Employees" },
    { path: "/customers", label: "👥 Customers" },
    { path: "/orders", label: "📋 Orders" },
    { path: "/services", label: "🔧 Services" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar__logo">
        <h2>🔧 Abe Garage</h2>
      </div>
      <nav className="sidebar__nav">
        {menuItems.map((item) => (
          <div
            key={item.path}
            className={`sidebar__item ${location.pathname === item.path ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </div>
        ))}
      </nav>
      <button className="sidebar__logout" onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
}

export default Sidebar;