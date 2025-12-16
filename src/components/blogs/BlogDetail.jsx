// src/components/BlogDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import HeroSection from "../heros/HeroSection";

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [popularCategories, setPopularCategories] = useState([]);

  useEffect(() => {
    const fetchPostAndRelated = async () => {
      try {
        const postRes = await api.get(`/blog/${slug}`);
        setPost(postRes.data);

        if (postRes.data?.category) {
          const relatedRes = await api.get(`/blog?category=${encodeURIComponent(postRes.data.category)}&exclude=${postRes.data.id}`);
          setRelatedPosts(relatedRes.data.slice(0, 3));
        }

        const categoriesRes = await api.get("/blog/categories/popular");
        setPopularCategories(categoriesRes.data.slice(0, 5));
      } catch (err) {
        console.error("Failed to load blog post or related data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPostAndRelated();
  }, [slug]);

  if (loading) return <div className="container my-5 text-center">Loading...</div>;
  if (!post) return <div className="container my-5 text-center">Blog post not found.</div>;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="blog-post-page position-relative">
          
      <HeroSection
      title={post.title}
      subtitle={post.category}
      />

      <section className="py-4">
        <div className="container">
          <div className="row g-4">
            {/* Main Content */}
            <div className="col-lg-8">
              {post.featured_image && (
                <div className="rounded-4 overflow-hidden shadow-sm mb-4">
                  <img
                    src={`http://localhost:5000${post.featured_image}`}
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
                        className="badge bg-light text-dark px-3 py-2 cursor-pointer"
                        onClick={() => navigate(`/blog?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`)}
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

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="sticky-top" style={{ top: "100px" }}>
                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                  <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-header bg-white border-0 py-3 px-4 fw-bold">
                      Related Articles
                    </div>
                    <div className="card-body p-0">
                      <ul className="list-group list-group-flush">
                        {relatedPosts.map((p) => (
                          <li
                            key={p.id}
                            className="list-group-item py-3 px-4 cursor-pointer hover-bg"
                            onClick={() => navigate(`/blog/${p.slug}`)}
                          >
                            <div className="d-flex gap-3">
                              {p.featured_image && (
                                <div style={{ width: "70px", height: "70px", flexShrink: 0, overflow: "hidden", borderRadius: "8px" }}>
                                  <img
                                    src={`http://localhost:5000${p.featured_image}`}
                                    alt={p.title}
                                    className="w-100 h-100 object-fit-cover"
                                  />
                                </div>
                              )}
                              <div>
                                <h6 className="fw-semibold mb-1">{p.title}</h6>
                                <small className="text-muted">{formatDate(p.created_at)}</small>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Popular Categories */}
                {popularCategories.length > 0 && (
                  <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-header bg-white border-0 py-3 px-4 fw-bold">
                      Popular Categories
                    </div>
                    <div className="card-body p-0">
                      <ul className="list-group list-group-flush">
                        {popularCategories.map((cat, idx) => (
                          <li
                            key={cat.category}
                            className="list-group-item py-3 px-4 cursor-pointer hover-bg d-flex justify-content-between align-items-center"
                            onClick={() => navigate(`/blog?category=${encodeURIComponent(cat.category.toLowerCase().replace(/\s+/g, '-'))}`)}
                          >
                            <div className="d-flex align-items-center">
                              <i className={`fas me-3 text-primary ${
                                idx === 0 ? "fa-fire" :
                                idx === 1 ? "fa-chart-line" :
                                idx === 2 ? "fa-newspaper" :
                                idx === 3 ? "fa-users" : "fa-book"
                              }`}></i>
                              <span>{cat.category}</span>
                            </div>
                            <span className="badge bg-primary rounded-pill">{cat.count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Social Media */}
                {/* <div className="card border-0 shadow-sm rounded-4"style={{zIndex:1}}>
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold ">
                    Connect With Us
                  </div>
                  <div className="card-body text-center">
                    <p className="text-muted mb-3">Follow for updates & community stories.</p>
                    <div className="d-flex justify-content-center gap-3 mb-3">
                      {["facebook-f", "twitter", "linkedin-in", "instagram"].map((icon, i) => (
                        <a
                          key={i}
                          href="#"
                          className="btn btn-light rounded-circle p-2"
                          style={{ width: "40px", height: "40px" }}
                        >
                          <i className={`fab fa-${icon} ${icon.includes("facebook") ? "text-primary" : icon.includes("twitter") ? "text-info" : icon.includes("linkedin") ? "text-primary" : "text-danger"}`}></i>
                        </a>
                      ))}
                    </div>
                    <div className="bg-light-subtle py-2 px-3 rounded">
                      <small className="text-muted">
                        #StarMicroInsurance #FinancialInclusion #Nepal
                      </small>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional: Add CSS for hover effect */}
      <style jsx>{`
        .hover-bg:hover {
          background-color: #f8f9fa !important;
        }
        .z-2 {
          z-index: 1;
        }
      `}</style>
    </div>
  );
};

export default BlogDetail;