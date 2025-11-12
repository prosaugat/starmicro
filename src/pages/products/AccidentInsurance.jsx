// src/pages/products/AccidentInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO'; // Adjust path as needed

const AccidentInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Accidental Insurance"
        description="Protect yourself and your family with our comprehensive accidental insurance coverage."
      />
      <div className="container py-5" style={{ marginTop: '90px' }}>
        <h1 className="display-5 fw-bold">Accidental Insurance</h1>
        <p className="lead">
          Accidents can happen at any time, and the financial impact can be severe.
        </p>
        <p>
          Our Personal and Group Accident Insurance provides coverage against accidental death, permanent disability, or temporary loss of income due to an accident.
        </p>

        <h2 className="h3 mt-4 mb-2">Benefits:</h2>
        <ul>
          <li>Compensation for accidental death</li>
          <li>Coverage for permanent or partial disability</li>
          <li>Reimbursement of medical expenses (optional)</li>
          <li>Support for income loss during recovery</li>
        </ul>

        <p className="mt-3">
          We stand by you and your family when you need it the most.
        </p>
      </div>
    </div>
  );
};

export default AccidentInsurance;