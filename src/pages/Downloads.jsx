import React from "react";
import SEO from '../components/SEO';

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
];

const Downloads = () => (
  <div className="page-downloads">
    <SEO
      title="Downloads"
      description="Access important forms, policies, and documents."
    />
    <div className="container py-5">
      <h2 className="downloads-page__title text-center mb-4 fw-bold" style={{ marginTop: '90px' }}>Downloads</h2>
      <ul className="list-group">
        {downloads.map((file, i) => (
          <li
            key={i}
            className="downloads-page__item list-group-item d-flex align-items-center border rounded mb-3 shadow-sm"
          >
            <i className="fas fa-file-pdf downloads-page__icon me-3 text-danger fs-4"></i>
            <a
              href={file.path}
              target="_blank"
              rel="noopener noreferrer"
              className="downloads-page__link fw-semibold text-decoration-none"
            >
              {file.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Downloads;