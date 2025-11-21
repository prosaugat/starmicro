// src/components/CompanyDropdownContent.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import ceomessage from '../assets/images/management/ceomessage.jpg';
import prajuni from '../assets/images/75.jpg';
import './css/submenu.css'

const CompanyDropdownContent = ({ onLinkClick }) => {
  const managementLinks = [
    { to: '/pagedetail/board-of-directors', label: 'Board of Directors' },
    { to: '/pagedetail/management-team', label: 'Management Team' },
    { to: '/pagedetail/department-head', label: 'Department Head' },
  ];

  return (
    <div className="company-dropdown-content  w-100" >
      <div className="row g-4">
        {/* COLUMN 1: Organization, Branches & Management */}
        <div className="col-md-4 d-flex flex-column gap-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="card-title fs-h4 mb-2">Organization</h5>
              <p className="card-text fs-body mb-2">
                Discover our company’s vision, goals, and the motivation behind our establishment.
                <br />
                <Link
                  to="/pagedetail/mission-vision"
                  className="link-hover-gold fs-small d-inline-block"
                  onClick={onLinkClick}
                >
                  About us →
                </Link>
              </p>
              <hr class="hr-small" />
              <h5 className="card-title fs-h4 mt-3 mb-2">Branches</h5>
              <p className="card-text fs-body mb-2">
                40+ branches and growing across Nepal for your convenience.
                <br />
                <Link
                  to="/branches"
                  className="link-hover-gold fs-small d-inline-block"
                  onClick={onLinkClick}
                >
                  View Branches →
                </Link>
              </p>

            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="card-title fs-h2 mb-3">Management</h5>
              <ul className="list-unstyled fs-small">
                {managementLinks.map((item, i) => (
                  <li key={i} className="mb-1">
                    <Link
                      to={item.to}
                      className="text-muted link-hover-gold d-inline-block"
                      onClick={onLinkClick}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* COLUMN 2: Chairperson */}
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="me-3" style={{ width: 'auto', height: '200px', overflow: 'hidden' }}>
                <img
                  src={prajuni}
                  alt="Chairperson"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
              <div className="d-flex align-items-center mb-3">
                <div>
                  <h5 className="card-title fs-h2 mb-0">Mrs. Prajuni Shrestha</h5>
                  <span className="badge bg-warning text-dark fs-small px-2 py-1">CHAIRPERSON</span>
                </div>
              </div>
              <blockquote className="fst-italic text-muted mb-0">
                "At Star Micro Insurance, our commitment is simple — we try to create a safer and more secure future for everyone we serve. Our journey began with a clear and important purpose — to bring insurance to every corner of Nepal...."
              </blockquote>
              <div className="mt-3">
                <Link
                  to="/chairperson-message"
                  className="link-hover-gold fs-small d-inline-block"
                  onClick={onLinkClick}
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 3: CEO */}
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="me-3" style={{ width: 'auto', height: '200px', overflow: 'hidden' }}>
                <img
                  src={ceomessage}
                  alt="CEO"
                  className="w-100 h-100 "
                />
              </div>
              <div className="d-flex align-items-center mb-3">

                <div>
                  <h5 className="card-title fs-h2 mb-0">Mr. Bishwo Ram Timila</h5>
                  <span className="badge bg-warning text-dark fs-small px-2 py-1">Chief Executive Officer</span>
                </div>
              </div>
              <blockquote className="fst-italic text-muted mb-0">
                "At Star Micro Insurance, our vision is simple yet powerful—making essential insurance accessible and affordable for every individual in Nepal. Our mission is to ensure that every client feels protected, valued, and confident about their future."
              </blockquote>
              <div className="mt-3">
                <Link
                  to="/ceo-message"
                  className="link-hover-gold fs-small d-inline-block"
                  onClick={onLinkClick}
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDropdownContent;