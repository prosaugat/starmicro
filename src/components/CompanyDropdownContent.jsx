// src/components/CompanyDropdownContent.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ceomessage from '../assets/images/management/ceomessage.jpg';
// import logo from '../assets/images/logo.png';
import prajuni from '../assets/images/75.jpg';

const CompanyDropdownContent = ({ onLinkClick }) => { // 👈 Accept prop
  const navigate = useNavigate();

  const managementLinks = [
    { to: '/pagedetail/board-of-directors', label: 'Board of Directors' },
    { to: '/pagedetail/management-team', label: 'Management Team' },
    { to: '/pagedetail/department-head', label: 'Department Head' },
  ];

  return (
    <div className="company-dropdown-content p-4 w-full max-w-[1200px]" >
      <div className="row g-3">

        {/* COLUMN 1: Logo + Vision & Mission */}
        <div className="col-md-3 d-flex flex-column gap-3" >
          <div className="d-flex align-items-center">
            {/* <img
              src={logo}
              alt="Star Micro Insurance"
              className="img-fluid rounded"
              height="60"
            /> */}
          </div>

          <div className="card flex-grow-1 d-flex flex-column justify-content-between">
            <div>
              <h5 className="card-title text-black">Our Vision & Mission</h5>
              <div className="mt-2">
                <strong className='text-black'>Vision:</strong>
                <p className="text-muted small mb-2">
                  To become a trusted partner in protecting lives and properties by ensuring insurance accessibility to every citizen across Nepal.
                </p>
              </div>
              <div>
                <strong className='text-black'>Mission:</strong>
                <p className="text-muted small mb-2">
                  To provide affordable, simple, and accessible micro insurance services to all — especially low-income groups and marginalized communities — ensuring a secure and sustainable future for every individual.
                </p>
              </div>
            </div>
            <Link
              to="/pagedetail/mission-vision"
              className="btn btn-link p-0 text-start text-accent" // Use utility class for link style
              onClick={onLinkClick} // 👈 Close dropdown when clicked
            >
              Learn More →
            </Link>
          </div>
        </div>

        {/* COLUMN 2: Branch Network + Management */}
        <div className="col-md-3 d-flex flex-column gap-3">
          <div className="card mb-3" >
            <div className="card-body">
              <h5 className="card-title">Branches</h5>
              <p className="card-text">
                40+ branches and growing across Nepal for your convenience.
              </p>
              <Link
                to="/branches"
                className="btn btn-primary"
                onClick={onLinkClick} // 👈 Close dropdown when clicked
              >
                View Branches →
              </Link>
            </div>
          </div>
          <div className="card card-body" >
            <h5 className="card-title">Management</h5>
            <ul className="list-unstyled small">
              {managementLinks.map((item, i) => (
                <li key={i} className="mb-1">
                  <Link
                    to={item.to}
                    className="text-muted d-inline-block link-hover-gold" // Use utility class for hover effect
                    onClick={onLinkClick} // 👈 Close dropdown when clicked
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* COLUMN 3: Message from Chairperson */}
        <div className="col-md-3">
          <div className="h-100 d-flex flex-column">
            <div className="card mb-3">
              <img src={prajuni} className="card-img-top" alt="Chairperson" />
              <div className="card-body">
                <h5 className="card-title">Message from Chairperson</h5>
                <p className="card-text text-muted mb-0 line-clamp-3">
                  At Star Micro Insurance, our commitment is simple — we try to create a safer and more secure future for everyone we serve. Our journey began with a clear and important purpose — to bring insurance to every corner of Nepal....
                </p>
                <div className="mt-2">
                  <Link
                    to="/chairperson-message"
                    className="btn btn-link p-0 text-muted small link-hover-gold"
                    onClick={onLinkClick} // Close dropdown when clicked
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 4: Message from CEO */}
        <div className="col-md-3">
          <div className=" h-100 d-flex flex-column">
            <div className="card mb-3">
              <img src={ceomessage} alt="CEO" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">Message from CEO</h5>
                <p className="card-text text-muted mb-0 line-clamp-3">
                  At Star Micro Insurance, our vision is clear and purposeful: to make essential insurance accessible and affordable for every individual in Nepal, regardless of economic standing. Since our foundation, we have remained committed to empowering those who have long been underserved...
                </p>
                <div className="mt-2">
                  <Link
                    to="/ceo-message"
                    className="btn btn-link p-0 text-muted small link-hover-gold"
                    onClick={onLinkClick} // Close dropdown when clicked
                  >
                    Read More →
                  </Link>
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