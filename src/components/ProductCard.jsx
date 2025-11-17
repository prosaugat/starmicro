// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ title, icon, description, linkTo }) => {
  return (
    <div 
      className="product-card p-4 rounded shadow-sm h-100 border-black d-flex flex-column" 
      style={{
        background: "transparent",
        transition: "all 0.3s ease",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(59, 54, 54, 0.1)";
      }}
    >
      <div className="d-flex gap-3 mb-3">
        <i className={`fa ${icon} fa-2x text-white`}></i>
        <div>
          <h5 className="mb-2 text-white">{title}</h5>
          <p className="text-white small mb-0">{description}</p>
        </div>
      </div>
      <Link
        to={linkTo}
        className="btn btn-sm btn-outline-secondary mt-auto text-black border-white"
        aria-label={`Learn more about ${title}`}
        onClick={(e) => e.stopPropagation()} 
      >
        Learn More →
      </Link>
    </div>
  );
};

export default ProductCard;