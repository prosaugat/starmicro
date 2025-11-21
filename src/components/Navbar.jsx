// src/components/Navbar.jsx

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import CompanyDropdownContent from './CompanyDropdownContent';
import ProductsDropdownContent from './ProductsDropdownContent';
import './css/Navbar.css';

const Navbar = () => {
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Track if any dropdown is open
  const companyTimeoutRef = useRef(null);
  const productsTimeoutRef = useRef(null);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Add overflow hidden to body
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      // Restore normal scrolling
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    return () => {
      // Clean up when component unmounts
      if (isMobileMenuOpen) {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
      }
    };
  }, [isMobileMenuOpen]);

  // Update body class when dropdown state changes
  useEffect(() => {
    if (isDropdownOpen) {
      document.body.classList.add('dropdown-open');
    } else {
      document.body.classList.remove('dropdown-open');
    }
  }, [isDropdownOpen]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (companyTimeoutRef.current) clearTimeout(companyTimeoutRef.current);
      if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    };
  }, []);

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsCompanyOpen(false);
    setIsProductsOpen(false);
    setIsDropdownOpen(false); // Also close dropdown state
  };

  const handleDropdownLinkClick = () => {
    setIsCompanyOpen(false);
    setIsProductsOpen(false);
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false); // Also close dropdown state
  };

  const handleCompanyMouseEnter = () => {
    if (companyTimeoutRef.current) clearTimeout(companyTimeoutRef.current);
    setIsCompanyOpen(true);
    setIsDropdownOpen(true); // Set dropdown open state
  };

  const handleCompanyMouseLeave = () => {
    companyTimeoutRef.current = setTimeout(() => {
      setIsCompanyOpen(false);
      setIsDropdownOpen(false); // Clear dropdown open state
    }, 300);
  };

  const handleProductsMouseEnter = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setIsProductsOpen(true);
    setIsDropdownOpen(true); // Set dropdown open state
  };

  const handleProductsMouseLeave = () => {
    productsTimeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
      setIsDropdownOpen(false); // Clear dropdown open state
    }, 300);
  };

  // Desktop nav items (shared structure)
  const desktopNavItems = [
    { label: 'Home', to: '/', isDropdown: false },
    { label: 'Company', isDropdown: true, type: 'company' },
    { label: 'Products', isDropdown: true, type: 'products' },
    { label: 'Blogs', to: '/blog', isDropdown: false },
    { label: 'Downloads', to: '/downloads', isDropdown: false },
    { label: 'FAQ', to: '/faq', isDropdown: false },
    { label: 'Contact', to: '/contact', isDropdown: false },
  ];

  const productLinks = [
    { to: '/products/motor-insurance', label: 'Motor Insurance' },
    { to: '/products/property-micro-insurance', label: 'Property Micro Insurance' },
    { to: '/products/burglary-insurance', label: 'Burglary Insurance' },
    { to: '/products/accident-insurance', label: 'Accident Insurance' },
    { to: '/products/marine-cargo-insurance', label: 'Marine Cargo Insurance' },
  ];

  return (
    <header className="navbar-header">
      {/* Top Bar - Fixed */}
      <div className="navbar-top-bar d-none d-md-block bg-dark text-white position-fixed top-0 start-0 end-0 z-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-4">
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-phone me-2"></i> 041-591453
            </span>
            <span className="navbar-contact-item d-flex align-items-center">
              <i className="fa fa-clock me-2"></i> 9:30–5:30pm (Sun–Thu) | 9:30–2:00pm (Fri)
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

      {/* Main Navigation - Fixed */}
      <nav className="navbar navbar-main navbar-expand-lg navbar-light bg-white border-bottom w-100 position-fixed top-[40px] start-0 end-0 z-2">
        <div className="container-fluid px-0">
          {/* Logo on the left - with responsive sizing */}
          <Link className="navbar-brand ms-3 px-2 d-flex align-items-center" to="/" onClick={closeAllMenus}>
            <div className="logo-container d-flex align-items-center justify-content-center">
              <img
                src={logo}
                alt="Star Micro Insurance"
                className="navbar-logo"
              />
            </div>
          </Link>

          {/* Hamburger button for mobile */}
          <button
            className="navbar-toggler d-lg-none"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation Links on the right */}
          <div className="navbar-collapse d-none d-lg-block">
            <ul className="navbar-nav ms-auto me-3 align-items-lg-center gap-3">
              {desktopNavItems.map((item, index) => {
                if (item.isDropdown) {
                  return (
                    <li className="nav-item" key={item.label}>
                      <span
                        className="nav-link text-nowrap"
                        onMouseEnter={
                          item.type === 'company'
                            ? handleCompanyMouseEnter
                            : handleProductsMouseEnter
                        }
                        onMouseLeave={
                          item.type === 'company'
                            ? handleCompanyMouseLeave
                            : handleProductsMouseLeave
                        }
                        style={{ cursor: 'pointer' }}
                      >
                        {item.label}
                      </span>
                      {item.type === 'company' && isCompanyOpen && (
                        <div
                          className="navbar-dropdown position-absolute start-50 translate-middle-x mt-2 w-100 max-w-[1200px]"
                          onMouseEnter={handleCompanyMouseEnter}
                          onMouseLeave={handleCompanyMouseLeave}
                        >
                          <CompanyDropdownContent onLinkClick={handleDropdownLinkClick} />
                        </div>
                      )}
                      {item.type === 'products' && isProductsOpen && (
                        <div
                          className="navbar-dropdown position-absolute start-50 translate-middle-x mt-2 w-100 max-w-[1200px]"
                          onMouseEnter={handleProductsMouseEnter}
                          onMouseLeave={handleProductsMouseLeave}
                        >
                          <ProductsDropdownContent onLinkClick={handleDropdownLinkClick} />
                        </div>
                      )}
                    </li>
                  );
                }
                return (
                  <li className="nav-item" key={item.to}>
                    <Link className="nav-link" to={item.to} onClick={closeAllMenus}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div
          className="navbar-mobile-menu d-lg-none border-top position-fixed start-0 end-0 z-1 bg-white"
          style={{
            top: '65px', // matches new navbar position on small screens
            maxHeight: 'calc(100vh - 65px)',
            overflowY: 'auto',
            paddingBottom: '20px'
          }}
        >
          <div className="vstack gap-3 px-3 pt-3">
            <Link to="/" className="navbar-mobile-link" onClick={closeAllMenus}>
              Home
            </Link>

            {/* Company Section */}
            <div>
              <button
                className="btn text-start p-0 w-100 d-flex justify-content-between align-items-center navbar-mobile-link"
                onClick={() => setIsCompanyOpen(!isCompanyOpen)}
              >
                Company
                <i className={`fa ${isCompanyOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
              {isCompanyOpen && (
                <ul className="mt-2 ms-3 vstack gap-2 list-unstyled">
                  {[
                    { to: '/about', label: 'About Us' },
                    { to: '/pagedetail/mission-vision', label: 'Mission & Vision' },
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
                onClick={() => setIsProductsOpen(!isProductsOpen)}
              >
                Products
                <i className={`fa ${isProductsOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
              {isProductsOpen && (
                <ul className="mt-2 ms-3 vstack gap-2 list-unstyled">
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
                  <li>
                    <Link
                      to="/products"
                      className="navbar-mobile-sublink d-block py-1 text-muted small"
                      onClick={closeAllMenus}
                    >
                      View All Products
                    </Link>
                  </li>
                </ul>
              )}
            </div>

            <Link to="/blog" className="navbar-mobile-link" onClick={closeAllMenus}>
              Blogs
            </Link>
            <Link to="/downloads" className="navbar-mobile-link" onClick={closeAllMenus}>
              Downloads
            </Link>
            <Link to="/faq" className="navbar-mobile-link" onClick={closeAllMenus}>
              FAQ
            </Link>
            <Link to="/contact" className="navbar-mobile-link" onClick={closeAllMenus}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;