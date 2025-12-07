// src/components/MediaDropdownContent.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import '../css/submenu.css'; // You can add specific styles here if needed

// Define the media links data
const mediaLinks = [
    {
        label: "Blogs",
        icon: "fa-blog", // Using Font Awesome class
        description: "Read insights, updates, and expert articles on insurance and financial protection.",
        to: "/blog"
    },
    {
        label: "Downloads",
        icon: "fa-download", // Using Font Awesome class
        description: "Access important forms, brochures, and policy documents anytime.",
        to: "/downloads"
    },
    {
        label: "FAQ",
        icon: "fa-question-circle", // Using Font Awesome class
        description: "Find answers to common questions about our services and insurance products.",
        to: "/faq"
    },
];

const MediaDropdownContent = ({ onLinkClick }) => {
    return (
        <div className="media-dropdown-content p-lg w-full max-w-[1200px]" style={{ backgroundColor: 'whitesmoke' }}>
            <div className="container-fluid px-4">
                <div className="row g-4 justify-content-center">
                    {mediaLinks.map((item, index) => (
                        <div key={index} className="col-md-4 mb-3 mb-md-0">
                            {/* Wrap Link content in a div for hover effects, Link handles navigation */}
                            <div
                                className="nav-product-card-wrapper h-100 d-flex flex-column"
                                style={{
                                    border: '1px solid transparent',
                                    borderRadius: '12px',
                                    transition: 'border-color 0.3s ease, background-color 0.3s ease',
                                    backgroundColor: '#fff', // Ensure card bg is white initially
                                    textDecoration: 'none',
                                    overflow: 'hidden' // Contain the inner flex content
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = '#e6a600'; // Set border to gold on hover
                                    e.currentTarget.style.backgroundColor = '#fffbf0'; // Optional: light gold bg on hover
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'transparent'; // Reset border
                                    e.currentTarget.style.backgroundColor = '#fff'; // Reset bg
                                }}
                            >
                                <Link
                                    to={item.to}
                                    className="text-decoration-none h-100 d-flex flex-column"
                                    onClick={onLinkClick} // Call the parent handler
                                >
                                    <div className="d-flex align-items-start gap-3 p-3 flex-grow-1">
                                        {/* Icon using Font Awesome */}
                                        <div className="nav-product-icon rounded-2 bg-light text-dark d-flex align-items-center justify-content-center flex-shrink-0">
                                            <i className={`fas ${item.icon}`}></i>
                                        </div>
                                        <div className="nav-product-content flex-grow-1">
                                            <h5 className="fs-h3 mb-2 text-dark fw-semibold">{item.label}</h5>
                                            <p className="text-muted mb-0 fs-small">{item.description}</p>
                                        </div>
                                    </div>
                                    {/* Arrow Icon */}
                                    <div className="d-flex justify-content-end p-2">
                                        <button
                                            className="btn btn-sm media-btn"
                                            style={{ fontSize: '0.85rem' }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onLinkClick();
                                                window.location.href = item.to;
                                            }}
                                        >
                                            Visit
                                        </button>

                                    </div>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MediaDropdownContent;