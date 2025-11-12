// src/pages/products/MotorInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO'; // Adjust path as needed

const MotorInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Motor Insurance"
        description="Get comprehensive motor insurance coverage for private and commercial vehicles."
      />
      <div className="container py-5" style={{ marginTop: '100px' }}>
        <h1 className="display-5 fw-bold">Motor Micro Insurance</h1>
        <p className="lead">
          Motor insurance protects you and your vehicle from financial losses due to accidents, theft, or third-party liabilities.<br />
          At Star Micro Insurance, we offer flexible and affordable plans suited for both private and commercial vehicle owners.
        </p>

        <h2 className="h3 mt-5 mb-3">Types of Motor Insurance:</h2>
        <ul className="fs-5">
          <li><strong>Third-Party Commercial Vehicle Insurance</strong><br />
              Covers damages or injuries caused to a third party by a commercial vehicle. This is a mandatory policy for all commercial vehicle owners in Nepal.</li>
          <li><strong>Third-Party Private Vehicle Insurance</strong><br />
              Provides compensation for third-party property damage or bodily injury caused by a privately owned vehicle.</li>
          <li><strong>Comprehensive Commercial Vehicle Insurance</strong><br />
              Offers complete protection for commercial vehicles, including own-vehicle damage, theft, fire, and third-party liabilities.</li>
          <li><strong>Comprehensive Private Vehicle Insurance</strong><br />
              Ensures full coverage for private vehicles against accidents, theft, fire, natural disasters, and third-party damages.</li>
          <li><strong>Third-Party Motorcycle Insurance</strong><br />
              Provides protection against third-party damages or injuries caused by motorcycles, ensuring compliance with legal requirements.</li>
        </ul>

        <p className="mt-4">
          With Star Micro Insurance, you can drive with confidence knowing that you, your vehicle, and others on the road are protected.
        </p>
      </div>
    </div>
  );
};

export default MotorInsurance;