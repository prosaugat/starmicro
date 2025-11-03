// src/components/CompanyDropdownContent.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ceomessage from '../assets/images/management/ceomessage.jpg';
import logo from '../assets/images/logo.png';

const CompanyDropdownContent = () => {
  const managementLinks = [
    { to: '/pagedetail/board-of-directors', label: 'Board of Directors' },
    { to: '/pagedetail/management-team', label: 'Management Team' },
    { to: '/pagedetail/department-head', label: 'Department Head' },
  ];

  const [expandedCEO, setExpandedCEO] = useState(false);
  const [expandedChairperson, setExpandedChairperson] = useState(false);

  return (
    <div className="company-dropdown-content p-4 w-full max-w-[1200px]"> {/* Increased max-width */}
      <div className="row g-3">
        {/* Left Column: About Our Company */}
        <div className="col-md-3 d-flex flex-column" style={{ minHeight: '500px' }}>
          <div className="flex-grow-1">
            <h3 className="company-dropdown__heading">About Our Company</h3>
            <h4 className="company-dropdown__subheading mb-3">
              Empowering communities through trusted micro insurance.
            </h4>

            <div className="mb-3">
              <img
                src={logo}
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
        </div>

        {/* Left Middle Column: Vision, Mission, Goal */}
        <div className="col-md-3">
          <div className="d-flex flex-column gap-3">
            {/* Vision */}
            <div className="info-card">
              <div className="d-flex gap-2 align-items-start">

                <div>
                  <h5 className="company-dropdown__section-title">Our Vision</h5>
                  <p className="text-muted small mb-0">
                    To become a trusted partner in protecting lives and properties by ensuring insurance accessibility to every citizen across Nepal.                  </p>
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="info-card">
              <div className="d-flex gap-2 align-items-start">

                <div>
                  <h5 className="company-dropdown__section-title">Our Mission</h5>
                  <p className="text-muted small mb-0">
                    To provide affordable, simple, and accessible micro insurance services to all. Especially low-income groups and marginalized communities, ensuring a secure and sustainable future for every individual.                  </p>
                </div>
              </div>
            </div>


          </div>
        </div>

        {/* Right Middle Column: Management, Branch */}
        <div className="col-md-3">
          <div className="d-flex flex-column gap-3">
            {/* Branch Network */}
            <div className="info-card">
              <div className="d-flex gap-2 align-items-start">
                <div>
                  <h5 className="company-dropdown__section-title">Branch Network</h5>
                  <p className="text-muted small mb-0">
                    40+ branches and growing across Nepal for your convenience.
                  </p>
                  <Link to="/pagedetail/about-us" className="company-dropdown__btn">
                    View Branches →
                  </Link>
                </div>
              </div>
            </div>
            {/* Management */}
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
        </div>

        {/* Right Column: CEO & Chairperson Messages */}
        <div className="col-md-3">
          <div className="d-flex flex-column gap-3">
            {/* Chairperson Message */}
            <div className="info-card">
              <div className="d-flex gap-3">
                <img
                  src={ceomessage}
                  alt="Chairperson"
                  className="rounded flex-shrink-0"
                  width="80"
                  height="80"
                  style={{ objectFit: 'cover' }}
                />
                <div>
                  <h5 className="company-dropdown__section-title">Message from Chairperson</h5>
                  <h6 className="text-dark mb-1">A Safer Future for Every Nepali</h6>
                  <p className={`text-muted small mb-0 ${expandedChairperson ? '' : 'line-clamp-3'}`}>
                    At Star Micro Insurance, our commitment is simple — we try to create a safer and more secure future for everyone we serve. Our journey began with a clear and important purpose — to bring insurance to every corner of Nepal...
                  </p>
                  <button
                    onClick={() => setExpandedChairperson(!expandedChairperson)}
                    className="btn btn-link p-0 text-muted small mt-2"
                  >
                    {expandedChairperson ? 'Read Less' : 'Read More →'}
                  </button>
                </div>
              </div>
            </div>
            {/* CEO Message */}
            <div className="info-card">
              <div className="d-flex gap-3">
                <img
                  src={ceomessage}
                  alt="CEO"
                  className="rounded flex-shrink-0"
                  width="80"
                  height="80"
                  style={{ objectFit: 'cover' }}
                />
                <div>
                  <h5 className="company-dropdown__section-title">Message from CEO</h5>
                  <p className={`text-muted small mb-0 ${expandedCEO ? '' : 'line-clamp-3'}`}>
                    At Star Micro Insurance, our vision is clear and purposeful: to make essential insurance accessible and affordable for every individual in Nepal, regardless of economic standing. Since our foundation, we have remained committed to empowering those who have long been underserved...
                  </p>
                  <button
                    onClick={() => setExpandedCEO(!expandedCEO)}
                    className="btn btn-link p-0 text-muted small mt-2"
                  >
                    {expandedCEO ? 'Read Less' : 'Read More →'}
                  </button>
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