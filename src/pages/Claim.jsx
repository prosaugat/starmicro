// src/pages/Claim.jsx

import ClaimForm from "../components/ClaimForm";
import { FaExclamationTriangle, FaShieldAlt, FaClock, FaCar, FaCamera, FaFileAlt } from "react-icons/fa";

const Claim = () => {
  return (
    <div className="container py-md" style={{ marginTop: '90px' }}>
      <div className="row g-4">
        {/* Left Sidebar - Claim Guidelines */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-md">
          {/* Main Notice Banner */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-gradient py-3" 
                 style={{ 
                   background: 'linear-gradient(135deg, #1a3a6c, #2c5282)',
                   borderRadius: '0.5rem 0.5rem 0 0'
                 }}>
              <div className="d-flex align-items-center">
                <FaShieldAlt className="me-md" size={24} />
                <h3 className="fw-bold mb-0 fs-h3">Important Notice</h3>
              </div>
            </div>
            <div className="card-body p-md">
              <p className="text-muted mb-md fs-body">
                Please follow these guidelines to ensure smooth claim processing:
              </p>
              
              {/* Guidelines List */}
              <div className="list-group list-group-flush">
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-primary-light rounded-circle p-2 me-md">
                      <FaClock className="text-primary" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Timely Reporting</h6>
                      <p className="mb-0 text-muted fs-small">Claims must be intimated at the earliest possible time</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-success-light rounded-circle p-2 me-md">
                      <FaCar className="text-success" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Motor Claims</h6>
                      <p className="mb-0 text-muted fs-small">Accidental Motor Claims shall be reported within 90 days</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-warning-light rounded-circle p-2 me-md">
                      <FaExclamationTriangle className="text-warning" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Pre-Inspection</h6>
                      <p className="mb-0 text-muted fs-small">Repairs must not commence before surveyor inspection</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-info-light rounded-circle p-2 me-md">
                      <FaFileAlt className="text-info" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Documentation</h6>
                      <p className="mb-0 text-muted fs-small">Police report required for major accidents</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-danger-light rounded-circle p-2 me-md">
                      <FaCamera className="text-danger" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Evidence</h6>
                      <p className="mb-0 text-muted fs-small">Clear photographic evidence is mandatory</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-secondary-light rounded-circle p-2 me-md">
                      <FaShieldAlt className="text-secondary" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-sm fs-h4">Policy Validity</h6>
                      <p className="mb-0 text-muted fs-small">Policy must be valid at time of loss</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Tips Card */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-md">
              <h5 className="fw-bold mb-md fs-h3">
                <FaExclamationTriangle className="me-md text-warning" />
                Quick Tips
              </h5>
              <div className="alert alert-info-light border-start border-info border-4">
                <small className="text-muted fs-small">
                  Keep all original documents ready and ensure all information provided is accurate to avoid claim rejection.
                </small>
              </div>
              <button className="btn btn-outline-warning text-black w-100 mt-md fs-body py-2">
                Download Claim Guidelines PDF
              </button>
            </div>
          </div>
        </div>
        
        {/* Right Side - Claim Form */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-3 border-bottom">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h2 className="fw-bold mb-1 fs-h2">File Your Claim</h2>
                  <p className="text-muted mb-0 fs-body">
                    Fill out the form below to initiate your claim process
                  </p>
                </div>
                <div className="badge bg-success-subtle text-success px-3 py-2 fs-small">
                  <strong>24/7 Support Available</strong>
                </div>
              </div>
            </div>
            <div className="card-body p-md">
              <ClaimForm />
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="card border-0 shadow-sm mt-md">
            <div className="card-body p-md">
              <h5 className="fw-bold mb-md fs-h3">Claim Process Overview</h5>
              <div className="row g-3">
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-primary-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-md" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-primary">1</span>
                  </div>
                  <p className="mb-0 fw-semibold fs-body">Submit Claim</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-md" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">2</span>
                  </div>
                  <p className="mb-0 text-muted fs-body">Document Review</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-md" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">3</span>
                  </div>
                  <p className="mb-0 text-muted fs-body">Surveyor Visit</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-md" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">4</span>
                  </div>
                  <p className="mb-0 text-muted fs-body">Settlement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Claim;