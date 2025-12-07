// src/components/graphics/AccidentGraphic.jsx
import React from 'react';

const AccidentGraphic = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxHeight: '300px' }}>
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fff9e6" />
          <stop offset="100%" stopColor="#faf9f6" />
        </linearGradient>
      </defs>
      <rect width="500" height="300" fill="url(#bgGrad)" rx="10" />
      <g transform="translate(200, 100)">
        <rect x="35" y="0" width="30" height="120" rx="5" fill={primaryGold} />
        <rect x="0" y="45" width="100" height="30" rx="5" fill={primaryGold} />
        <circle cx="50" cy="160" r="20" fill={textDark} opacity="0.7" />
        <rect x="35" y="180" width="30" height="50" fill={textDark} opacity="0.7" />
      </g>
    </svg>
  );
};

export default AccidentGraphic;