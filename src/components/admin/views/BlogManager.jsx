// src/components/admin/BlogManager.jsx
import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from "axios";
import BlogModal from "../modals/BlogModal"; // Enhanced modal
import api from "../../../services/api";

const BlogManager = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const fetchPosts = async () => {
    try {
      // ✅ Relative path → Vite proxy → includes Bearer token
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
      // ✅ Use `api` → sends Bearer token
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
          + Add New Post
        </button>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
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
                        <span className="badge bg-info ms-2">Has Image</span>
                      )}
                    </td>
                    <td>
                      <span className="badge bg-secondary">{post.category}</span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          post.status === "published" ? "bg-success" : "bg-warning"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td>{new Date(post.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className="btn-group" role="group">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEdit(post)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(post.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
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