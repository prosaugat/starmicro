// src/pages/products/AccidentInsurance.jsx

import React from 'react';
import SEO from '../../components/SEO';

const AccidentInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Accidental Insurance"
        description="Protect yourself and your family with our comprehensive accidental insurance coverage."
      />
      <section className="hero-section position-relative overflow-hidden" style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1584036561581-9a1594e0d13c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', 
        backgroundSize: 'cover',
        minHeight: '400px'
      }}>
        <div className="position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container position-relative h-100 d-flex flex-column justify-content-center align-items-center text-center text-white py-5">
          <h1 className="fs-h1 fw-bold mb-4">Accidental Insurance</h1>
          <p className="lead fs-h3 mb-0" style={{ maxWidth: '700px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Comprehensive protection for you and your family when accidents happen
          </p>
        </div>
      </section>
      <div className="container py-md" >
        <h1 className="fs-h1 fw-bold mb-md">Accidental Insurance</h1>
        <p className="lead fs-h3 mb-md">
          Accidents can happen at any time, and the financial impact can be severe.
        </p>
        <p className="fs-body mb-md">
          Our Personal and Group Accident Insurance provides coverage against accidental death, permanent disability, or temporary loss of income due to an accident.
        </p>

        <h2 className="fs-h2 mb-md">Benefits:</h2>
        <ul className="fs-body">
          <li className="mb-md">Compensation for accidental death</li>
          <li className="mb-md">Coverage for permanent or partial disability</li>
          <li className="mb-md">Reimbursement of medical expenses (optional)</li>
          <li className="mb-md">Support for income loss during recovery</li>
        </ul>

        <p className="fs-body mb-0">
          We stand by you and your family when you need it the most.
        </p>
         <div className="py-2"></div>
      </div>
    </div>
  );
};

export default AccidentInsurance;