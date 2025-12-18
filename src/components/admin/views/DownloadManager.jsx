// src/components/DownloadManager.jsx
import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import DownloadModal from "../modals/DownloadModal";
import { getMediaUrl } from "../../../utils/urls";

const DownloadManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFile, setEditingFile] = useState(null);

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const fetchFiles = async (currentPage = page) => {
    setLoading(true);
    try {
      const res = await api.get(
        `/download/list?page=${currentPage}&limit=${limit}`
      );

      setFiles(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
      setPage(res.data.pagination.currentPage);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles(1);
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
      fetchFiles(page);
    } catch (err) {
      alert("Delete failed");
    }
  };

  const changePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    fetchFiles(newPage);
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
        <>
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
                    <td>
                      {new Date(file.created_at).toLocaleDateString()}
                    </td>
                    <td>
                      <a
                        href={getMediaUrl(file.file_path)}
                        className="btn btn-sm btn-outline-primary"
                        target="_blank"
                        rel="noopener noreferrer"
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

          {/* Pagination */}
          <nav>
            <ul className="pagination justify-content-end">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => changePage(page - 1)}
                >
                  Previous
                </button>
              </li>

              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => changePage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  page === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => changePage(page + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}

      {/* Modal */}
      <DownloadModal
        show={showModal}
        onClose={() => setShowModal(false)}
        file={editingFile}
        onSaved={() => fetchFiles(page)}
      />
    </div>
  );
};

export default DownloadManager;
