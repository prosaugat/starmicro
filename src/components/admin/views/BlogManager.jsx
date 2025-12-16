// src/views/BlogManager.jsx
import React, { useState } from 'react';
import BlogModal from '../modals/BlogModal';

const BlogManager = () => {
  const [showModal, setShowModal] = useState(false);

  const blogPosts = [
    { id: 1, title: 'New Insurance Policy Update', category: 'Policy', status: 'Published', date: '2025-11-20' },
    { id: 2, title: 'Annual Report 2024', category: 'Report', status: 'Draft', date: '2025-11-15' },
  ];

  const getStatusClass = (status) => {
    return status === 'Published' ? 'bg-success text-white' : 'bg-warning text-dark';
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 mb-0">Blog/News Management</h2>
        <button className="btn btn-warning" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-1"></i> Add New Post
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table mb-0">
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
              {blogPosts.map((post) => (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{post.category}</td>
                  <td>
                    <span className={`badge rounded-pill ${getStatusClass(post.status)}`}>
                      {post.status}
                    </span>
                  </td>
                  <td>{post.date}</td>
                  <td>
                    <button className="btn btn-sm text-primary">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="btn btn-sm text-danger ms-2">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                    <button className="btn btn-sm text-secondary ms-2">
                      <i className="fas fa-eye"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <BlogModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default BlogManager;