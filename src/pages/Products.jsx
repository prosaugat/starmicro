import React from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const products = [
    {
      title: 'Motor Insurance',
      icon: 'car',
      description: 'Comprehensive or third-party coverage for private vehicles against accidents, theft, fire, and natural disasters.'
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
      title: 'Accident Insurance',
      icon: 'shield',
      description: 'Provides financial support for accidental death, disability, and medical expenses.'
    },
    {
      title: 'Marine Cargo Insurance',
      icon: 'ship',
      description: 'Protects goods in transit by sea, air, or land against damage, theft, and natural risks.'
    }
  ];

  // Split into two rows: first 3, next 2
  const firstRow = products.slice(0, 3);
  const secondRow = products.slice(3);

  return (
    <div className="py-5 py-md-6">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-2">Our Insured Products</h2>
        <p className="text-center text-muted mb-5">
          Affordable, simple, and tailored microinsurance solutions for individuals and small businesses across Nepal.
        </p>

        {/* First Row: 3 cards */}
        <div className="row g-4 mb-4">
          {firstRow.map((product, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <ProductCard
                title={product.title}
                icon={product.icon}
                description={product.description}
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
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;