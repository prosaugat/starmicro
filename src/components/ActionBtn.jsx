// src/components/ActionBtn.jsx
import React from 'react';

const ActionBtn = () => {
  const actions = [
    { icon: "bi-credit-card", label: "Buy Policies", href: "#" },
    { icon: "bi-calculator", label: "Premium Calculator", href: "#" },
    { icon: "bi-heart", label: "Make a Claim", href: "/claim" },
  ];

  return (
    <div className="action-btn-container">
      {actions.map((item, i) => (
        <a
          key={i}
          href={item.href}
          aria-label={item.label}
          className="action-btn-tab"
        >
          <div className="action-btn-icon-only">
            <i className={`${item.icon} fs-5`}></i>
          </div>
          <div className="action-btn-full">
            <i className={`${item.icon} fs-5 me-2`}></i>
            <span>{item.label}</span>
          </div>
        </a>
      ))}
    </div>
  );
};

export default ActionBtn;