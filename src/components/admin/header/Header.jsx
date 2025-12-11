// src/components/Header.jsx
import React from 'react';

const Header = ({ userName = "Super Admin", toggleSidebar }) => {
  return (
    <nav className="navbar navbar-expand navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <button className="navbar-toggler d-lg-none me-3" type="button" onClick={toggleSidebar}>
          <i className="fas fa-bars"></i>
        </button>
        <span className="navbar-brand d-none d-lg-block">Star Micro Admin</span>
        <div className="d-flex align-items-center">
          <span className="d-none d-md-inline me-2 text-muted">{userName}</span>
          <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', fontSize: '0.875rem' }}>
            S
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;