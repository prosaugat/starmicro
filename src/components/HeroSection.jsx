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
  const segments = location.pathname.split("/").filter(Boolean); // clean segments

  return (
    <section
      className="blog-hero position-relative overflow-hidden text-white py-5"
      style={{
        minHeight: minHeight,
        background: backgroundColor,
        zIndex: 1,
      }}
    >
      <div
        className="container position-relative z-2"
        style={{ marginTop: "90px" }}
      >
        {/* ⭐ BREADCRUMB */}
        <nav
          style={{
            fontSize: "0.9rem",
            marginBottom: "20px",
            color: textBody,
            fontWeight: 500,
          }}
        >
          {/* Home always clickable */}
          <Link to="/" style={{ color: textDark, textDecoration: "none" }}>
            Home
          </Link>

          {/* Dynamic segments */}
          {segments.map((segment, index) => {
            const path = "/" + segments.slice(0, index + 1).join("/");

            // Format: "burglary-insurance" -> "Burglary Insurance"
            const label = segment
              .replace(/-/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());

            const isLast = index === segments.length - 1;

            return (
              <span key={path}>
                <span style={{ margin: "0 8px", color: textDark }}>&gt;</span>

                {isLast ? (
                  // ⭐ Current route (Active) — not clickable
                  <span style={{ color: "white" }}>{label}</span>
                ) : (
                  // ⭐ Previous segments → clickable
                  <Link
                    to={path}
                    style={{
                      color: "white",
                      textDecoration: "none",
                    }}
                  >
                    {label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        {/* TEXT */}
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-4 fw-bold mb-3">{title}</h1>
            <p className="lead opacity-90">{subtitle}</p>

            {children}
          </div>
        </div>
      </div>

      {/* SVG bottom wave */}
      <div
        className="position-absolute bottom-0 start-0 w-100 overflow-hidden z-1"
        style={{ height: "120px" }}
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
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
