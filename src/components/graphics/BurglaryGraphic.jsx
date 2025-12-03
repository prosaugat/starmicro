// src/components/graphics/BurglaryGraphic.jsx
import React from 'react';

const BurglaryGraphic = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg
      viewBox="0 0 500 300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: '300px' }}
    >
      <path
        d="M40 160 Q60 60 200 80 Q350 120 450 100 Q480 200 420 240 Q250 290 120 250 Q30 220 40 160Z"
        fill="#fdf9ef"
      />
      <circle cx="240" cy="120" r="35" fill={textDark} />
      <rect x="215" y="115" width="50" height="12" rx="6" fill={primaryGold} opacity="0.9" />
      <circle cx="230" cy="121" r="4" fill="white" />
      <circle cx="250" cy="121" r="4" fill="white" />
      <rect x="215" y="155" width="50" height="55" rx="8" fill={textDark} opacity="0.9" />
      <path
        d="M310 165 Q340 165 350 185 Q360 205 340 215 Q320 225 300 210 Q290 200 300 180 Q305 170 310 165Z"
        fill={primaryGold}
      />
      <path d="M260 145 L310 170" stroke={textDark} strokeWidth="6" strokeLinecap="round" />
      <g stroke={primaryGold} strokeWidth="6" strokeLinecap="round">
        <line x1="170" y1="165" x2="195" y2="165" />
        <line x1="170" y1="185" x2="190" y2="185" />
      </g>
    </svg>
  );
};

export default BurglaryGraphic;