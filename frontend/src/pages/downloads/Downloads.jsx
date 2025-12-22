// src/pages/Downloads.jsx
import React, { useState, useEffect } from "react";
import './downloads.css';
import { getMediaUrl } from "../../utils/urls";

const Downloads = () => {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        const response = await fetch("/api/download");
        if (!response.ok) {
          throw new Error("Failed to fetch download list");
        }
        const data = await response.json();
        setDownloads(data);
      } catch (err) {
        console.error("Error fetching downloads:", err);
        setError("Unable to load download list. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDownloads();
  }, []);

  const filteredDownloads = downloads.filter(file =>
    file.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="page-downloads">
        <div className="container py-md" style={{ marginTop: '90px' }}>
          <h2 className="text-center mb-md fs-h2">Downloads</h2>
          <p className="text-center">Loading files...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-downloads">
        <div className="container py-md" style={{ marginTop: '90px' }}>
          <h2 className="text-center mb-md fs-h2">Downloads</h2>
          <div className="alert alert-danger text-center">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-downloads">
      <div className="container py-md" style={{ marginTop: '90px' }}>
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
            filteredDownloads.map((file) => (
              <div
                key={file.id}
                className="download-item d-flex align-items-center justify-content-between p-md mb-md border-bottom border-light position-relative"
              >
                <div className="d-flex align-items-center">
                  <div className="me-md">
                    {/* Optional: Add PDF icon here if available */}
                  </div>
                  <div>
                    <h5 className="mb-sm fw-semibold fs-h4">{file.title}</h5>
                    <span className="badge bg-light text-dark fs-small">PDF</span>
                  </div>
                </div>
                <a
                  href={getMediaUrl(file.file_path)}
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