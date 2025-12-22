import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import DownloadModal from "../modals/DownloadModal";
// import "./DownloadManager.css";

const DownloadManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFile, setEditingFile] = useState(null);

  const fetchFiles = async () => {
    try {
      const res = await api.get("/download");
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
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Downloadable PDFs</h3>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-upload me-1"></i> Upload New PDF
        </button>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <>
          {/* Desktop Table View (hidden on mobile) */}
          <div className="d-none d-md-block">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>
                      <i className="bi bi-card-heading me-1"></i> Title
                    </th>
                    <th>
                      <i className="bi bi-calendar me-1"></i> Date
                    </th>
                    <th>
                      <i className="bi bi-file-earmark me-1"></i> File
                    </th>
                    <th>
                      <i className="bi bi-gear me-1"></i> Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {files.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-muted">
                        <i className="bi bi-file-earmark-pdf display-6 d-block mb-2"></i>
                        No PDFs uploaded yet
                      </td>
                    </tr>
                  ) : (
                    files.map((file) => (
                      <tr key={file.id}>
                        <td>
                          <strong>
                            <i className="bi bi-file-earmark-text text-primary me-2"></i>
                            {file.title}
                          </strong>
                        </td>

                        <td>
                          <i className="bi bi-calendar me-1"></i>
                          {new Date(file.created_at).toLocaleDateString()}
                        </td>

                        <td>
                          <a
                            href={`http://localhost:3001${file.file_path}`}
                            className="btn btn-sm btn-outline-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-eye me-1"></i> View PDF
                          </a>
                        </td>

                        <td>
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(file)}
                            >
                              <i className="bi bi-pencil me-1"></i> Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(file.id)}
                            >
                              <i className="bi bi-trash me-1"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View (shown only on mobile) */}
          <div className="d-md-none">
            {files.length === 0 ? (
              <div className="text-center text-muted py-5">
                <i className="bi bi-file-earmark-pdf display-1 text-muted mb-3"></i>
                <p>No PDFs uploaded yet</p>
              </div>
            ) : (
              <div className="row">
                {files.map((file) => (
                  <div key={file.id} className="col-12 mb-3">
                    <div className="card">
                      <div className="card-body">
                        <h5 className="card-title mb-3">
                          <i className="bi bi-file-earmark-text text-primary me-2"></i>
                          {file.title}
                        </h5>

                        <div className="row mb-3">
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-calendar me-1"></i> Date
                            </small>
                            <span>
                              {new Date(file.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-file-earmark me-1"></i> File
                            </small>
                            <a
                              href={`http://localhost:3001${file.file_path}`}
                              className="btn btn-sm btn-outline-primary mt-1"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className="bi bi-eye me-1"></i> View
                            </a>
                          </div>
                        </div>

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-primary flex-fill"
                            onClick={() => handleEdit(file)}
                          >
                            <i className="bi bi-pencil me-1"></i> Edit
                          </button>
                          <button
                            className="btn btn-outline-danger flex-fill"
                            onClick={() => handleDelete(file.id)}
                          >
                            <i className="bi bi-trash me-1"></i> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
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
