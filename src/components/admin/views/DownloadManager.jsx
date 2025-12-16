// src/components/DownloadManager.jsx
import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import DownloadModal from "../modals/DownloadModal";

const DownloadManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFile, setEditingFile] = useState(null);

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

  const handleAdd = () => {
    setEditingFile(null);
    setShowModal(true);
  };

  const handleEdit = (file) => {
    setEditingFile(file);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this file?")) return;
    try {
      await api.delete(`/download/${id}`);
      fetchFiles();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Downloadable PDFs</h3>
        <button className="btn btn-primary" onClick={handleAdd}>
          + Upload New PDF
        </button>
      </div>

      {/* File List */}
      {loading ? (
        <p>Loading...</p>
      ) : files.length === 0 ? (
        <p>No PDFs uploaded yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>File</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file.id}>
                  <td>{file.title}</td>
                  <td>{new Date(file.created_at).toLocaleDateString()}</td>
                  <td>
                    <a
                      href={`http://localhost:5000${file.file_path}`}
                      className="btn btn-sm btn-outline-primary"
                      download
                    >
                      View
                    </a>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(file)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(file.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      <DownloadModal
        show={showModal}
        onClose={() => setShowModal(false)}
        file={editingFile}
        onSaved={fetchFiles}
      />
    </div>
  );
};

export default DownloadManager;