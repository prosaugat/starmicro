// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ title, icon, description, linkTo }) => {
  return (
    <div className="product-card p-4 rounded shadow-sm bg-white h-100 border">
      <div className="d-flex gap-3 mb-3">
        <i className={`fa ${icon} fa-2x text-muted`}></i>
        <div>
          <h5 className="mb-2">{title}</h5>
          <p className="text-muted small mb-0">{description}</p>
        </div>
      </div>
      <Link
        to={linkTo}
        className="btn btn-sm btn-outline-secondary mt-auto"
        aria-label={`Learn more about ${title}`}
      >
        Learn More →
      </Link>
    </div>
  );
};

export default ProductCard;