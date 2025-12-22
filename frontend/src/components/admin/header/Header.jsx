import React, { useState, useEffect } from "react";
import { getCurrentUser } from "../../../services/api";
import "../sidebar/SideBar.css";

const Header = ({ userName = "Guest User", onMenuToggle }) => {
  const [user, setUser] = useState(null);

  // Fetch current user on mount
  const fetchCurrentUser = async () => {
    try {
      const data = await getCurrentUser();
      setUser(data);
    } catch (err) {
      console.error("Failed to load user info", err);
      setUser(null);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <nav className="navbar navbar-expand navbar-light bg-white shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        {/* LEFT: Toggle Menu Button */}
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
        >
          <i className="fas fa-bars"></i>
        </button>

        {/* RIGHT: User Info */}
        <div className="d-flex align-items-center">
          <span className="d-md-inline me-2 text-muted">
            Wel~Come{" "}
            <span className="p-2 text-danger">
              <b>{user?.username || userName}</b>
            </span>
          </span>

          <div
            className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: "32px", height: "32px", fontSize: "0.875rem" }}
          >
            {(user?.username?.charAt(0).toUpperCase() ||
              userName.charAt(0).toUpperCase())}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
