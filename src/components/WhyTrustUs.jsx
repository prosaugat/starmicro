// src/components/WhyTrustUs.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const WhyTrustUs = () => {
  const [activeTab, setActiveTab] = useState('personalized-coverage');

  const tabs = [
    {
      id: 'personalized-coverage',
      icon: '☂️',
      title: 'Personalized Coverage',
      description: 'At Star Micro Insurance, we offer tailored insurance plans...',
      link: '/whypeoplechooseus/personalized-coverage',
    },
    {
      id: 'affordable-premiums',
      icon: '💰',
      title: 'Affordable Premiums',
      description: 'We believe quality protection should be accessible to everyone...',
      link: '/whypeoplechooseus/affordable-premiums',
    },
    {
      id: 'transparent-policies',
      icon: '📄',
      title: 'Transparent Policies',
      description: 'Transparency is the foundation of our service...',
      link: '/whypeoplechooseus/transparent-policies',
    },
    {
      id: 'quick-and-easy-claims',
      icon: '✅',
      title: 'Quick and Easy Claims',
      description: 'Our streamlined claims process ensures fast settlements...',
      link: '/whypeoplechooseus/quick-and-easy-claims',
    },
    {
      id: 'trusted-experience',
      icon: '🏆',
      title: 'Trusted Experience',
      description: 'With years of experience in the insurance sector...',
      link: '/whypeoplechooseus/trusted-experience',
    },
    {
      id: 'reliable-support',
      icon: '📞',
      title: 'Reliable Support',
      description: 'We offer 24/7 customer service...',
      link: '/whypeoplechooseus/reliable-support',
    },
  ];

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="why-trust-us py-5 py-md-6 position-relative overflow-hidden">
      <div className="container position-relative">
        <div className="row align-items-center g-4 g-md-5">
          <div className="col-lg-6">
            <div className="d-flex flex-column flex-md-row gap-4">
              <div>
                <h3 className="why-trust-us__heading">
                  <span className="d-block">Why People Trust Us:</span>
                  <span className="d-block mt-1 why-trust-us__accent">
                    Tailored Protection, Transparent Policies, Unmatched Care.
                  </span>
                </h3>
                <p className="mt-3 why-trust-us__text">
                  Choose Star Micro Insurance for personalized coverage...
                </p>
              </div>
              <div className="d-none d-md-block">
                <img
                  src="https://nepalmicro.com/site/img/titlepic-1-1.png"
                  alt="Why Trust Us"
                  className="rounded shadow-sm why-trust-us__image"
                />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`why-trust-us__tab-btn ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                >
                  <span className="fs-5 mb-1">{tab.icon}</span>
                  <span className="small fw-medium">
                    {tab.title.split(' ').slice(0, -1).join(' ')}
                    <br />
                    <span className="why-trust-us__highlight">{tab.title.split(' ').pop()}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="why-trust-us__content-card rounded-3 p-4">
              <div className="d-flex align-items-start gap-3 mb-3">
                <span className="fs-4">{activeTabData.icon}</span>
                <h4 className="fw-bold">
                  {activeTabData.title.split(' ').slice(0, -1).join(' ')}
                  <br />
                  <span className="why-trust-us__highlight">{activeTabData.title.split(' ').pop()}</span>
                </h4>
              </div>
              <p className="mb-3 why-trust-us__text-muted">
                {activeTabData.description}
              </p>
              <a
                href={activeTabData.link}
                className="why-trust-us__learn-more-btn"
              >
                Learn More <i className="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustUs;