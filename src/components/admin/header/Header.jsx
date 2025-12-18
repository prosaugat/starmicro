// src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import { getCurrentUser } from '../../../services/api';

const Header = ({ onMenuToggle }) => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await getCurrentUser();
        setUserName(user?.username || "");
      } catch (err) {
        console.error("Failed to load user", err);
      }
    };
    loadUser();
  }, []);

  return (
    <nav className="navbar navbar-expand navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <button
          className="navbar-toggler d-lg-none me-3"
          type="button"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
        >
          <i className="fas fa-bars"></i>
        </button>

        <span className="navbar-brand d-none d-lg-block"></span>

        <div className="d-flex align-items-center">
          <span className="d-none d-md-inline me-2 text-muted">
            Welcome{userName && `, ${userName}`}
          </span>

          <div
            className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '32px', height: '32px', fontSize: '0.875rem' }}
          >
            {userName ? userName.charAt(0).toUpperCase() : "?"}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
