// src/pages/Downloads.jsx
import React from "react";


const downloads = [
  { name: "Annual Report 2080", path: "/files/annual-report.pdf" },
  { name: "Claim Form", path: "/files/claim-form.pdf" },
  { name: "Proposal Form", path: "/files/proposal-form.pdf" },
];

const Downloads = () => (
  <div className="downloads-page container py-5">
    <h2 className="downloads-page__title text-center mb-4 fw-bold">Downloads</h2>
    <ul className="list-group">
      {downloads.map((file, i) => (
        <li
          key={i}
          className="downloads-page__item list-group-item d-flex align-items-center border rounded mb-3 shadow-sm"
        >
          <i className="fas fa-file-pdf downloads-page__icon me-3"></i>
          <a
            href={file.path}
            target="_blank"
            rel="noopener noreferrer"
            className="downloads-page__link fw-semibold"
          >
            {file.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default Downloads;