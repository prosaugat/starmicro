// src/components/WhyTrustUs.jsx
import React, { useState } from 'react';
import logo from '../assets/images/logo.png';

const WhyTrustUs = () => {
  const [activeTab, setActiveTab] = useState('trusted-nonlife-microinsurance');

  const tabs = [
    {
      id: 'trusted-nonlife-microinsurance',
      icon: 'bi bi-shield-check',
      title: 'Trusted and Licensed Non-Life Micro Insurance Company',
      description:
        'We are a government-authorized micro insurer, offering reliable non-life coverage designed to safeguard low-income individuals, small businesses, and communities across Nepal.',
      link: '/whypeoplechooseus/trusted-microinsurance',
    },
    {
      id: 'quick-claim-process',
      icon: 'bi bi-clock-history',
      title: 'Quick and Transparent Claim Process',
      description:
        'Our digital claim process ensures quick settlements and clear communication, allowing clients to receive timely support without unnecessary delays or confusion.',
      link: '/whypeoplechooseus/quick-claims',
    },
    {
      id: 'customer-centric-approach',
      icon: 'bi bi-people',
      title: 'Customer-Centric Approach',
      description:
        'We design every policy and service around our customers’ real needs—ensuring accessibility, affordability, and understanding for individuals and communities.',
      link: '/whypeoplechooseus/customer-centric',
    },
    {
      id: 'expanding-network-nepal',
      icon: 'bi bi-globe',
      title: 'Expanding Network Across Nepal',
      description:
        'With a growing network of branches, agents, and partners nationwide, we make micro insurance accessible to rural and urban populations alike.',
      link: '/whypeoplechooseus/network',
    },
    {
      id: 'financial-inclusion',
      icon: 'bi bi-graph-up',
      title: 'Commitment to Financial Inclusion',
      description:
        'We promote financial inclusion by providing affordable insurance solutions that empower underserved and marginalized groups to manage risk and build resilience.',
      link: '/whypeoplechooseus/financial-inclusion',
    },
  ];

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  // Helper to split title for last word highlight
  const renderHighlightedTitle = (title) => {
    const words = title.split(' ');
    if (words.length < 2) return title;
    const lastWord = words.pop();
    return (
      <>
        {words.join(' ')} <br />
        <span className="text-brand-primary">{lastWord}</span>
      </>
    );
  };

  return (
    <section className="why-choose-us py-5 py-md-6">
      <div className="container"style={{ marginTop: '90px' }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            {/* Logo */}
            <div className="text-center mb-4">
              <img
                src={logo}
                alt="Star Micro Insurance"
                className="img-fluid"
                 style={{ maxHeight: '200px', width: 'auto' }}
              />
            </div>

            {/* Tabs */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`why-choose-us__tab-btn d-flex flex-column align-items-center text-center px-3 py-2 ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                  style={{
                    border: '1px solid #dee2e6',
                    background: activeTab === tab.id ? 'rgba(230, 166, 0, 0.15)' : 'transparent',
                    color: activeTab === tab.id ? '#e6a600' : '#6c757d',
                    borderRadius: '0.5rem',
                    fontWeight: 500,
                    minWidth: '120px',
                    fontSize: '0.85rem',
                    lineHeight: 1.3,
                  }}
                >
                  <i className={`${tab.icon} fs-5 mb-1`}></i>
                  {renderHighlightedTitle(tab.title)}
                </button>
              ))}
            </div>

            {/* Content Card */}
            <div
              className="why-choose-us__content-card p-4 rounded-3"
              style={{
                background: '#f8f9fa',
                border: '1px solid #dee2e6',
              }}
            >
              <div className="d-flex align-items-start gap-3 mb-3">
                <i className={`${activeTabData?.icon || 'bi bi-question'} fs-4 text-brand-primary`}></i>
                <h4 className="fw-bold mb-0">
                  {activeTabData ? renderHighlightedTitle(activeTabData.title) : 'Select a feature'}
                </h4>
              </div>
              <p className="mb-0 text-muted">
                {activeTabData?.description || 'Choose a tab above to learn more.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustUs;