// src/components/CompanyDropdownContent.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import ceomessage from '../../assets/images/management/ceomessage.jpg';
import prajuni from '../../assets/images/individuals/75.jpg';
import '../css/submenu.css';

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
              <h5 className="card-title fs-5 fw-bold mb-3">Organization</h5>
              <p className="card-text mb-3">
                Discover our company's vision, goals, and the motivation behind our establishment.
              </p>
              <Link
                to="/about"
                className="text-warning fw-bold d-inline-flex align-items-center"
                onClick={onLinkClick}
              >
                About us
                <svg width="16" height="16" className="ms-2" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </Link>

              <hr className="my-4" />

              <h5 className="card-title fs-5 fw-bold mt-3 mb-3">Branches</h5>
              <p className="card-text mb-3">
                20+ branches and growing across Nepal for your convenience.
              </p>
              <Link
                to="/branches"
                className="text-warning fw-bold d-inline-flex align-items-center"
                onClick={onLinkClick}
              >
                View Branches
                <svg width="16" height="16" className="ms-2" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </Link>
            </div>
          </div>

         <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="card-title fs-5 fw-bold mb-3">Management</h5>
              <ul className="list-unstyled mb-0">
                {managementLinks.map((item, i) => (
                  <li key={i} className="mb-2">
                    <Link
                      to={item.to}
                      className="text-dark d-inline-flex link-hover-gold align-items-center"
                      onClick={onLinkClick}
                    >
                      {item.label}
                      <svg width="14" height="14" className="ms-2" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                      </svg>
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
               <div className="position-relative mb-3" style={{ paddingTop: '50%' }}>
                <img
                  src={prajuni}
                  alt="Chairperson"
                  className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover rounded-2"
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
               <div className="position-relative mb-3" style={{ paddingTop: '50%' }}>
                <img
                  src={ceomessage}
                  alt="CEO"
                  className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover rounded-2"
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