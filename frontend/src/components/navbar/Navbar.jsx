// src/components/Navbar.jsx

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logos/logo.png';
import CompanyDropdownContent from '../../components/navbar/CompanyDropdownContent';
import ProductsDropdownContent from '../../components/navbar/ProductsDropdownContent';
import MediaDropdownContent from '../../components/navbar/MediaDropdownContent';
import '../../components/navbar/Navbar.css';

const Navbar = () => {
  // ✅ ACTIVE MENU STATE
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ✅ REF FOR CLICK OUTSIDE
  const navRef = useRef(null);

  const hoverTimeoutRef = useRef(null);

  const handleMouseEnter = (menuType) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveMenu(menuType);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 100);
  };

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isMobileMenuOpen]);

  // ✅ CLOSE ALL MENUS
  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
  };

  const handleDropdownLinkClick = () => {
    closeAllMenus();
  };

  // 🆕 CLICK OUTSIDE TO CLOSE (MOBILE)
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setActiveMenu(null);
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const desktopNavItems = [
    { label: 'Home', to: '/', isDropdown: false },
    { label: 'Company', isDropdown: true, type: 'company' },
    { label: 'Products', isDropdown: true, type: 'products' },
    { label: 'Media', isDropdown: true, type: 'media' },
    { label: 'Contact Us', isDropdown: false, type: 'contact', to: '/contact' },
  ];

  const productLinks = [
    { to: '/products/motor-insurance', label: 'Motor Insurance' },
    { to: '/products/property-insurance', label: 'Property Micro Insurance' },
    { to: '/products/burglary-insurance', label: 'Burglary Insurance' },
    { to: '/products/accident-insurance', label: 'Accident Insurance' },
  ];

  const medialinks = [
    { label: 'Blogs', to: '/blog' },
    { to: '/downloads', label: 'Downloads' },
    { to: '/faq', label: 'FAQ' },
  ];

  return (
    <header className="navbar-header" ref={navRef}>
      {/* Top Bar */}
      <div className="navbar-top-bar bg-dark text-white position-relative top-0 start-0 end-0 z-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-4">
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-phone me-2"></i> 041-591453
            </span>
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-clock me-2"></i> 9:30-5:30pm (Sun-Thu) | 9:30-2:00pm (Fri)
            </span>
          </div>
          <div className="d-flex align-items-center gap-4">
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-envelope me-2"></i> info@starmicroinsure.com
            </span>
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-map-marker-alt me-2"></i> Bhanuchowk, Dhanusha, Janakpur
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className="navbar navbar-main navbar-expand-lg navbar-light bg-white border-bottom w-100 position-fixed start-0 end-0 z-2"
        style={{ top: '0px' }}
      >
        <div className="container-fluid px-0">
          <Link
            className="navbar-brand ms-3 px-2 d-flex align-items-center"
            to="/"
            onClick={closeAllMenus}
          >
            <div className="logo-container d-flex align-items-center justify-content-center">
              <img src={logo} alt="Star Micro Insurance" className="navbar-logo" />
            </div>
          </Link>

          <button
            className="navbar-toggler d-lg-none"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="navbar-collapse d-none d-lg-block">
            <ul className="navbar-nav ms-auto me-3 align-items-lg-center gap-3">
              {desktopNavItems.map((item) => {
                if (item.isDropdown) {
                  return (
                    <li className="nav-item" key={item.label}>
                      <span
                        className="nav-link text-nowrap"
                        onMouseEnter={() => handleMouseEnter(item.type)}
                        onMouseLeave={handleMouseLeave}
                        style={{ cursor: 'pointer' }}
                      >
                        {item.label}
                      </span>

                      {activeMenu === item.type && (
                        <div
                          className="navbar-dropdown position-absolute start-50 translate-middle-x mt-2 w-100 max-w-[1200px]"
                          onMouseEnter={() => handleMouseEnter(item.type)}
                          onMouseLeave={handleMouseLeave}
                        >
                          {item.type === 'company' && (
                            <CompanyDropdownContent onLinkClick={handleDropdownLinkClick} />
                          )}
                          {item.type === 'products' && (
                            <ProductsDropdownContent onLinkClick={handleDropdownLinkClick} />
                          )}
                          {item.type === 'media' && (
                            <MediaDropdownContent onLinkClick={handleDropdownLinkClick} />
                          )}
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li className="nav-item" key={item.to}>
                    {item.type === 'contact' ? (
                      <Link
                        to={item.to}
                        className="nav-link btn btn-black text-white rounded-pill px-4 py-2"
                        onClick={closeAllMenus}
                        style={{
                          backgroundColor: '#000',
                          fontWeight: '700',
                          fontSize: '0.9rem',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#333')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#000')}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <Link className="nav-link" to={item.to} onClick={closeAllMenus}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="navbar-mobile-menu d-lg-none border-top position-fixed start-0 end-0 z-1 bg-white"
          style={{
            top: '60px',
            maxHeight: 'calc(100vh - 60px)',
            overflowY: 'auto',
            paddingBottom: '20px',
          }}
        >
          <div className="vstack gap-3 px-3 pt-3 m-2">
            <Link to="/" className="navbar-mobile-link" onClick={closeAllMenus}>
              Home
            </Link>

            {/* Company Section */}
            <div>
              <button
                className="btn text-start p-0 w-100 d-flex justify-content-between align-items-center navbar-mobile-link"
                onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
              >
                Company
                <i className={`fa ${activeMenu === 'company' ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
              {activeMenu === 'company' && (
                <ul className="mt-2 ms-3 vstack gap-2 list-unstyled">
                  {[
                    { to: '/about', label: 'About Us' },
                    { to: '/pagedetail/board-of-directors', label: 'Board of Directors' },
                    { to: '/pagedetail/management-team', label: 'Management Team' },
                    { to: '/pagedetail/department-head', label: 'Department Head' },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="navbar-mobile-sublink d-block py-1"
                        onClick={closeAllMenus}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Products Section */}
            <div>
              <button
                className="btn text-start p-0 w-100 d-flex justify-content-between align-items-center navbar-mobile-link"
                onClick={() => setActiveMenu(activeMenu === 'products' ? null : 'products')}
              >
                Products
                <i className={`fa ${activeMenu === 'products' ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
              {activeMenu === 'products' && (
                <ul className="mt-4 ms-3 vstack gap-2 list-unstyled">
                  {productLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="navbar-mobile-sublink d-block py-1"
                        onClick={closeAllMenus}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Media Section */}
            <div>
              <button
                className="btn text-start p-0 w-100 d-flex justify-content-between align-items-center navbar-mobile-link"
                onClick={() => setActiveMenu(activeMenu === 'media' ? null : 'media')}
              >
                Media
                <i className={`fa ${activeMenu === 'media' ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
              {activeMenu === 'media' && (
                <ul className="mt-2 ms-3 vstack gap-2 list-unstyled">
                  {medialinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="navbar-mobile-sublink d-block py-1"
                        onClick={closeAllMenus}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Contact Us Button */}
            <Link
              to="/contact"
              className="nav-link btn btn-black w-100 d-flex justify-content-center align-items-center text-white rounded-pill px-4 py-2"
              onClick={closeAllMenus}
              style={{
                backgroundColor: '#000',
                fontWeight: '700',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#333')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#000')}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
