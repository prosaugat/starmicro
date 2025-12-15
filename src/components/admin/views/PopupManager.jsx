// src/components/admin/Popup.jsx
import React, { useState, useEffect, useRef } from "react";
import api from "../../../services/api"; // Your axios instance with credentials

const PopupManager = () => {
  const [popups, setPopups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    priority: 0,
    image: null // CHANGED FROM 'pdf' to 'image'
  });

  const fileInputRef = useRef(null);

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

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.image) { // VALIDATE 'image'
      setUploadError("Title and image are required");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("priority", Number(formData.priority));
    data.append("image", formData.image); // CHANGED FIELD NAME

    setUploading(true);
    setUploadError("");
    setSuccessMessage("");

    try {
      await api.post("/popup/upload-popup", data);

      setSuccessMessage("Popup uploaded successfully!");
      setFormData({ title: "", priority: 0, image: null });
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchPopups();
    } catch (err) {
      setUploadError(err.response?.data?.error || "Upload failed");
    } finally {
      setUploading(false);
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

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this popup?")) return;
    try {
      await api.delete(`/popup/${id}`);
      fetchPopups();
    } catch (err) {
      alert("Delete failed");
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
          <h4 className="mb-3">Popup Management</h4>

          {/* UPLOAD FORM */}
          <div className="card mb-4">
            <div className="card-body">
              <h6 className="card-title">Upload New Popup</h6>

              <form onSubmit={handleUpload}>
                <input
                  className="form-control mb-2"
                  name="title"
                  placeholder="Popup title"
                  value={formData.title}
                  onChange={handleInputChange}
                />

                <input
                  className="form-control mb-2"
                  type="number"
                  name="priority"
                  placeholder="Priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                />

                {/* CHANGED ACCEPT TO IMAGES */}
                <input
                  className="form-control mb-2"
                  type="file"
                  name="image" // CHANGED NAME
                  accept="image/*" // CHANGED TO ACCEPT IMAGES
                  ref={fileInputRef}
                  onChange={handleInputChange}
                />

                <button
                  disabled={uploading}
                  className="btn btn-primary w-100"
                >
                  {uploading ? "Uploading..." : "Upload Image"}
                </button>

                {uploadError && <div className="text-danger mt-2">{uploadError}</div>}
                {successMessage && <div className="text-success mt-2">{successMessage}</div>}
              </form>
            </div>
          </div>

          {/* POPUP LIST */}
          <h6>Existing Popups</h6>

          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}

          {popups.map(popup => (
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
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(popup.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT PREVIEW */}
        <div className="col-md-8 p-4">
          <h4 className="mb-3">Preview (Highest Priority)</h4>

          <div className="border rounded bg-light d-flex align-items-center justify-content-center" style={{ height: "80vh" }}>
            {activePopup ? (
              <img
                src={`http://localhost:5000${activePopup.image_url}`}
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
    </div>
  );
};

export default PopupManager;