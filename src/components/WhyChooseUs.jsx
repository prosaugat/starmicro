// src/components/WhyChooseUs.jsx

import React from 'react';
import Milestones from './Milestones';
import './css/WhyChooseUs.css'

const WhyChooseUs = () => {
  const reasons = [
    {
      number: '01',
      title: 'Trusted and Licensed',
            description:
        'We are a government-authorized micro insurer, offering reliable non-life coverage designed to safeguard low-income individuals, small businesses, and communities across Nepal.',
    },
    {
      number: '02',
      title: 'Quick Claims',
      description:
        'Our digital claim process ensures quick settlements and clear communication, allowing clients to receive timely support without unnecessary delays or confusion.',
    },
    {
      number: '03',
      title: 'Customer-Centric',
     description:
        'We design every policy and service around our customers’ real needs—ensuring accessibility, affordability, and understanding for individuals and communities.',
    },
    {
      number: '04',
      title: 'Growing Network',
       description:
        'With a growing network of branches, agents, and partners nationwide, we make micro insurance accessible to rural and urban populations alike.',
    },
  ];

  const milestones = [
    { value: '18 Cr.+', label: 'Total Business' },
    { value: '86k+', label: 'Policies Issued' },
    { value: '1 Cr.+', label: 'Claims Paid' },
    { value: '40+', label: 'Branches' },
  ];

  return (
    <section className="choose-us-section py-5 py-md-6" style={{ backgroundColor: '#050505', color: '#fff' }}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5 mb-md-6">
          <h2 className="display-4 fw-bold  mb-3">Why <span className="text-warning">Choose Us</span></h2>
          <p className="text-muted mb-0" style={{ color: '#aaa' }}>
            Trusted partner for your insurance needs across Nepal
          </p>
        </div>

        {/* Grid Layout */}
        <div className="row g-5">
          {/* Reasons (Left) */}
          <div className="col-lg-7">
            <div className="row g-4">
              {reasons.map((reason, idx) => (
                <div className="col-md-6" key={idx}>
                  <div className="reason-card p-4 h-100 rounded-3">
                    <div className="reason-number fs-1 fw-bold text-warning mb-3">{reason.number}</div>
                    <h3 className="h5 fw-semibold text-white mb-2">{reason.title}</h3>
                    <p className="mb-0 text-white" style={{ color: '#aaa' }}>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones (Right) */}
          <div className="col-lg-5 d-flex flex-column justify-content-center">
            <Milestones/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;