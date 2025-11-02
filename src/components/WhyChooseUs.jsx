import React from 'react';

const WhyChooseUs = () => {
  const reasons = [
    'Trusted and Licensed Non-Life Micro Insurance Company',
    'Quick and Transparent Claim Process',
    'Customer-Centric Approach',
    'Expanding Network Across Nepal',
    'Commitment to Financial Inclusion'
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="h3">Why Choose Us</h2>
        </div>
        <div className="row g-4">
          {reasons.map((reason, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="d-flex">
                <div className="flex-shrink-0 me-3">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    {index + 1}
                  </div>
                </div>
                <div>{reason}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;