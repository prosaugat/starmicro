// src/components/Sidebar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-home' },
    { id: 'blogs', label: 'Blog/News', icon: 'fa-file-alt' },
    { id: 'downloads', label: 'Downloads', icon: 'fa-download' },
    { id: 'calculator', label: 'Premium Calculator', icon: 'fa-cog' },
    { id: 'users', label: 'Admin Users', icon: 'fa-users' },
  ];

  const handleLogout = async () => {
    try {
      // Call backend logout to clear cookies
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include", // ⚠️ Required to send cookies with the request
      });

      // Clear frontend auth state
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminEmail");

      // Redirect to login
      navigate("/admin/login");
    } catch (err) {
      console.error("Logout error:", err);
      // Still redirect even if backend fails (best effort)
      localStorage.removeItem("adminToken");
      navigate("/admin/login");
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="offcanvas-backdrop show d-lg-none"
          style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1020 }}
          onClick={toggleSidebar}
        ></div>
      )}
      <div
        className={`d-flex flex-column bg-white shadow position-fixed start-0 top-0 h-100 w-lg-250px z-3 ${
          isOpen ? 'd-block' : 'd-none d-lg-block'
        }`}
        style={{ width: '250px', zIndex: 1030 }}
      >
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <div className="bg-warning text-white p-2 rounded me-2">
              <i className="fas fa-shield-alt"></i>
            </div>
            <span className="fw-bold">Star Micro Admin</span>
          </div>
          <button className="d-lg-none btn btn-sm" onClick={toggleSidebar}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <ul className="nav flex-column p-2">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <a
                href={`#${item.id}`}
                className="nav-link d-flex align-items-center gap-2"
                onClick={(e) => e.preventDefault()}
              >
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto p-3 border-top">
          <button
            className="btn btn-outline-danger w-100 d-flex align-items-center gap-2"
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;