import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../../../assets/images/logos/logo.png";
import { logout } from "../../../services/api";
import { getCurrentUser } from "../../../services/api";
import "./SideBar.css";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => path && location.pathname === path;

  // Check if any activity submenu item is active
  const isActivitySubmenuActive = () => {
    const activityPaths = ["/admin/blogs", "/admin/downloads", "/admin/popups"];
    return activityPaths.some(path => location.pathname === path);
  };

  // User state
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch current user on mount
  const fetchCurrentUser = async () => {
    try {
      const data = await getCurrentUser();
      setUser(data);
    } catch (err) {
      console.error("Failed to load user info", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  // Detect mobile screen
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [menuOpen, setMenuOpen] = useState(true);
  
  // Initialize openSubmenu with "activity" if any of its subpaths are active
  const [openSubmenu, setOpenSubmenu] = useState(() => {
    return isActivitySubmenuActive() ? "activity" : null;
  });

  const baseMenuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "fa-home",
      to: "/admin/dashboard",
    },
    {
      id: "activity",
      label: "Activity",
      icon: "fa-tasks",
      to: null,
      submenu: [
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
      ],
    },
    {
      id: "users",
      label: "Create Users",
      icon: "fa-users",
      to: "/admin/create-users",
    },
    {
      id: "password",
      label: "Password",
      icon: "fa-key",
      to: "/admin/update-credentials",
    },
  ];

  // Filter menu based on user role
  const menuItems =
    loading || !user
      ? baseMenuItems.filter((item) => item.id !== "users")
      : user.role === "admin"
      ? baseMenuItems
      : baseMenuItems.filter((item) => item.id !== "users");

  const handleNav = (to) => {
    if (to) {
      navigate(to);
      if (isMobile) toggleSidebar();
      // Don't close submenu when navigating to activity submenu items
      if (!to.includes('/admin/blogs') && 
          !to.includes('/admin/downloads') && 
          !to.includes('/admin/popups')) {
        setOpenSubmenu(null);
      }
    }
  };

  const toggleSubmenu = (id) => {
    setOpenSubmenu((prev) => (prev === id ? null : id));
  };

  // Effect to keep activity submenu open when its children are active
  useEffect(() => {
    if (isActivitySubmenuActive() && openSubmenu !== "activity") {
      setOpenSubmenu("activity");
    }
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  return (
    <>
      {isOpen && isMobile && (
        <div
          className="offcanvas-backdrop show"
          style={{ zIndex: 1040 }}
          onClick={toggleSidebar}
        />
      )}

      <div
        className={`sidebar bg-white shadow position-fixed top-0 start-0 h-100 ${
          isOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
          <img src={logo} alt="Star Micro Insurance" height={40} />
          {isMobile && (
            <button className="btn btn-sm" onClick={toggleSidebar}>
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>

        <button
          className="btn btn-light w-100 d-flex justify-content-between align-items-center px-3 py-2 border-bottom"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="sidebar-menu"
        >
          <span className="fw-semibold">Menu</span>
          <i className={`fas fa-chevron-${menuOpen ? "up" : "down"}`}></i>
        </button>

        <ul
          id="sidebar-menu"
          className={`nav flex-column p-2 sidebar-menu ${
            menuOpen ? "open" : ""
          }`}
        >
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item position-relative">
              <button
                className={`nav-link btn btn-link text-start d-flex align-items-center gap-2 w-100 p-2 ${
                  isActive(item.to) ? "active" : "text-dark"
                }`}
                onClick={() => {
                  if (item.submenu) {
                    toggleSubmenu(item.id);
                  } else {
                    handleNav(item.to);
                  }
                }}
                aria-haspopup={!!item.submenu}
                aria-expanded={openSubmenu === item.id}
              >
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
                {item.submenu && (
                  <i
                    className={`fas fa-chevron-${
                      openSubmenu === item.id ? "down" : "right"
                    } ms-auto`}
                  />
                )}
              </button>

              {item.submenu && openSubmenu === item.id && (
                <ul className="submenu list-unstyled bg-light shadow rounded p-2 ms-3">
                  {item.submenu.map((subItem) => (
                    <li key={subItem.id}>
                      <button
                        className={`btn btn-link text-start d-flex align-items-center gap-2 w-100 p-2 ${
                          isActive(subItem.to) ? "active" : "text-dark"
                        }`}
                        onClick={() => handleNav(subItem.to)}
                      >
                        <i className={`fas ${subItem.icon}`}></i>
                        <span>{subItem.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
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