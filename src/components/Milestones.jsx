// src/components/Milestones.jsx

import React from 'react';

const Milestones = () => {
  const milestones = [
    { value: '32 Cr. +', label: 'TOTAL BUSINESS' },
    { value: '1,44,000+', label: 'NUMBER OF POLICIES' },
    { value: '4 Cr. +', label: 'CLAIM PAID' },
    { value: '45', label: 'AGENTS' },
    { value: '40 +', label: 'BRANCHES' },
  ];

  return (
    <>
      <div className="milestones-side ps-lg-5">
        {milestones.map((m, idx) => (
          <div className="milestone-item d-flex mb-5" key={idx}>
            <div
              className="me-4"
              style={{
                width: '3px',
                backgroundColor: 'linear-gradient(to bottom, #e6a600, #ffbd1a)',
                backgroundImage: 'linear-gradient(to bottom, #e6a600, #ffbd1a)',
              }}
            ></div>
            <div>
              <div className="milestone-number fs-1 fw-bold text-warning">{m.value}</div>
              <div className="milestone-label text-uppercase text-white" style={{ fontSize: '0.875rem', letterSpacing: '1px' }}>
                {m.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Milestones;