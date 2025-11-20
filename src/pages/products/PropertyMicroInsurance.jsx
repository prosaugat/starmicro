// src/pages/products/PropertyMicroInsurance.jsx

import React from 'react';
import SEO from '../../components/SEO';

const PropertyMicroInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Property Micro Insurance"
        description="Safeguard your property with our comprehensive property micro insurance coverage."
      />
      <section className="hero-section position-relative overflow-hidden" style={{
         backgroundImage: 'url("https://images.unsplash.com/photo-1560518883-5557e0d4d9a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '400px'
      }}>
        <div className="position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container position-relative h-100 d-flex flex-column justify-content-center align-items-center text-center text-white py-5">
          <h1 className="fs-h1 fw-bold mb-4">Property Micro Insurance</h1>
          <p className="lead fs-h3 mb-0" style={{ maxWidth: '700px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Comprehensive protection for homes, shops, and small enterprises
          </p>
        </div>
      </section>
      <div className="container py-md" >
        <h1 className="fs-h1 fw-bold mb-md">Property Micro Insurance</h1>
        <p className="lead fs-h3 mb-md">
          Your property represents years of hard work and investment. Our Property Micro Insurance safeguards homes, shops, and small enterprises from unforeseen events like fire, flood, earthquake, or burglary.
        </p>
        <p className="fs-body mb-md">
          We offer flexible coverage tailored to your property type and location, helping you recover quickly when disaster strikes.
        </p>

        <h2 className="fs-h2 mb-md">Coverage Includes:</h2>
        <ul className="fs-body">
          <li className="mb-md">Fire and Allied Perils</li>
          <li className="mb-md">Natural Disasters (Flood, Earthquake, Landslide)</li>
          <li className="mb-md">Burglary and Theft</li>
          <li className="mb-md">Accidental Damage</li>
        </ul>

        <p className="fs-body mb-0">
          Protect what you've built, because every home and business deserves security.
        </p>
        <div className="py-2"></div>
      </div>
    </div>
  );
};

export default PropertyMicroInsurance;