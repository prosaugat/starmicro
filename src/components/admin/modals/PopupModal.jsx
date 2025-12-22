import React, { useState, useEffect, useRef } from "react";
import api from "../../../services/api";

const PopupModal = ({ show, onClose, popup, onSaved }) => {
  const [formData, setFormData] = useState({
    title: "",
    priority: 0,
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (show) {
      if (popup) {
        setFormData({ title: popup.title, priority: popup.priority });
      } else {
        setFormData({ title: "", priority: 0 });
      }
      setFile(null);
      setError("");
      setSuccess("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [show, popup]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && !selectedFile.type.startsWith("image/")) {
      alert("Only image files allowed.");
      return;
    }
    setFile(selectedFile);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!popup && !file) {
      setError("Image is required.");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title.trim());
    data.append("priority", formData.priority);

    if (file) data.append("image", file);

    try {
      if (popup) {
        await api.patch(`/popup/${popup.id}`, data);
      } else {
        await api.post("/popup/upload-popup", data);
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
              <i className="bi bi-window me-2"></i>
              {popup ? "Edit Popup" : "Add New Popup"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-card-heading me-1"></i> Title *
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-sort-numeric-up me-1"></i> Priority
                </label>
                <input
                  type="number"
                  className="form-control"
                  name="priority"
                  min="0"
                  max="100"
                  value={formData.priority}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-image me-1"></i> Image{" "}
                  {popup ? "(optional)" : "(required)"}
                </label>
                {popup?.image_url && !file && (
                  <div className="mb-2">
                    <img
                      src={`http://localhost:3001${popup.image_url}`}
                      alt="Current"
                      className="img-thumbnail"
                      style={{
                        maxHeight: "150px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                )}
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  required={!popup}
                />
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
                {popup ? (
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

export default PopupModal;
