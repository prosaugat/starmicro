// src/components/sidebar/Sidebar.jsx
import React, { useEffect, useState } from 'react';
import logo from '../../../assets/images/logos/logo.png';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../services/api';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [userRole,setUserRole]=useState(null);

  useEffect(()=>{
    const loadUser=async()=>{
      // try{
      //   const user=await 
      // }
    }
  })

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-home', to: '/admin/dashboard' },
    { id: 'blogs', label: 'Blog/News', icon: 'fa-file-alt', to: '/admin/blogs' },
    { id: 'downloads', label: 'Downloads', icon: 'fa-download', to: '/admin/downloads' },
    { id: 'popups', label: 'Popup', icon: 'fa-bell', to: '/admin/popups' }, 
    
    { id: 'Users', label: 'Create Users', icon: 'fa-users', to: '/admin/create-users' }, 
    { id: 'password', label: 'Password', icon: 'fa-key', to: '/admin/update-credentials' },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  const handleNav = (to) => {
    navigate(to);
    if (window.innerWidth < 992) {
      toggleSidebar(); // close on mobile after nav
    }
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && window.innerWidth < 992 && (
        <div
          className="offcanvas-backdrop show"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1040,
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`bg-white shadow position-fixed start-0 top-0 h-100 w-250px z-3
          ${window.innerWidth >= 992 ? 'd-block' : isOpen ? 'd-block' : 'd-none'}`}
        style={{ width: '250px', zIndex: 1050 }}
      >
        {/* Logo/Header */}
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
             <img src={logo} alt="Star Micro Insurance" className="navbar-logo" />
          </div>
          {window.innerWidth < 992 && (
            <button className="btn btn-sm" onClick={toggleSidebar}>
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>

        {/* Menu */}
        <ul className="nav flex-column p-2">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className="nav-link d-flex align-items-center gap-2 text-start btn btn-link text-decoration-none p-0 text-dark"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.to);
                }}
              >
                <i className={`fas ${item.icon}`}></i>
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
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;