// src/pages/products/BurglaryInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO'; // Adjust path as needed

const BurglaryInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Burglary Insurance"
        description="Secure your business or home with our burglary insurance coverage."
      />
      <div className="container py-5" style={{ marginTop: '100px' }}>
        <h1 className="display-5 fw-bold">Burglary Insurance</h1>
        <p className="lead">
          Unexpected theft or burglary can cause not only financial loss but also emotional distress.
        </p>
        <p>
          Our Burglary Insurance provides compensation for the loss or damage of property and goods due to burglary or housebreaking.
          This coverage ensures peace of mind for business owners and households by securing their assets against such incidents.
        </p>

        <h2 className="h3 mt-4 mb-2">Ideal For:</h2>
        <ul>
          <li>Retail shops</li>
          <li>Warehouses</li>
          <li>Offices</li>
          <li>Homes and apartments</li>
        </ul>
      </div>
    </div>
  );
};

export default BurglaryInsurance;