// src/components/Milestones.jsx

import React from 'react';

const Milestones = () => {
  const milestones = [
    { value: '18 Cr. +', label: 'TOTAL BUSINESS' },
    { value: '86,000+', label: 'NUMBER OF POLICIES' },
    { value: '1 Cr. +', label: 'CLAIM PAID' },
    { value: '45', label: 'AGENTS' },
    { value: '40 +', label: 'BRANCHES' },
  ];

  return (
    <div className="milestones-container p-md" style={{ backgroundColor: '#000' }}>
      <div className="milestone-list">
        {milestones.map((milestone, index) => (
          <div
            key={index}
            className="milestone-item d-flex align-items-start mb-md pb-3"
            style={{
              borderBottom: '1px solid #333',
              paddingBottom: '1rem',
              borderLeft: '10px solid #e1c107ff'
            }}
          >
            <div
              className="milestone-divider"
              style={{
                width: '10px',
                height: '100%',
                backgroundColor: '#FFD700', 
                borderRadius: '2px',
              }}
            ></div>
            <div className="ms-3 flex-grow-1" style={{ textAlign: 'left' }}>
              <div className="fs-h1 fw-bold text-warning">{milestone.value}</div>
              <div className="text-uppercase text-white fs-small">
                {milestone.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Milestones;