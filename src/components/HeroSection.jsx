// src/components/HeroSection.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

const HeroSection = ({
  title = "Default Title",
  subtitle = "Default subtitle text...",
  minHeight = "300px",
  backgroundColor = "#e6a600",
  children,
}) => {
  const primaryGold = "#e6a600";
  const textDark = "#1f1f1f";
  const textBody = "#54595F";

  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  // Add responsive height for mobile
  const heroHeight = window.innerWidth < 768 ? "220px" : minHeight;

  return (
    <section
      className="position-relative overflow-hidden text-white py-4 py-md-5"
      style={{
        minHeight: heroHeight,
        background: backgroundColor,
        zIndex: 1,
      }}
    >
      <div className="container position-relative z-2">
        {/* BREADCRUMB - Responsive on mobile */}
        <nav
          className="d-none d-md-block" // Hide on mobile to save space
          style={{
            fontSize: "0.9rem",
            marginBottom: "15px",
            color: textBody,
            fontWeight: 500,
          }}
        >
          <Link to="/" style={{ color: textDark, textDecoration: "none" }}>
            Home
          </Link>

          {segments.map((segment, index) => {
            const path = "/" + segments.slice(0, index + 1).join("/");
            const label = segment
              .replace(/-/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());
            const isLast = index === segments.length - 1;

            return (
              <span key={path}>
                <span style={{ margin: "0 8px", color: textDark }}>&gt;</span>
                {isLast ? (
                  <span style={{ color: "white" }}>{label}</span>
                ) : (
                  <Link
                    to={path}
                    style={{ color: "white", textDecoration: "none" }}
                  >
                    {label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        {/* TEXT - Mobile optimized */}
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-5 display-md-4 fw-bold mb-2 mb-md-3" 
                style={{ fontSize: window.innerWidth < 576 ? '1.8rem' : 'inherit' }}>
              {title}
            </h1>
            <p className="lead opacity-90 mb-3 mb-md-4"
               style={{ fontSize: window.innerWidth < 576 ? '1rem' : 'inherit' }}>
              {subtitle}
            </p>

            {children}
          </div>
        </div>
      </div>

      {/* SVG bottom wave - Smaller on mobile */}
      <div
        className="position-absolute bottom-0 start-0 w-100 overflow-hidden z-1"
        style={{ height: window.innerWidth < 768 ? "80px" : "120px" }}
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120H1440V0C1260 60 1080 60 900 30C720 0 540 60 360 30C180 0 90 30 0 120Z"
            fill="white"
            fillOpacity="0.15"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;