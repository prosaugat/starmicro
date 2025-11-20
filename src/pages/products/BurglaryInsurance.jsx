// src/pages/products/BurglaryInsurance.jsx

import React from 'react';
import SEO from '../../components/SEO';

const BurglaryInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Burglary Insurance"
        description="Secure your business or home with our burglary insurance coverage."
      />
      <section className="hero-section position-relative overflow-hidden" style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1556909960-3e0c26a7b70e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '400px'
      }}>
        <div className="position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container position-relative h-100 d-flex flex-column justify-content-center align-items-center text-center text-white py-5">
          <h1 className="fs-h1 fw-bold mb-4">Burglary Insurance</h1>
          <p className="lead fs-h3 mb-0" style={{ maxWidth: '700px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Protect your assets against theft and unauthorized entry
          </p>
        </div>
      </section>
      <div className="container py-md" >
        <h1 className="fs-h1 fw-bold mb-md">Burglary Insurance</h1>
        <p className="lead fs-h3 mb-md">
          Unexpected theft or burglary can cause not only financial loss but also emotional distress.
        </p>
        <p className="fs-body mb-md">
          Our Burglary Insurance provides compensation for the loss or damage of property and goods due to burglary or housebreaking.
          This coverage ensures peace of mind for business owners and households by securing their assets against such incidents.
        </p>

        <h2 className="fs-h2 mb-md">Ideal For:</h2>
        <ul className="fs-body">
          <li className="mb-md">Retail shops</li>
          <li className="mb-md">Warehouses</li>
          <li className="mb-md">Offices</li>
          <li className="mb-md">Homes and apartments</li>
        </ul>
         <div className="py-2"></div>
      </div>
    </div>
  );
};

export default BurglaryInsurance;