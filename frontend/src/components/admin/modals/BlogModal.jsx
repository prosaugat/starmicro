import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from "axios";
import api from "../../../services/api";

const BlogModal = ({ show, onClose, post, onSaved }) => {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "General",
    status: "draft",
    featured_image: null,
  });
  const [customCategory, setCustomCategory] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  const categories = [
    "General",
    "Insurance",
    "Finance",
    "Health",
    "Investment",
    "Tax",
    "Retirement",
  ];

  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || "",
        slug: post.slug || "",
        excerpt: post.excerpt || "",
        content: post.content || "",
        category: post.category || "General",
        status: post.status || "draft",
        featured_image: null,
      });
      setCustomCategory(
        !categories.includes(post.category) ? post.category : ""
      );
    } else {
      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        category: "General",
        status: "draft",
        featured_image: null,
      });
      setCustomCategory("");
    }
    setError("");
    setSuccess("");
  }, [post]);

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/[\s-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug:
        prev.slug === "" || prev.slug === generateSlug(prev.title)
          ? generateSlug(title)
          : prev.slug,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (value) => {
    setFormData((prev) => ({ ...prev, content: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && !file.type.startsWith("image/")) {
      alert("Only image files allowed.");
      return;
    }
    setFormData((prev) => ({ ...prev, featured_image: file }));
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (value === "custom") {
      setFormData((prev) => ({ ...prev, category: customCategory }));
    } else {
      setFormData((prev) => ({ ...prev, category: value }));
      setCustomCategory("");
    }
  };

  const handleCustomCategoryChange = (e) => {
    const value = e.target.value;
    setCustomCategory(value);
    setFormData((prev) => ({ ...prev, category: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.title.trim() || !formData.content.trim()) {
      setError("Title and content are required.");
      return;
    }

    const isEditMode = !!post;
    const url = isEditMode ? `/admin/blog/${post.id}` : "/admin/blog";
    const method = isEditMode ? "patch" : "post";

    const data = new FormData();
    data.append("title", formData.title.trim());
    data.append("slug", formData.slug.trim() || generateSlug(formData.title));
    data.append("excerpt", formData.excerpt.trim());
    data.append("content", formData.content);
    data.append("category", formData.category.trim() || "General");
    data.append("status", formData.status);

    if (formData.featured_image) {
      data.append("featured_image", formData.featured_image);
    }

    try {
      await api({
        method,
        url,
        data,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("Saved successfully!");
      onSaved();
      setTimeout(onClose, 1000);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Operation failed. Check your login status."
      );
    }
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-newspaper me-2"></i>
              {post ? "Edit Blog Post" : "Add New Blog Post"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div
              className="modal-body"
              style={{ maxHeight: "70vh", overflowY: "auto" }}
            >
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <div className="row">
                <div className="col-md-8">
                  {/* Title with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-card-heading me-1"></i> Title *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.title}
                      onChange={handleTitleChange}
                      required
                    />
                  </div>

                  {/* Slug with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-link-45deg me-1"></i> Slug
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData({ ...formData, slug: e.target.value })
                      }
                      placeholder="Leave blank to auto-generate"
                    />
                  </div>

                  {/* Excerpt with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-text-paragraph me-1"></i> Excerpt
                    </label>
                    <textarea
                      className="form-control"
                      value={formData.excerpt}
                      onChange={(e) =>
                        setFormData({ ...formData, excerpt: e.target.value })
                      }
                      rows="2"
                    ></textarea>
                  </div>

                  {/* Content with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-pencil-square me-1"></i> Content *
                    </label>
                    <ReactQuill
                      theme="snow"
                      value={formData.content}
                      onChange={handleContentChange}
                      modules={{
                        toolbar: [
                          [{ header: [1, 2, 3, false] }],
                          ["bold", "italic", "underline", "strike"],
                          [{ list: "ordered" }, { list: "bullet" }],
                          ["link", "image"],
                          ["clean"],
                        ],
                      }}
                      placeholder="Write your content..."
                    />
                  </div>
                </div>

                <div className="col-md-4">
                  {/* Category with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-tag me-1"></i> Category
                    </label>
                    <select
                      className="form-select"
                      value={
                        categories.includes(formData.category)
                          ? formData.category
                          : "custom"
                      }
                      onChange={handleCategoryChange}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      <option value="custom">Custom...</option>
                    </select>
                    {(!categories.includes(formData.category) ||
                      formData.category === "custom") && (
                      <input
                        type="text"
                        className="form-control mt-2"
                        placeholder="Custom category"
                        value={customCategory}
                        onChange={handleCustomCategoryChange}
                      />
                    )}
                  </div>

                  {/* Status with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-eye me-1"></i> Status
                    </label>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={formData.status === "published"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            status: e.target.checked ? "published" : "draft",
                          })
                        }
                      />
                      <label className="form-check-label">
                        {formData.status === "published"
                          ? "Published"
                          : "Draft"}
                      </label>
                    </div>
                  </div>

                  {/* Featured Image with icon */}
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-image me-1"></i> Featured Image
                    </label>
                    {post?.featured_image && !formData.featured_image && (
                      <div className="mb-2">
                        <img
                          src={`http://localhost:3001${post.featured_image}`}
                          alt="Current"
                          className="img-thumbnail"
                          style={{
                            width: "100%",
                            maxHeight: "150px",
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
                    />
                    <small className="form-text text-muted">
                      Max 5MB, JPG/PNG
                    </small>
                  </div>
                </div>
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
                {post ? (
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

export default BlogModal;
