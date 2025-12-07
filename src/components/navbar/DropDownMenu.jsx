import React from 'react';

const DropDownMenu = ({ isOpen, onClose, children, className = '' }) => {
  if (!isOpen) return null;

  return (
    <div
      className={`absolute bg-white shadow-lg rounded-md z-100 ${className}`}
      onMouseEnter={onClose ? () => {} : undefined} // optional: keep open on hover
      onMouseLeave={onClose}
    >
      {children}
    </div>
  );
};

export default DropDownMenu;