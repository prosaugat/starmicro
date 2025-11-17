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
    <div className="milestones-container p-4" style={{ backgroundColor: '#000'  }}>
      <div className="milestone-list ">
        {milestones.map((milestone, index) => (
          <div
            key={index}
            className="milestone-item d-flex align-items-start mb-4 pb-3"
            style={{
              borderBottom: '1px solid #333',
              paddingBottom: '1rem',
              borderLeft: '10px solid #e1c107ff'
            }}
          >
            <div
              className="milestone-divider"
              style={{
                width: '10px', // Changed to 10px as requested
                height: '100%',
                backgroundColor: '#FFD700', 
                borderRadius: '2px',
              }}
            ></div>
            <div className="ms-3 flex-grow-1" style={{ textAlign: 'left' }}>
              <div className="fs-2 fw-bold text-warning">{milestone.value}</div>
              <div className="text-uppercase text-white" style={{ fontSize: '0.85rem' }}>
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
