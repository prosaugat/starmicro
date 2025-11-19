// src/pages/Claim.jsx
import ClaimForm from "../components/ClaimForm";
import { FaExclamationTriangle, FaShieldAlt, FaClock, FaCar, FaCamera, FaFileAlt } from "react-icons/fa";

const Claim = () => {
  return (
    <div className="container py-5 px-3" style={{ marginTop: '90px' }}>
      <div className="row g-4">
        {/* Left Sidebar - Claim Guidelines */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          {/* Main Notice Banner */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-gradient text-white py-4" 
                 style={{ 
                   background: 'linear-gradient(135deg, #1a3a6c, #2c5282)',
                   borderRadius: '0.5rem 0.5rem 0 0'
                 }}>
              <div className="d-flex align-items-center">
                <FaShieldAlt className="me-3" size={28} />
                <h3 className="fw-bold mb-0">Important Notice</h3>
              </div>
            </div>
            <div className="card-body p-4">
              <p className="text-muted mb-4">
                Please follow these guidelines to ensure smooth claim processing:
              </p>
              
              {/* Guidelines List */}
              <div className="list-group list-group-flush">
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-primary-light rounded-circle p-2 me-3">
                      <FaClock className="text-primary" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Timely Reporting</h6>
                      <p className="mb-0 text-muted small">Claims must be intimated at the earliest possible time</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-success-light rounded-circle p-2 me-3">
                      <FaCar className="text-success" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Motor Claims</h6>
                      <p className="mb-0 text-muted small">Accidental Motor Claims shall be reported within 90 days</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-warning-light rounded-circle p-2 me-3">
                      <FaExclamationTriangle className="text-warning" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Pre-Inspection</h6>
                      <p className="mb-0 text-muted small">Repairs must not commence before surveyor inspection</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-info-light rounded-circle p-2 me-3">
                      <FaFileAlt className="text-info" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Documentation</h6>
                      <p className="mb-0 text-muted small">Police report required for major accidents</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-danger-light rounded-circle p-2 me-3">
                      <FaCamera className="text-danger" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Evidence</h6>
                      <p className="mb-0 text-muted small">Clear photographic evidence is mandatory</p>
                    </div>
                  </div>
                </div>
                
                <div className="list-group-item border-0 px-0 py-3">
                  <div className="d-flex align-items-start">
                    <div className="bg-secondary-light rounded-circle p-2 me-3">
                      <FaShieldAlt className="text-secondary" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Policy Validity</h6>
                      <p className="mb-0 text-muted small">Policy must be valid at time of loss</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Tips Card */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">
                <FaExclamationTriangle className="me-2 text-warning" />
                Quick Tips
              </h5>
              <div className="alert alert-info-light border-start border-info border-4">
                <small className="text-muted">
                  Keep all original documents ready and ensure all information provided is accurate to avoid claim rejection.
                </small>
              </div>
              <button className="btn btn-outline-primary w-100 mt-2">
                Download Claim Guidelines PDF
              </button>
            </div>
          </div>
        </div>
        
        {/* Right Side - Claim Form */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white py-4 border-bottom">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h2 className="fw-bold mb-1">File Your Claim</h2>
                  <p className="text-muted mb-0">
                    Fill out the form below to initiate your claim process
                  </p>
                </div>
                <div className="badge bg-success-subtle text-success px-3 py-2">
                  <strong>24/7 Support Available</strong>
                </div>
              </div>
            </div>
            <div className="card-body p-4">
              <ClaimForm />
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="card border-0 shadow-sm mt-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Claim Process Overview</h5>
              <div className="row g-3">
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-primary-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-primary">1</span>
                  </div>
                  <p className="mb-0 fw-semibold">Submit Claim</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">2</span>
                  </div>
                  <p className="mb-0 text-muted">Document Review</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">3</span>
                  </div>
                  <p className="mb-0 text-muted">Surveyor Visit</p>
                </div>
                <div className="col-md-3 col-6 text-center">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2" 
                       style={{width: '60px', height: '60px'}}>
                    <span className="h4 mb-0 text-muted">4</span>
                  </div>
                  <p className="mb-0 text-muted">Settlement</p>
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