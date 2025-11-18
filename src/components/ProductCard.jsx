// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ title, iconSvg, description, linkTo }) => {
  return (
    <div
      className="product-card p-4 rounded shadow-sm h-100 d-flex flex-column"
      style={{
        background: "#fff",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        border: "2px solid transparent",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(230, 166, 0, 0.15)";
        e.currentTarget.style.borderColor = "#e6a600";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
        e.currentTarget.style.borderColor = "transparent";
      }}
    >
      {/* Icon Wrapper */}
      <div
        className="icon-wrapper d-flex align-items-center justify-content-center mb-4"
        style={{
          width: "90px",
          height: "90px",
          background: "linear-gradient(135deg, #fff5d9 0%, #ffe9a8 100%)",
          borderRadius: "20px",
          transition: "all 0.4s ease",
        }}
      >
        {/* Render the SVG passed as a prop */}
        <div
          dangerouslySetInnerHTML={{ __html: iconSvg }}
          style={{
            width: "48px",
            height: "48px",
            stroke: "#e6a600", // Default stroke color
            transition: "stroke 0.4s ease",
          }}
        />
      </div>

      {/* Title */}
      <h2
        className="mb-3"
        style={{
          fontSize: "2rem",
          fontWeight: 700,
          color: "#000",
          letterSpacing: "-0.5px",
        }}
      >
        {title}
      </h2>

      {/* Description */}
      <p
        className="mb-4"
        style={{
          fontSize: "1.15rem",
          color: "#666",
          lineHeight: 1.7,
        }}
      >
        {description}
      </p>

      {/* Learn More Link */}
      <Link
        to={linkTo}
        className="learn-more d-inline-flex align-items-center gap-2"
        aria-label={`Learn more about ${title}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          fontSize: "1.1rem",
          fontWeight: 600,
          color: "#e6a600",
          textDecoration: "none",
          transition: "gap 0.3s ease",
        }}
      >
        Learn More
        <svg
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{
            width: "20px",
            height: "20px",
            stroke: "#e6a600",
            transition: "stroke 0.4s ease",
          }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
};

export default ProductCard;