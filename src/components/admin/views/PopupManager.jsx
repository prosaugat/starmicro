import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import PopupModal from "../modals/PopupModal";
import AdminPreviewNoticeModal from "../modals/AdminPreviewNoticeModal";
// import "./PopupManager.css";

const PopupManager = () => {
  const [popups, setPopups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPopup, setEditingPopup] = useState(null);
  const [previewPopup, setPreviewPopup] = useState(null);

  const fetchPopups = async () => {
    try {
      const res = await api.get("/popup/all");
      setPopups(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopups();
  }, []);

  const handleAdd = () => {
    setEditingPopup(null);
    setShowModal(true);
  };

  const handleEdit = (popup) => {
    setEditingPopup(popup);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this popup?")) return;
    try {
      await api.delete(`/popup/${id}`);
      fetchPopups();
    } catch {
      alert("Delete failed");
    }
  };

  const toggleActive = async (id, status) => {
    try {
      await api.patch(`/popup/${id}`, {
        is_active: status ? 0 : 1,
      });
      fetchPopups();
    } catch {
      alert("Failed to update visibility");
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Popup Management</h3>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-plus-circle me-1"></i> Add Popup
        </button>
      </div>

      {/* CONTENT */}
      {loading ? (
        <div className="text-center">Loading...</div>
      ) : popups.length === 0 ? (
        <div className="text-center text-muted py-5">No popups created.</div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="d-none d-md-block">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Preview</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {popups.map((popup) => (
                    <tr key={popup.id}>
                      <td>{popup.title}</td>
                      <td>{popup.priority}</td>
                      <td>
                        <span
                          className={`badge ${
                            popup.is_active ? "bg-success" : "bg-secondary"
                          }`}
                        >
                          {popup.is_active ? "Visible" : "Hidden"}
                        </span>
                      </td>
                      <td>
                        <i className="bi bi-calendar me-1"></i>
                        {new Date(popup.created_at).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => setPreviewPopup(popup)}
                        >
                          <i className="bi bi-eye me-1"></i> Preview
                        </button>
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          <button
                            className={`btn btn-sm ${
                              popup.is_active
                                ? "btn-outline-danger"
                                : "btn-outline-success"
                            }`}
                            onClick={() =>
                              toggleActive(popup.id, popup.is_active)
                            }
                          >
                            <i
                              className={`bi ${
                                popup.is_active ? "bi-eye-slash" : "bi-eye"
                              } me-1`}
                            ></i>
                            {popup.is_active ? "Hide" : "Show"}
                          </button>
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(popup)}
                          >
                            <i className="bi bi-pencil me-1"></i> Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(popup.id)}
                          >
                            <i className="bi bi-trash me-1"></i> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="d-md-none">
            <div className="row">
              {popups.map((popup) => (
                <div key={popup.id} className="col-12 mb-3">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title mb-3">{popup.title}</h5>

                      <div className="row mb-3">
                        <div className="col-6">
                          <small className="text-muted d-block">Priority</small>
                          <span>{popup.priority}</span>
                        </div>
                        <div className="col-6">
                          <small className="text-muted d-block">Status</small>

                          <span
                            className={`badge ${
                              popup.is_active ? "bg-success" : "bg-secondary"
                            }`}
                          >
                            {popup.is_active ? "Visible" : "Hidden"}
                          </span>
                        </div>
                      </div>

                      <div className="row mb-3">
                        <div className="col-6">
                          <small className="text-muted d-block">Date</small>
                          <span>
                            {new Date(popup.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="col-6">
                          <small className="text-muted d-block">Preview</small>
                          <button
                            className="btn btn-sm btn-outline-secondary mt-1"
                            onClick={() => setPreviewPopup(popup)}
                          >
                            <i className="bi bi-eye me-1"></i> Preview
                          </button>
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className={`btn flex-fill ${
                            popup.is_active
                              ? "btn-outline-danger"
                              : "btn-outline-success"
                          }`}
                          onClick={() =>
                            toggleActive(popup.id, popup.is_active)
                          }
                        >
                          <i
                            className={`bi ${
                              popup.is_active ? "bi-eye-slash" : "bi-eye"
                            } me-1`}
                          ></i>
                          {popup.is_active ? "Hide" : "Show"}
                        </button>

                        <button
                          className="btn btn-outline-primary flex-fill"
                          onClick={() => handleEdit(popup)}
                        >
                          <i className="bi bi-pencil me-1"></i> Edit
                        </button>

                        <button
                          className="btn btn-outline-danger flex-fill"
                          onClick={() => handleDelete(popup.id)}
                        >
                          <i className="bi bi-trash me-1"></i> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* MODAL */}
      <PopupModal
        show={showModal}
        onClose={() => setShowModal(false)}
        popup={editingPopup}
        onSaved={fetchPopups}
      />

      {/* PREVIEW NOTICE MODAL */}
      <AdminPreviewNoticeModal
        show={!!previewPopup}
        popup={previewPopup}
        onClose={() => setPreviewPopup(null)}
      />
    </div>
  );
};

export default PopupManager;
