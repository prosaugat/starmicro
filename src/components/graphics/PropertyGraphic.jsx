// src/components/graphics/PropertyGraphic.jsx
import React from 'react';

const PropertyGraphic = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg
      viewBox="0 0 500 300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: '300px' }}
    >
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%">
          <stop offset="0%" stopColor="#fff9e6" />
          <stop offset="100%" stopColor="#faf9f6" />
        </linearGradient>
      </defs>
      <rect width="500" height="300" rx="10" fill="url(#bgGrad)" />
      <g transform="translate(150, 70)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 100 L120 40 L220 100" stroke={primaryGold} />
        <rect x="50" y="100" width="140" height="100" rx="6" stroke={textDark} />
        <rect x="110" y="140" width="30" height="60" rx="4" stroke={textDark} />
        <g transform="translate(260, 20)">
          <path
            d="M40,0 
               C65,10 80,35 80,60 
               L80,100 
               C80,130 55,150 40,155 
               C25,150 0,130 0,100 
               L0,60 
               C0,35 15,10 40,0 Z"
            stroke={primaryGold}
          />
          <path d="M20,75 L35,90 L60,60" stroke={textDark} />
        </g>
      </g>
    </svg>
  );
};

export default PropertyGraphic;