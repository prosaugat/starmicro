// Products.js
import React from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const products = [
    {
      title: 'Private Motor Insurance',
      icon: 'car',
      description: 'Comprehensive or third-party coverage for private vehicles against accidents, theft, fire, and natural disasters.'
    },
    {
      title: 'Commercial Motor Insurance',
      icon: 'truck',
      description: 'Full protection for commercial vehicles including own damage, third-party liability, theft, and fire.'
    },
    {
      title: 'Motorcycle Insurance',
      icon: 'motorcycle',
      description: 'Affordable third-party coverage for motorcycles, as required by Nepali law.'
    },
    {
      title: 'Property Micro Insurance',
      icon: 'home',
      description: 'Safeguards homes, shops, and small businesses from fire, flood, earthquake, and burglary.'
    },
    {
      title: 'Burglary Insurance',
      icon: 'lock',
      description: 'Covers loss of goods due to burglary or housebreaking for homes, shops, and warehouses.'
    },
    {
      title: 'Personal Accident Insurance',
      icon: 'shield',
      description: 'Provides financial support for accidental death, disability, and medical expenses.'
    },
    {
      title: 'Group Accident Insurance',
      icon: 'users',
      description: 'Ideal for businesses—covers employees against accidents, disability, or death.'
    },
    {
      title: 'Marine Cargo Insurance',
      icon: 'ship',
      description: 'Protects goods in transit by sea, air, or land against damage, theft, and natural risks.'
    }
  ];

  return (
    <div className="py-5 py-md-6">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-2">Our Insured Products</h2>
        <p className="text-center text-muted mb-5">
          Affordable, simple, and tailored microinsurance solutions for individuals and small businesses across Nepal.
        </p>

        <div className="row g-4">
          {products.map((product, index) => (
            <div className="col-sm-6 col-lg-3" key={index}>
              <ProductCard
                title={product.title}
                icon={product.icon}
                description={product.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;