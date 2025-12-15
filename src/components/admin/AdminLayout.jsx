import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './sidebar/Sidebar';
import Header from './header/Header';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* FIXED PROP NAME: toggleSidebar instead of onToggle */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className="flex-grow-1 d-flex flex-column"
        style={{ marginLeft: window.innerWidth >= 992 ? '250px' : '0' }}
      >
        <Header 
          userName="Super Admin" 
          onMenuToggle={toggleSidebar} 
        />
        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;