import React, { useState, useEffect } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import BlogModal from "../modals/BlogModal";
import api from "../../../services/api";

const BlogManager = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const fetchPosts = async () => {
    try {
      const res = await api.get("/admin/blog/admin/list");
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to load blog posts", err);
      alert("Failed to load blog posts. Please log in again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddNew = () => {
    setEditingPost(null);
    setShowModal(true);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/admin/blog/${id}`);
      fetchPosts();
    } catch (err) {
      alert("Delete failed. You may not be authenticated.");
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Blog Posts</h3>
        <button className="btn btn-primary" onClick={handleAddNew}>
          <i className="bi bi-plus-circle me-1"></i> Add New Post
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
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        No blog posts found
                      </td>
                    </tr>
                  ) : (
                    posts.map((post) => (
                      <tr key={post.id}>
                        <td>
                          <strong>{post.title}</strong>
                          {post.featured_image && (
                            <span className="badge bg-info ms-2">
                              <i className="bi bi-image me-1"></i> Has Image
                            </span>
                          )}
                        </td>
                        <td>
                          <span className="badge bg-secondary">
                            <i className="bi bi-tag me-1"></i> {post.category}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              post.status === "published"
                                ? "bg-success"
                                : "bg-warning"
                            }`}
                          >
                            <i
                              className={`bi ${
                                post.status === "published"
                                  ? "bi-eye"
                                  : "bi-eye-slash"
                              } me-1`}
                            ></i>
                            {post.status}
                          </span>
                        </td>
                        <td>
                          <i className="bi bi-calendar me-1"></i>
                          {new Date(post.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(post)}
                            >
                              <i className="bi bi-pencil me-1"></i> Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(post.id)}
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
            {posts.length === 0 ? (
              <div className="text-center text-muted py-5">
                No blog posts found
              </div>
            ) : (
              <div className="row">
                {posts.map((post) => (
                  <div key={post.id} className="col-12 mb-3">
                    <div className="card shadow-sm">
                      <div className="card-body">
                        <h5 className="card-title mb-2">
                          <i className="bi bi-newspaper text-primary me-2"></i>
                          {post.title}
                          {post.featured_image && (
                            <span className="badge bg-info ms-2">
                              <i className="bi bi-image me-1"></i> Image
                            </span>
                          )}
                        </h5>

                        <div className="row mb-3">
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-tag me-1"></i> Category
                            </small>
                            <span className="badge bg-secondary">
                              {post.category}
                            </span>
                          </div>
                          <div className="col-6">
                            <small className="text-muted d-block">
                              <i className="bi bi-eye me-1"></i> Status
                            </small>
                            <span
                              className={`badge ${
                                post.status === "published"
                                  ? "bg-success"
                                  : "bg-warning"
                              }`}
                            >
                              {post.status}
                            </span>
                          </div>
                        </div>

                        <div className="row mb-3">
                          <div className="col-12">
                            <small className="text-muted d-block">
                              <i className="bi bi-calendar me-1"></i> Date
                              Created
                            </small>
                            <span>
                              {new Date(post.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-outline-primary flex-fill"
                            onClick={() => handleEdit(post)}
                          >
                            <i className="bi bi-pencil me-1"></i> Edit
                          </button>
                          <button
                            className="btn btn-outline-danger flex-fill"
                            onClick={() => handleDelete(post.id)}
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

      {/* Modal for Create/Edit */}
      <BlogModal
        show={showModal}
        onClose={() => setShowModal(false)}
        post={editingPost}
        onSaved={fetchPosts}
      />
    </div>
  );
};

export default BlogManager;
