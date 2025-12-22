// src/components/BlogDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import HeroSection from "../heros/HeroSection";
import { getMediaUrl } from "../../utils/urls";

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setError(null);
        const postRes = await api.get(`/blog/${slug}`);
        setPost(postRes.data);
      } catch (err) {
        console.error("Failed to load blog post:", err);
        setError("Failed to load this article. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

  // Loading state with spinner
  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading article...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container my-5 text-center">
        <i className="fas fa-exclamation-triangle text-warning fs-1 mb-3"></i>
        <h4 className="text-danger mb-3">Oops! Something went wrong</h4>
        <p className="text-muted">{error}</p>
        <Link to="/blog" className="btn btn-primary">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  // Not found
  if (!post) {
    return (
      <div className="container my-5 text-center">
        <i className="fas fa-newspaper text-muted fs-1 mb-3"></i>
        <h4>Article not found</h4>
        <p className="text-muted">The requested blog post doesn't exist.</p>
        <Link to="/blog" className="btn btn-outline-primary">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="blog-post-page position-relative">
      <HeroSection title={post.title} subtitle={post.category} />

      <section className="py-4">
        <div className="container">
          <div className="row g-4">
            {/* Main Content */}
            <div className="col-lg-8">
              {post.featured_image && (
                <div className="rounded-4 overflow-hidden shadow-sm mb-4">
                  <img
                    src={getMediaUrl(post.featured_image)}
                    alt={post.title}
                    className="w-100"
                    style={{ height: "400px", objectFit: "cover" }}
                  />
                </div>
              )}

              <div className="content-body fs-5 lh-lg">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-5">
                  <h5 className="fw-bold">Tags:</h5>
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {post.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="badge bg-light text-dark px-3 py-2"
                        onClick={() =>
                          navigate(`/blog?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, "-"))}`)
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="d-flex justify-content-between border-top pt-4 mt-5">
                <Link to="/blog" className="btn btn-outline-secondary d-flex align-items-center">
                  <i className="fas fa-arrow-left me-2"></i> Back to Blog
                </Link>
                <Link to="/blog" className="btn btn-outline-secondary d-flex align-items-center">
                  All Posts <i className="fas fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;