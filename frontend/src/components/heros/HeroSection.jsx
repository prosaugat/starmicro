// src/components/HeroSection.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Breadcrumb from '../common/shared/Breadcrumb';

const HeroSection = ({
  title = "Default Title",
  subtitle = "Default subtitle text...",
  minHeight = "250px",
  backgroundColor = "#e6a600",
  children,
  showBreadcrumb = true,
  gradientOverlay = true
}) => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  
  // Navbar heights for different screen sizes
  const [navbarHeight, setNavbarHeight] = useState(70); // Default desktop height

  // Update navbar height based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setNavbarHeight(60); // Mobile navbar height
      } else if (window.innerWidth < 992) {
        setNavbarHeight(65); // Tablet navbar height
      } else {
        setNavbarHeight(70); // Desktop navbar height
      }
    };

    // Initial setup
    handleResize();
    
    // Listen for window resize
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Generate breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    ...segments.map((segment, index) => ({
      label: segment.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      path: '/' + segments.slice(0, index + 1).join('/'),
      active: index === segments.length - 1
    }))
  ];

  // Calculate padding based on navbar height
  const paddingTop = `${navbarHeight + 15}px`; // 15px extra space

  return (
  
      <section className="position-relative overflow-hidden text-white w-100" 

      style={{
        minHeight: minHeight,
        background: backgroundColor,
        paddingTop: paddingTop,
        paddingBottom: window.innerWidth < 768 ? '40px' : '60px',
        transition: 'padding-top 0.3s ease',
        zIndex:0
      }}
    >
      <div className="container position-relative z-2 h-100">
        <div className="row h-100 align-items-center">
          {/* Breadcrumb - Always visible but responsive */}
          {showBreadcrumb && (
            <div className="col-12 mb-3 mb-md-4">
              <Breadcrumb variant='hero' className='text-white'/>
            </div>
          )}

          {/* Content */}
          <div className="col-lg-7">
            <h1 
              className="fw-bold mb-3" 
              style={{ 
                fontSize: window.innerWidth < 576 
                  ? '1.8rem' 
                  : window.innerWidth < 768 
                    ? '2.2rem' 
                    : '2.8rem',
                lineHeight: 1.2
              }}
            >
              {title}
            </h1>
            <p 
              className="opacity-90 mb-4" 
              style={{ 
                fontSize: window.innerWidth < 576 
                  ? '0.95rem' 
                  : '1.1rem',
                maxWidth: '600px'
              }}
            >
              {subtitle}
            </p>

            {children && (
              <div className="mt-3 mt-md-4">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gradient overlay for better text visibility */}
      {gradientOverlay && (
        <div 
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ 
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 40%, transparent 100%)',
            zIndex: 1,
            pointerEvents: 'none'
          }}
        ></div>
      )}

      {/* SVG bottom wave - responsive height */}
      <div
        className="position-absolute bottom-0 start-0 w-100 overflow-hidden z-1"
        style={{ height: window.innerWidth < 768 ? '70px' : '100px' }}
      >
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100H1440V0C1200 40 960 40 720 30C480 20 240 40 0 100Z"
            fill="white"
            fillOpacity="0.2"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;