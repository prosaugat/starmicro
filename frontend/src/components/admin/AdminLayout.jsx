import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar/Sidebar";
import Header from "./header/Header";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 992;
      setIsDesktop(desktop);

      // Optional UX: open sidebar by default on desktop
      setSidebarOpen(desktop);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        isDesktop={isDesktop}
      />

      <div
        className="flex-grow-1 d-flex flex-column"
        style={{
          marginLeft: sidebarOpen && isDesktop ? "250px" : "0",
          transition: "margin-left 0.3s ease",
        }}
      >
        <Header userName="Super Admin" onMenuToggle={toggleSidebar} />

        <main className="flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
