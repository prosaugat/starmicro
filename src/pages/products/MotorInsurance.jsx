// src/pages/products/MotorInsurance.jsx

import React from 'react';
import SEO from '../../components/SEO';

const MotorInsurance = () => {
  return (
    <div className="page-product-detail">
      <SEO
        title="Motor Insurance"
        description="Get comprehensive motor insurance coverage for private and commercial vehicles."
      />
      <section className="hero-section position-relative overflow-hidden" style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1542281286-9e0a16bb7366?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '400px'
      }}>
        <div className="position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container position-relative h-100 d-flex flex-column justify-content-center align-items-center text-center text-white py-5">
          <h1 className="fs-h1 fw-bold mb-4">Motor Micro Insurance</h1>
          <p className="lead fs-h3 mb-0" style={{ maxWidth: '700px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Drive with confidence, knowing you're protected on every journey
          </p>
        </div>
      </section>
      <div className="container py-md" >
        <h1 className="fs-h1 fw-bold mb-md">Motor Micro Insurance</h1>
        <p className="lead fs-h3 mb-md">
          Motor insurance protects you and your vehicle from financial losses due to accidents, theft, or third-party liabilities.
          At Star Micro Insurance, we offer flexible and affordable plans suited for both private and commercial vehicle owners.
        </p>

        <h2 className="fs-h2 mb-md">Types of Motor Insurance:</h2>
        <ul className="fs-body">
          <li className="mb-md">
            <strong>Third-Party Commercial Vehicle Insurance</strong><br />
            Covers damages or injuries caused to a third party by a commercial vehicle. This is a mandatory policy for all commercial vehicle owners in Nepal.
          </li>
          <li className="mb-md">
            <strong>Third-Party Private Vehicle Insurance</strong><br />
            Provides compensation for third-party property damage or bodily injury caused by a privately owned vehicle.
          </li>
          <li className="mb-md">
            <strong>Comprehensive Commercial Vehicle Insurance</strong><br />
            Offers complete protection for commercial vehicles, including own-vehicle damage, theft, fire, and third-party liabilities.
          </li>
          <li className="mb-md">
            <strong>Comprehensive Private Vehicle Insurance</strong><br />
            Ensures full coverage for private vehicles against accidents, theft, fire, natural disasters, and third-party damages.
          </li>
          <li className="mb-md">
            <strong>Third-Party Motorcycle Insurance</strong><br />
            Provides protection against third-party damages or injuries caused by motorcycles, ensuring compliance with legal requirements.
          </li>
        </ul>

        <p className="fs-body mb-0">
          With Star Micro Insurance, you can drive with confidence knowing that you, your vehicle, and others on the road are protected.
        </p>
        <div className="py-2"></div>
      </div>
    </div>
  );
};

export default MotorInsurance;