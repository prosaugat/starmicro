import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import UserModal from "../modals/UserModal";

const UserManager = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/auth/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Users</h3>
        <button className="btn btn-primary" onClick={handleAdd}>
          <i className="bi bi-person-plus me-1"></i> Add New User
        </button>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="d-none d-md-block">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>
                      <i className="bi bi-person-badge me-1"></i> Username
                    </th>
                    <th>
                      <i className="bi bi-envelope me-1"></i> Email
                    </th>
                    <th>
                      <i className="bi bi-shield me-1"></i> Role
                    </th>
                    <th>
                      <i className="bi bi-calendar me-1"></i> Created
                    </th>
                    <th>
                      <i className="bi bi-gear me-1"></i> Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        <i className="bi bi-people display-6 d-block mb-2"></i>
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td>
                          <i className="bi bi-person-circle text-primary me-2"></i>
                          {user.username}
                        </td>
                        <td>
                          <i className="bi bi-envelope text-secondary me-2"></i>
                          {user.email}
                        </td>
                        <td>
                          <span className="badge bg-info">
                            <i className="bi bi-shield me-1"></i>
                            {user.role || "User"}
                          </span>
                        </td>
                        <td>
                          <i className="bi bi-calendar me-1"></i>
                          {new Date(user.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(user)}
                            >
                              <i className="bi bi-pencil me-1"></i> Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(user.id)}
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

          {/* Mobile Card View */}
          <div className="d-md-none">
            {users.length === 0 ? (
              <div className="text-center text-muted py-5">
                <i className="bi bi-people display-1 text-muted mb-3"></i>
                <p>No users found</p>
              </div>
            ) : (
              <div className="row">
                {users.map((user) => (
                  <div key={user.id} className="col-12 mb-3">
                    <div className="card">
                      <div className="card-body">
                        <h5 className="card-title mb-3">
                          <i className="bi bi-person-circle text-primary me-2"></i>
                          {user.username}
                        </h5>

                        <div className="row mb-3">
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-envelope me-1"></i> Email
                            </small>
                            <span>{user.email}</span>
                          </div>
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-shield me-1"></i> Role
                            </small>
                            <span className="badge bg-info">
                              {user.role || "User"}
                            </span>
                          </div>
                        </div>

                        <div className="row mb-3">
                          <div className="col-12">
                            <small className="text-muted d-block">
                              <i className="bi bi-calendar me-1"></i> Created
                            </small>
                            <span>
                              {new Date(user.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-primary flex-fill"
                            onClick={() => handleEdit(user)}
                          >
                            <i className="bi bi-pencil me-1"></i> Edit
                          </button>
                          <button
                            className="btn btn-outline-danger flex-fill"
                            onClick={() => handleDelete(user.id)}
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

      {/* MODAL */}
      <UserModal
        show={showModal}
        onClose={() => setShowModal(false)}
        user={editingUser}
        onSaved={fetchUsers}
      />
    </div>
  );
};

export default UserManager;
