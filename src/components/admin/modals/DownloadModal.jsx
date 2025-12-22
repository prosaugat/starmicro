import React, { useState, useEffect, useRef } from "react";
import api from "../../../services/api";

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
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-file-earmark-pdf me-2 text-primary"></i>
              {file ? "Edit PDF" : "Upload PDF"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {success}
                </div>
              )}

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  <i className="bi bi-card-heading me-1"></i> Document Title *
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter document title"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  <i className="bi bi-file-earmark-pdf me-1"></i> PDF File{" "}
                  {file ? "(optional)" : "(required)"}
                </label>
                {file?.file_path && !pdfFile && (
                  <div className="mb-3">
                    <a
                      href={`http://localhost:3001${file.file_path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary"
                    >
                      <i className="bi bi-eye me-1"></i> View Current PDF
                    </a>
                    <small className="text-muted d-block mt-1">
                      <i className="bi bi-info-circle me-1"></i>
                      Current file will be replaced if you upload a new one
                    </small>
                  </div>
                )}
                <div className="input-group">
                  <input
                    type="file"
                    className="form-control"
                    accept=".pdf"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    required={!file}
                  />
                  <span className="input-group-text">
                    <i className="bi bi-paperclip"></i>
                  </span>
                </div>
                <small className="text-muted">
                  <i className="bi bi-info-circle me-1"></i>
                  Maximum file size: 10MB • PDF format only
                </small>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                <i className="bi bi-x-circle me-1"></i> Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {file ? (
                  <>
                    <i className="bi bi-check-circle me-1"></i> Update
                  </>
                ) : (
                  <>
                    <i className="bi bi-upload me-1"></i> Upload
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;
