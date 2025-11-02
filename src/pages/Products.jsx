// src/pages/Products.jsx
import React from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => (
  <div className="py-5 py-md-6">
    <div className="container">
      <h2 className="display-5 fw-bold text-center mb-5">Our Products</h2>
      <div className="row g-4">
        <div className="col-sm-6 col-lg-3">
          <ProductCard
            title="Private Motor Insurance"
            icon="car"
            description="Covers your vehicle against damage, theft, and accidents."
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <ProductCard
            title="Commercial Motor Insurance"
            icon="truck"
            description="Comprehensive protection for business vehicles and fleets."
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <ProductCard
            title="Burglary Insurance"
            icon="lock"
            description="Protects your assets from theft and burglary losses."
          />
        </div>
        <div className="col-sm-6 col-lg-3">
          <ProductCard
            title="Group Personal Accident"
            icon="shield"
            description="Covers employees against accidental injuries or death."
          />
        </div>
      </div>
    </div>
  </div>
);

export default Products;