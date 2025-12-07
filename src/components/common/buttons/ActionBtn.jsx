// src/components/ActionBtn.jsx

import React from 'react';

const ActionBtn = () => {
  const actions = [
    { icon: "bi-credit-card", label: "Buy Policies", href: "/products" },
    { icon: "bi-calculator", label: "Premium Calculator", href: "/premium-calculator" },
    { icon: "bi-heart", label: "Make a Claim", href: "/claim" },
  ];

  return (
    <div className="action-btn-container d-flex gap-md">
      {actions.map((item, i) => (
        <a
          key={i}
          href={item.href}
          aria-label={item.label}
          className="action-btn-tab d-flex align-items-center justify-content-center rounded-3"
        >
          <div className="action-btn-icon-only d-flex align-items-center justify-content-center">
            <i className={`${item.icon} fs-lg`}></i>
          </div>
          <div className="action-btn-full d-none d-lg-flex align-items-center">
            <i className={`${item.icon} fs-lg me-md`}></i>
            <span className="fs-body">{item.label}</span>
          </div>
        </a>
      ))}
    </div>
  );
};

export default ActionBtn;