// src/components/WhyChooseUs.jsx
import React from 'react';

const WhyChooseUs = () => { 
  const milestones = [
    { label: 'Total Business', value: '18 Cr. +' },
    { label: 'Number of Policies', value: '86,000+' },
    { label: 'Claim Paid', value: '1 Cr. +' },
    { label: 'Agents', value: '45' },
    { label: 'Branches', value: '40 +' },
  ];

  return (
    <section className="why-choose-us py-5 py-md-6">
      <div className="container"style={{ marginTop: '90px' }}>
        {/* Centered Content Wrapper */}
        <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Headline */}
          <h2 className="h3 mb-3">Why choose Star Micro Insurance?</h2>
          <h3 className="fw-bold mb-2">Your Future, Our Security</h3>
          <h4 className="text-brand-primary fw-bold mb-4">Star Micro Insurance Limited</h4>

          {/* Description */}
          <p className="mb-5 px-2">
            Star Micro Insurance Company Limited is a non-life micro insurance company approved by the Nepal Insurance Authority in Ashoj 2080 B.S.
            Founded to promote accessible insurance for low-income individuals and small enterprises, we offer affordable, simple, and reliable coverage for lives and properties across Nepal.
          </p>

          {/* Milestones (Split into two rows) */}
          <div className="row justify-content-center g-4 mb-5">
            {/* First Row: 3 items */}
            {milestones.slice(0, 3).map((item, index) => (
              <div key={index} className="col-6 col-md-4 col-lg-3">
                <div className="fw-bold display-6 text-brand-primary">{item.value}</div>
                <div className="small mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="row justify-content-center g-4">
            {/* Second Row: 2 items */}
            {milestones.slice(3).map((item, index) => (
              <div key={index} className="col-6 col-md-4 col-lg-3">
                <div className="fw-bold display-6 text-brand-primary">{item.value}</div>
                <div className="small mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
