// src/pages/Downloads.jsx

import React, { useState } from "react";
import '../styles/pages/download.css'

const downloads = [
  { 
    name: "Annual Financial Statement - FY 2079-80", 
    path: "/downloads/Annual Financial Statement - FY 2079-80.pdf" 
  },
  { 
    name: "Annual Financial Statement - FY 2080-81", 
    path: "/downloads/Annual Financial Statement - FY 2080-81.pdf" 
  },  
  { 
    name: "2nd Quarterly Report - FY 2080-81", 
    path: "/downloads/2ndQuarterlyReport80-81.pdf" 
  },
  { 
    name: "3rd Quarterly Report - FY 2080-81", 
    path: "/downloads/3rdQuarterlyReport80-81.pdf" 
  },
  { 
    name: "4th Quarterly Report - FY 2080-81", 
    path: "/downloads/4thQuarterlyReport80-81.pdf" 
  },
  { 
    name: "1st Quarterly Financial Report - FY 2081-82", 
    path: "/downloads/Website - 1st Quarter Financial Report FY 2081-82.pdf" 
  },
  { 
    name: "2nd Quarterly Financial Report - FY 2081-82", 
    path: "/downloads/2ndQuarterFinancialReportFY2081-82.pdf" 
  },
  { 
    name: "3rd Quarterly Financial Report - FY 2081-82", 
    path: "/downloads/3rdQuarterFinancialReportFY2081-82.pdf" 
  },
  { 
    name: "4th Quarterly Financial Report - FY 2081-82", 
    path: "/downloads/4thQuarterFinancialReportFY2081-82.pdf" 
  },
  {
    name: "Burglary Proposal KYC Form SMIC",
    path: "/downloads/BurgleryProposalKYCFormSMIC.pdf" // 👈 Fixed typo: "Burglery" → "Burglary"
  },
  {
    name: "Accident Micro Proposal KYC Form SMIC",
    path: "/downloads/AccidentMicroProposalKYCFormSMIC.pdf"
  },
  {
    name: "MC Proposal with KYC SMIC",
    path: "/downloads/MCProposalwithKYCSMIC.pdf"
  },
  {
    name: "Ghar Proposal with KYC Form SMIC",
    path: "/downloads/GharProposalwithKYCFormSMIC.pdf"
  },
  {
    name: "CV Proposal with KYC SMIC",
    path: "/downloads/CVProposalwithKYCSMIC.pdf"
  },
  {
    name: "Property Proposal with KYC Form SMIC",
    path: "/downloads/PropertyProposalwithKYCFormSMIC.pdf"
  },
  {
    name: "PC Proposal with KYC Star",
    path: "/downloads/PCProposalwithKYCStar.pdf"
  }
];

const Downloads = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDownloads = downloads.filter(file => 
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-downloads">
      
      <div className="container py-md" style={{marginTop:'90px'}}>
        <h2 className="text-center mb-md fs-h2">Downloads</h2>
        
        {/* Search Bar */}
        <div className="mb-md">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <i className="fas fa-search text-muted"></i>
            </span>
            <input 
              type="text" 
              className="form-control border-start-0 fs-body" 
              placeholder="Search titles or keywords" 
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Download List */}
        <div className="download-list">
          {filteredDownloads.length > 0 ? (
            filteredDownloads.map((file, i) => (
              <div 
                key={i} 
                className="download-item d-flex align-items-center justify-content-between p-md mb-md border-bottom border-light position-relative"
              >
                <div className="d-flex align-items-center">
                  <div className="me-md">
                  </div>
                  <div>
                    <h5 className="mb-sm fw-semibold fs-h4">{file.name}</h5>
                    <span className="badge bg-light text-dark fs-small">PDF</span>
                  </div>
                </div>
                <a 
                  href={file.path} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline-orange d-flex align-items-center fs-body py-2 px-3"
                >
                  <i className="fas fa-eye me-md"></i>
                  View File
                </a>
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <i className="fas fa-search fs-1 text-muted mb-3"></i>
              <h5 className="text-muted">No files found</h5>
              <p className="text-muted">Try adjusting your search query</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Downloads;