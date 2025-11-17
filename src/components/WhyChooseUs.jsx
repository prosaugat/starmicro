// src/components/WhyChooseUs.jsx
import React from 'react';
import MilestonesAnimation from './Milestones';
import Milestones from './Milestones';

const WhyChooseUs = () => {
  // Define the four key features (left side)
  const features = [
    {
      id: 'trusted-nonlife-microinsurance',
      icon: 'bi bi-shield-check',
      title: 'Trusted and Licensed Non-Life Micro Insurance Company',
      description:
        'We are a government-authorized micro insurer, offering reliable non-life coverage designed to safeguard low-income individuals, small businesses, and communities across Nepal.',

    },
    {
      id: 'quick-claim-process',
      icon: 'bi bi-clock-history',
      title: 'Quick and Transparent Claim Process',
      description:
        'Our digital claim process ensures quick settlements and clear communication, allowing clients to receive timely support without unnecessary delays or confusion.',

    },
    {
      id: 'customer-centric-approach',
      icon: 'bi bi-people',
      title: 'Customer-Centric Approach',
      description:
        'We design every policy and service around our customers’ real needs—ensuring accessibility, affordability, and understanding for individuals and communities.',

    },
    {
      id: 'expanding-network-nepal',
      icon: 'bi bi-globe',
      title: 'Expanding Network Across Nepal',
      description:
        'With a growing network of branches, agents, and partners nationwide, we make micro insurance accessible to rural and urban populations alike.',

    },
    {
      id: 'financial-inclusion',
      icon: 'bi bi-graph-up',
      title: 'Commitment to Financial Inclusion',
      description:
        'We promote financial inclusion by providing affordable insurance solutions that empower underserved and marginalized groups to manage risk and build resilience.',

    },
  ];



  return (
    <section className="why-choose-us-black py-5 py-md-6" style={{ backgroundColor: '#000', color: '#fff' }}>
      <div className="container">
        {/* Headline */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">
            Why <span className="text-warning">Choose Us</span>
          </h2>
          <p className="text-white mt-3">Trusted partner for your insurance needs across Nepal</p>
        </div>

        <div className="row g-4">
          {/* Left Column: Features */}
          <div className="col-lg-7">
            <div className="row g-4">
              {features.map((feature, index) => (
                <div key={index} className="col-md-6">
                  <div
                    className="feature-card p-4 rounded-3 h-100 d-flex flex-column"
                    style={{
                      backgroundColor: '#121212',
                      border: '1px solid #333',
                      transition: 'border-color 0.3s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#FFD700')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#333')}
                  >
                    <div className="d-flex align-items-start gap-3 mb-3">
                      <span className="feature-number fs-3 fw-bold text-warning">{feature.number}</span>
                      <div>
                        <i className={`${feature.icon} fs-5 mb-1`}></i>
                        <h5 className="fw-bold mb-2">{feature.title}</h5>
                        <p className="mb-0 text-white" style={{ fontSize: '0.9rem' }}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Milestones */}
          <div className="col-lg-5">
            <Milestones />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;