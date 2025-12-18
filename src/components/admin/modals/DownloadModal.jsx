// src/components/admin/modals/DownloadModal.jsx
import React, { useState, useEffect, useRef } from "react";
import api from "../../../services/api";
import { getMediaUrl } from "../../../utils/urls";

const DownloadModal = ({ show, onClose, file, onSaved }) => {
  const [title, setTitle] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (show) {
      setTitle(file?.title || "");
      setPdfFile(null);
      setError("");
      setSuccess("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [show, file]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type !== "application/pdf") {
      alert("Only PDF files allowed.");
      return;
    }
    setPdfFile(selectedFile);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!file && !pdfFile) {
      setError("PDF file is required.");
      return;
    }

    const data = new FormData();
    data.append("title", title.trim());
    if (pdfFile) data.append("pdf", pdfFile);

    try {
      if (file) {
        await api.patch(`/download/${file.id}`, data);
      } else {
        await api.post("/download/upload", data);
      }

      setSuccess("Saved successfully!");
      onSaved();
      setTimeout(onClose, 1000);
    } catch (err) {
      setError(err.response?.data?.error || "Operation failed");
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {file ? "Edit PDF" : "Upload PDF"}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <div className="mb-3">
                <label className="form-label">Document Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">PDF File {file ? "(optional)" : "(required)"}</label>
                {file?.file_path && !pdfFile && (
                  <div className="mb-2">
                    <a
                      href={getMediaUrl(file.file_path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      View Current PDF
                    </a>
                  </div>
                )}
                <input
                  type="file"
                  className="form-control"
                  accept=".pdf"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  required={!file}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {file ? "Update" : "Upload"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;