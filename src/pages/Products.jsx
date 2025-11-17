// src/pages/Products.jsx (Assuming it's a full page now)

import React from 'react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const products = [
    {
      "title": "Motor Insurance",
      "icon": "fa-car",
      "description": "Affordable coverage for  vehicles against accidents, theft, fire, and natural disasters.",
      path: "/products/motor-insurance" // Note: path is defined but not used by ProductCard as per current code
    },
    {
      "title": "Property Micro Insurance",
      "icon": "fa-home",
      "description": "Protects homes, shops & small businesses from fire, flood, earthquake, and burglary.",
      path: "/products/property-micro-insurance"
    },
    {
      "title": "Burglary Insurance",
      "icon": "fa-lock",
      "description": "Covers loss from burglary or housebreaking — ideal for homes, shops, and warehouses.",
      path: "/products/burglary-insurance"
    },
    {
      "title": "Accident Insurance",
      "icon": "fa-shield",
      "description": "Financial support for accidental death, disability, or medical costs — simple & fast.",
      path: "/products/accident-insurance"
    },
    {
      "title": "Marine Cargo Insurance",
      "icon": "fa-ship",
      "description": "Secure goods in transit — protects against damage, theft, or natural risks by sea, air, or land.",
      path: "/products/marine-cargo-insurance"
    }
  ];

  // Split into two rows: first 3, next 2
  const firstRow = products.slice(0, 3);
  const secondRow = products.slice(3);

  return (
    <div className="page-products"> {/* This class can be used for page-specific styles if needed */}
      <SEO
        title="Insurance Products"
        description="Explore our range of non-life insurance products tailored for you."
      />
      {/* Removed marginTop inline style, handled by body padding in CSS */}
      <div className="container py-5">
        <h2 className="display-5 fw-bold text-center mb-2 text-white">Our <span className="text-warning">Insured Products</span></h2>
        <p className="text-center text-white mb-5">
          Affordable, simple, and tailored microinsurance solutions for individuals and small businesses across Nepal.
        </p>

        {/* First Row: 3 cards */}
        <div className="row g-4 mb-4" >
          {firstRow.map((product, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <ProductCard
                title={product.title}
                icon={product.icon}
                description={product.description}
                linkTo={product.path} // Pass the path to the ProductCard if needed
              />
            </div>
          ))}
        </div>

        {/* Second Row: 2 cards */}
        <div className="row g-4">
          {secondRow.map((product, index) => (
            <div className="col-lg-6 col-md-6" key={index + 3}>
              <ProductCard
                title={product.title}
                icon={product.icon}
                description={product.description}
                linkTo={product.path} // Pass the path to the ProductCard if needed
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;