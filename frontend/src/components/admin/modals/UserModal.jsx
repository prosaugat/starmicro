import React, { useState, useEffect } from "react";
import api from "../../../services/api";

const UserModal = ({ show, onClose, user, onSaved }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (show) {
      if (user) {
        setFormData({
          username: user.username,
          email: user.email,
          password: "",
        });
      } else {
        setFormData({ username: "", email: "", password: "" });
      }
      setError("");
      setSuccess("");
    }
  }, [show, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.username.trim() || !formData.email.trim()) {
      setError("Username and email are required.");
      return;
    }

    if (!user && (!formData.password || formData.password.length < 8)) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      if (user) {
        // Update user (no password change here — could be added separately)
        await api.patch(`/auth/users/${user.id}`, {
          username: formData.username,
          email: formData.email,
        });
      } else {
        await api.post("/auth/register", formData);
      }

      setSuccess("Saved successfully!");
      onSaved();
      setTimeout(onClose, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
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
              <i className="bi bi-person me-2"></i>
              {user ? "Edit User" : "Add New User"}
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

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-person-badge me-1"></i> Username *
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-envelope me-1"></i> Email *
                </label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {!user && (
                <div className="mb-3">
                  <label className="form-label">
                    <i className="bi bi-key me-1"></i> Password * (min 8 chars)
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required={!user}
                  />
                </div>
              )}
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
                {user ? (
                  <>
                    <i className="bi bi-check-circle me-1"></i> Update
                  </>
                ) : (
                  <>
                    <i className="bi bi-plus-circle me-1"></i> Create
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

export default UserModal;