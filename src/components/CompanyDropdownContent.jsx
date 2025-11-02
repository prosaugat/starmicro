// src/components/CompanyDropdownContent.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const CompanyDropdownContent = () => {
  const managementLinks = [
    { to: '/pagedetail/board-of-directors', label: 'Board of Directors' },
    { to: '/pagedetail/management-team', label: 'Management Team' },
    { to: '/pagedetail/department-head', label: 'Department Head' },
    { to: '/pagedetail/province-head', label: 'Province Head' },
  ];

  return (
    <div className="company-dropdown-content p-4 w-full max-w-[900px]">
      <div className="row g-3">
        {/* Left Column: About + Mission + CEO */}
        <div className="col-md-4">
          <h3 className="company-dropdown__heading">About Our Company</h3>
          <h4 className="company-dropdown__subheading mb-3">
            Empowering communities through trusted micro insurance.
          </h4>

          <div className="mb-3">
            <img
              src="https://starmicro.com/site/img/titlepic-1-1.png"
              alt="Star Micro Team"
              className="img-fluid rounded"
            />
          </div>

          <p className="text-muted small mb-3">
            Star Micro Insurance Company Ltd. is committed to providing accessible, affordable insurance solutions with trust and care across Nepal.
          </p>

          <Link to="/pagedetail/about-us" className="company-dropdown__btn">
            Learn More →
          </Link>
        </div>

        {/* Right Column: Structured Info Blocks */}
        <div className="col-md-8">
          <div className="row g-2">
            {/* Mission & Vision */}
            <div className="col-md-6">
              <div className="info-card">
                <div className="d-flex gap-2 align-items-start">
                  <img
                    src="https://starmicro.com/site/img/mission-icon.png"
                    alt="Mission"
                    width="24"
                    height="24"
                    className="flex-shrink-0"
                  />
                  <div>
                    <h5 className="company-dropdown__section-title">Our Mission</h5>
                    <p className="text-muted small mb-0">
                      To empower every stari with financial security through inclusive insurance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Branch Offices */}
            <div className="col-md-6">
              <div className="info-card">
                <div className="d-flex gap-2 align-items-start">
                  <img
                    src="https://starmicro.com/site/img/branch-icon.png"
                    alt="Branch"
                    width="24"
                    height="24"
                    className="flex-shrink-0"
                  />
                  <div>
                    <h5 className="company-dropdown__section-title">Branch Network</h5>
                    <p className="text-muted small mb-0">
                      40+ branches and growing across Nepal for your convenience.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Management */}
            <div className="col-md-6">
              <div className="info-card">
                <h5 className="company-dropdown__section-title mb-2">Management</h5>
                <ul className="list-unstyled small">
                  {managementLinks.map((item, i) => (
                    <li key={i} className="mb-1">
                      <Link
                        to={item.to}
                        className="text-muted hover:text-primary d-inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CEO Message */}
            <div className="col-md-6">
              <div className="info-card">
                <div className="d-flex gap-3">
                  <img
                    src="https://starmicro.com/site/img/ceo.jpg"
                    alt="CEO"
                    className="rounded flex-shrink-0"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h5 className="company-dropdown__section-title">Message from CEO</h5>
                    <p className="text-muted small mb-0">
                      “We believe insurance is a promise — not just a policy.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDropdownContent;