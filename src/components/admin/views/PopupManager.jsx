// src/components/admin/PopupManager.jsx
import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import PopupModal from "../modals/PopupModal";
import { getMediaUrl } from "../../../utils/urls";

const PopupManager = () => {
  const [popups, setPopups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingPopup, setEditingPopup] = useState(null);

  const fetchPopups = async () => {
    try {
      const res = await api.get("/popup/all");
      setPopups(res.data);
    } catch (err) {
      setError("Failed to load popups");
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
    } catch (err) {
      alert("Delete failed");
    }
  };

  const toggleActive = async (id, status) => {
    try {
      await api.patch(`/popup/${id}`, {
        is_active: status ? 0 : 1
      });
      fetchPopups();
    } catch (err) {
      alert("Failed to update visibility");
    }
  };

  const handleUpdate = async (id, field, value) => {
    try {
      await api.patch(`/popup/${id}`, {
        [field]: field === "priority" ? Number(value) : value
      });
      fetchPopups();
    } catch (err) {
      alert("Update failed");
    }
  };

  const activePopup = popups
    .filter(p => p.is_active)
    .sort((a, b) => b.priority - a.priority || new Date(b.created_at) - new Date(a.created_at))[0];

  return (
    <div className="container-fluid">
      <div className="row vh-100">
        {/* LEFT SIDEBAR */}
        <div className="col-md-4 border-end overflow-auto p-4 bg-light">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Popup Management</h4>
            <button className="btn btn-primary btn-sm" onClick={handleAdd}>
              + Add
            </button>
          </div>

          {/* POPUP LIST */}
          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}

          {popups.length === 0 ? (
            <p className="text-muted">No popups created</p>
          ) : (
            popups.map(popup => (
              <div
                key={popup.id}
                className={`card mb-2 ${popup.is_active ? "border-success" : ""}`}
              >
                <div className="card-body p-2">
                  <input
                    className="form-control form-control-sm mb-1"
                    value={popup.title}
                    onChange={e => handleUpdate(popup.id, "title", e.target.value)}
                  />

                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <small>
                      Priority:
                      <input
                        type="number"
                        className="form-control form-control-sm d-inline w-25 ms-2"
                        value={popup.priority}
                        onChange={e => handleUpdate(popup.id, "priority", e.target.value)}
                      />
                    </small>
                  </div>

                  <small className="text-muted">
                    {new Date(popup.created_at).toLocaleDateString()}
                  </small>

                  <div className="d-flex gap-2 mt-2">
                    <button
                      className={`btn btn-sm ${popup.is_active ? "btn-outline-danger" : "btn-outline-success"}`}
                      onClick={() => toggleActive(popup.id, popup.is_active)}
                    >
                      {popup.is_active ? "Hide" : "Show"}
                    </button>

                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleEdit(popup)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(popup.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT PREVIEW */}
        <div className="col-md-8 p-4">
          <h4 className="mb-3">Preview (Highest Priority)</h4>
          <div className="border rounded bg-light d-flex align-items-center justify-content-center" style={{ height: "80vh" }}>
            {activePopup ? (
              <img
                src={getMediaUrl(activePopup.image_url)}
                alt={activePopup.title}
                className="img-fluid"
                onError={(e) => {
                  e.target.src = "https://placehold.co/600x800/eee/999?text=Preview+Unavailable";
                }}
              />
            ) : (
              <p className="text-muted">No active popup</p>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      <PopupModal
        show={showModal}
        onClose={() => setShowModal(false)}
        popup={editingPopup}
        onSaved={fetchPopups}
      />
    </div>
  );
};

export default PopupManager;