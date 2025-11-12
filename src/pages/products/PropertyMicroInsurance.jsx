// src/pages/products/PropertyMicroInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO'; // Adjust path as needed

const PropertyMicroInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Property Micro Insurance"
        description="Safeguard your property with our comprehensive property micro insurance coverage."
      />
      <div className="container py-5" style={{ marginTop: '100px' }}>
        <h1 className="display-5 fw-bold">Property Micro Insurance</h1>
        <p className="lead">
          Your property represents years of hard work and investment. Our Property Micro Insurance safeguards homes, shops, and small enterprises from unforeseen events like fire, flood, earthquake, or burglary.
        </p>
        <p>
          We offer flexible coverage tailored to your property type and location, helping you recover quickly when disaster strikes.
        </p>

        <h2 className="h3 mt-4 mb-3">Coverage Includes:</h2>
        <ul>
          <li>Fire and Allied Perils</li>
          <li>Natural Disasters (Flood, Earthquake, Landslide)</li>
          <li>Burglary and Theft</li>
          <li>Accidental Damage</li>
        </ul>

        <p className="mt-3">
          Protect what you’ve built, because every home and business deserves security.
        </p>
      </div>
    </div>
  );
};

export default PropertyMicroInsurance;