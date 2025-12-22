// src/components/graphics/MotorGraphic.jsx
import React from 'react';

const MotorGraphic = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxHeight: '300px' }}>
      {/* Soft blob background */}
      <path
        d="M50 150 Q80 50 200 80 Q350 120 430 110 Q470 200 420 230 Q250 280 120 240 Q40 210 50 150Z"
        fill="#fdf9ef"
      />
      {/* Motion lines */}
      <g stroke={primaryGold} strokeWidth="6" strokeLinecap="round">
        <line x1="80" y1="160" x2="120" y2="160" />
        <line x1="80" y1="180" x2="110" y2="180" />
      </g>
      {/* Car body */}
      <rect x="160" y="150" width="220" height="50" fill={primaryGold} rx="5" />
      {/* Car roof */}
      <polygon
        points="200,150 260,110 340,110 380,150"
        fill={textDark}
        opacity="0.8"
      />
      {/* Wheels */}
      <g fill={textDark}>
        <circle cx="220" cy="210" r="22" />
        <circle cx="220" cy="210" r="10" fill="white" />
        <circle cx="340" cy="210" r="22" />
        <circle cx="340" cy="210" r="10" fill="white" />
      </g>
    </svg>
  );
};

export default MotorGraphic;