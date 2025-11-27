import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/sitemap.css'

const SiteMap = () => {
  return (
    <div className="sitemap-container  py-5">

      <h1 className="sitemap-title">Sitemap</h1>

      <div className="row g-4">

        {/* ABOUT */}
        <div className="col-md-6">
          <div className="sitemap-card p-4">
            <h3 className="sitemap-heading">About Us</h3>
            <ul className="sitemap-list">
              <li><Link to="/about">Company Overview</Link></li>
              <li><Link to="/pagedetail/board-of-directors">Board of Directors</Link></li>
              <li><Link to="/pagedetail/management-team">Management Team</Link></li>
              <li><Link to="/pagedetail/department-head">Department Heads</Link></li>
              <li><Link to="/ceo-message">CEO Message</Link></li>
              <li><Link to="/chairperson-message">Chairperson Message</Link></li>
            </ul>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="col-md-6">
          <div className="sitemap-card p-4">
            <h3 className="sitemap-heading">Products</h3>
            <h5 className="sub-head">Personal Micro Insurance</h5>
            <ul className="sitemap-list">
              <li><Link to="/products/motor-insurance">Motor Micro Insurance</Link></li>
              <li><Link to="/products/property-insurance">Property Micro Insurance</Link></li>
              <li><Link to="/products/burglary-insurance">Burglary Insurance</Link></li>
              <li><Link to="/products/accident-insurance">Personal Accident Insurance</Link></li>
            </ul>
          </div>
        </div>

        {/* CLAIM */}
        <div className="col-md-6">
          <div className="sitemap-card p-4">
            <h3 className="sitemap-heading">Claims</h3>
            <ul className="sitemap-list">
              <li><Link to="/claim">How to File a Claim</Link></li>
              <li><Link to="/claim-documents">Required Documents</Link></li>
              <li><Link to="/faq">Claim FAQs</Link></li>
            </ul>
          </div>
        </div>

        {/* RESOURCES */}
        <div className="col-md-6">
          <div className="sitemap-card p-4">
            <h3 className="sitemap-heading">Customer Resources</h3>
            <ul className="sitemap-list">
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/downloads">Downloads</Link></li>
              <li><Link to="/premium-calculator">Premium Calculator</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
            </ul>
          </div>
        </div>

        {/* BRANCHES */}
        <div className="col-md-6">
          <div className="sitemap-card p-4">
            <h3 className="sitemap-heading">Branch Network</h3>
            <ul className="sitemap-list">
              <li><Link to="/branches">All Branches</Link></li>
              <li><Link to="/team">Team</Link></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SiteMap;
