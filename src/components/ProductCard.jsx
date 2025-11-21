import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ title, iconSvg, description, linkTo }) => {
  return (
    <div className="product-card h-100 border-0">
      <div className="icon-wrapper bg-light-orange mb-4">
        <div 
          dangerouslySetInnerHTML={{ __html: iconSvg }} 
          className="product-icon"
        />
      </div>
      <h2 className="fw-bold fs-2 mb-3">{title}</h2>
      <p className="text-muted mb-4">{description}</p>
      <Link to={linkTo} className="learn-more d-inline-flex align-items-center text-decoration-none">
        Learn More
        <svg 
          fill="none" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          viewBox="0 0 24 24"
          className="ms-2"
        >
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </Link>
    </div>
  );
};

export default ProductCard;