// src/pages/products/MarineCargoInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO'; // Adjust path as needed

const MarineCargoInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Marine Cargo Insurance"
        description="Protect your goods in transit with our comprehensive marine cargo insurance."
      />
      <div className="container py-5" style={{ marginTop: '100px' }}>
        <h1 className="display-5 fw-bold">Marine Insurance</h1>
        <p className="lead">
          Goods in transit face numerous risks, from theft to damage during shipment.
        </p>
        <p>
          Our Marine Insurance policy protects cargo transported by sea, air, or land against loss or damage from unforeseen events during transit.
        </p>

        <h2 className="h3 mt-4 mb-2">Coverage Includes:</h2>
        <ul>
          <li>Loss or damage due to accidents during transport</li>
          <li>Fire, explosion, or natural calamities at sea or during shipment</li>
          <li>Theft, pilferage, and non-delivery risks</li>
        </ul>

        <p className="mt-3">
          Whether you’re an importer, exporter, or logistics provider, Star Micro Insurance ensures your goods reach safely and securely.
        </p>
      </div>
    </div>
  );
};

export default MarineCargoInsurance;