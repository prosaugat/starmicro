// src/components/DownloadManager.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import api from "../../../services/api";

const DownloadManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [message, setMessage] = useState("");

  const fileInputRef = useRef(null);

  // Fetch file list
  const fetchFiles = async () => {
    try {
      const res = await api.get("/download/list");
      setFiles(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title.trim() || !pdfFile) {
      setMessage("Title and PDF are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("pdf", pdfFile);

    setUploading(true);
    setMessage("");

    try {
      await api.post("/download/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setMessage("PDF uploaded successfully!");
      setTitle("");
      setPdfFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchFiles(); // Refresh list
    } catch (err) {
      setMessage(err.response?.data?.error || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type !== "application/pdf") {
      alert("Only PDF files allowed");
      e.target.value = "";
      return;
    }
    setPdfFile(file);
  };

  return (
    <div className="container mt-4">
      <h3>Downloadable PDFs</h3>

      {/* Upload Form */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>Upload New PDF</h5>
          <form onSubmit={handleUpload}>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Document Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="file"
              className="form-control mb-2"
              accept=".pdf"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Upload PDF"}
            </button>
            {message && <div className="mt-2">{message}</div>}
          </form>
        </div>
      </div>

      {/* File List */}
      <h5>Available Downloads</h5>
      {loading ? (
        <p>Loading...</p>
      ) : files.length === 0 ? (
        <p>No PDFs uploaded yet.</p>
      ) : (
        <div className="row">
          {files.map((file) => (
            <div key={file.id} className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h6>{file.title}</h6>
                  <small className="text-muted">
                    {new Date(file.created_at).toLocaleDateString()}
                  </small>
                  <br />
                  <a
                    href={`http://localhost:5000${file.file_path}`}
                    className="btn btn-outline-primary btn-sm mt-2"
                    download
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DownloadManager;