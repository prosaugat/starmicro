// src/components/admin/AdminLayout.jsx
import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './sidebar/Sidebar';
import Header from './header/Header';

// Optional: import Footer if needed

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    // Clear auth token if used
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} onLogout={handleLogout} />
      <div
        className="flex-grow-1 d-flex flex-column"
        style={{ marginLeft: window.innerWidth >= 992 ? '250px' : '0' }}
      >
        <Header userName="Super Admin" onMenuToggle={toggleSidebar} />
        <main className="flex-grow-1">
          <Outlet />
        </main>
        {/* Optional: <Footer /> */}
      </div>
    </div>
  );
};

export default AdminLayout;