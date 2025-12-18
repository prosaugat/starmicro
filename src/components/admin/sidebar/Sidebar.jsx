// src/components/sidebar/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../../../services/api";
import logo from '../../../assets/images/logos/logo.png'
const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);
  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await getCurrentUser();
        setUserRole(user.role);
      } catch (err) {

      }
    };
    loadUser();
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "fa-home",
      to: "/admin/dashboard",
    },
    {
      id: "blogs",
      label: "Blog / News",
      icon: "fa-file-alt",
      to: "/admin/blogs",
    },
    {
      id: "downloads",
      label: "Downloads",
      icon: "fa-download",
      to: "/admin/downloads",
    },
    {
      id: "popups",
      label: "Popup",
      icon: "fa-bell",
      to: "/admin/popups",
    },
    ...(userRole == 'admin'
      ? [
        {
          id: "users",
          label: "Create Users",
          icon: "fa-users",
          to: "/admin/create-users",
        }] : []),
    {
      id: "password",
      label: "Update Password",
      icon: "fa-key",
      to: "/admin/update-credentials",
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && window.innerWidth < 992 && (
        <div
          className="offcanvas-backdrop show"
          style={{ zIndex: 1020 }}
          onClick={toggleSidebar}
        />
      )}


      {/* Sidebar */}
      <div
        className={`d-flex flex-column bg-white shadow position-fixed start-0 top-0 h-100 ${isOpen ? "d-block" : "d-none d-lg-block"
          }`}
        style={{ width: "250px", zIndex: 1030 }}
      >
        {/* Header */}
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
          <div className="logo-container d-flex align-items-center justify-content-center">
            <img src={logo} alt="Star Micro Insurance" className="navbar-logo" />
          </div>
          <button className="d-lg-none btn btn-sm" onClick={toggleSidebar}>
            <i className="fas fa-times" />
          </button>
        </div>

        {/* Menu */}
        <ul className="nav flex-column p-2">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className="nav-link d-flex align-items-center gap-2 btn btn-link text-start text-decoration-none"
                onClick={() => {
                  navigate(item.to);
                  if (isOpen) toggleSidebar();
                }}
              >
                <i className={`fas ${item.icon}`} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Logout */}
        <div className="mt-auto p-3 border-top">
          <button
            className="btn btn-outline-danger w-100 d-flex align-items-center gap-2"
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
