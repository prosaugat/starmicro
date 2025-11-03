// src/components/WhyChooseUs.jsx
import React, { useState } from 'react';
import logo from '../assets/images/logo.png';

const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState('trusted-nonlife-microinsurance'); // ✅ Fixed: matches first tab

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

  // Milestone data
  const milestones = [
    { label: 'Total Business', value: '18 Cr. +' },
    { label: 'Number of Policies', value: '86,000+' },
    { label: 'Claim Paid', value: '1 Cr. +' },
    { label: 'Agents', value: '45' },
    { label: 'Branches', value: '40 +' }
  ];

  return (
    <section className="why-choose-us py-5 py-md-6 position-relative overflow-hidden">
      <div className="container position-relative">
        <div className="row align-items-center g-4 g-md-5">
          {/* Left Column: Headline + Stats */}
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4">
              <h2 className="h3">Why choose Star Micro Insurance?</h2>
              <h3 className="fw-bold mb-3">Your Future, Our Security</h3>
              <h4 className="text-brand-primary fw-bold mb-3">Star Micro Insurance Limited</h4>
              <p className="mb-4">
                Star Micro Insurance Company Limited is a non-life micro insurance company approved by the Nepal Insurance Authority in Ashoj 2080 B.S.
                Founded to promote accessible insurance for low-income individuals and small enterprises, we offer affordable, simple, and reliable coverage for lives and properties across Nepal.
              </p>

              {/* Milestones */}
              <div className="row text-center g-4 mb-4">
                {milestones.map((item, index) => (
                  <div key={index} className="col-4">
                    <div className="fw-bold display-6 text-brand-primary">{item.value}</div>
                    <div className="small mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Logo + Tabs + Content */}
          <div className="col-lg-6">
            {/* Logo */}
            <div className="text-center mb-4">
              <img
                src={logo}
                alt="Star Micro Insurance"
                className="img-fluid"
                style={{ maxHeight: '80px', width: 'auto' }}
              />
            </div>

            {/* Tabs */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`why-choose-us__tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                >
                  <span className="fs-5 mb-1">
                    <i className={`${tab.icon} fs-5`}></i> {/* ✅ Render icon correctly */}
                  </span>
                  <span className="large fw-medium">
                    {tab.title.split(' ').slice(0, -1).join(' ')}
                    <br />
                    <span className="text-brand-primary">{tab.title.split(' ').pop()}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Content Card */}
            <div className="why-choose-us__content-card rounded-3 p-4">
              <div className="d-flex align-items-start gap-3 mb-3">
                <span className="fs-4">
                  <i className={`${activeTabData?.icon || 'bi bi-question'} fs-4`}></i> {/* ✅ Safe fallback */}
                </span>
                <h4 className="fw-bold">
                  {activeTabData?.title?.split(' ').slice(0, -1).join(' ') || 'Loading...'}
                  <br />
                  <span className="text-brand-primary">
                    {activeTabData?.title?.split(' ').pop() || ''}
                  </span>
                </h4>
              </div>
              <p className="mb-3 why-choose-us__text-muted">
                {activeTabData?.description || 'Select a tab to view details.'}
              </p>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;