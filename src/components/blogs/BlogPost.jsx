// src/pages/BlogPost.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./blog-post.css";

// Sample blog posts - in a real app, this would come from an API
const BLOG_POSTS = [
  {
    id: 1,
    title: "Introducing Our New Mobile App for Policy Management",
    content: `
      <p>We're excited to announce the launch of our new mobile application that makes managing your micro insurance policies easier than ever before. The app is designed with our customers in mind, focusing on simplicity, security, and accessibility.</p>
      
      <h3>Key Features of Our Mobile App</h3>
      <ul>
        <li><strong>Policy Dashboard:</strong> View all your active policies in one place with clear visual indicators for renewal dates and coverage status</li>
        <li><strong>Instant Claims Filing:</strong> Submit claims directly through the app with photo upload capabilities for supporting documentation</li>
        <li><strong>Payment Integration:</strong> Secure payment options including eSewa, Khalti, bank transfers, and cash payment tracking</li>
        <li><strong>Agent Connect:</strong> One-tap calling and messaging with your dedicated insurance agent</li>
        <li><strong>Community Forums:</strong> Connect with other policyholders to share experiences and tips</li>
      </ul>
      
      <div class="blog-image-container my-4">
        <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="Mobile app interface" class="w-100 rounded-3">
        <small class="text-muted d-block mt-2">Our new mobile app interface showing policy dashboard</small>
      </div>
      
      <h3>Designed for Everyone</h3>
      <p>Understanding that digital literacy varies across our customer base, we've implemented several accessibility features:</p>
      <ul>
        <li>Voice navigation support in Nepali and English</li>
        <li>High-contrast mode for visually impaired users</li>
        <li>Offline functionality for areas with limited connectivity</li>
        <li>Simple, icon-based navigation requiring minimal text input</li>
        <li>Video tutorials demonstrating key features</li>
      </ul>
      
      <p>The app has undergone extensive user testing with over 500 participants from diverse backgrounds across Nepal. Their feedback has been instrumental in creating an intuitive experience that works for both tech-savvy urban customers and those with limited smartphone experience in rural areas.</p>
      
      <blockquote class="blockquote p-4 mb-4 rounded-3">
        "This app represents a significant step forward in our digital transformation journey. By putting powerful insurance management tools directly in our customers' hands, we're breaking down barriers to financial inclusion and making insurance truly accessible to all Nepalese communities." - Bishwo Ram Timila, CEO
      </blockquote>
      
      <h3>Launch Timeline</h3>
      <p>The app will be available for download starting April 15, 2025:</p>
      <ul>
        <li><strong>April 15:</strong> Android version release on Google Play Store</li>
        <li><strong>April 22:</strong> iOS version release on Apple App Store</li>
        <li><strong>May 1-15:</strong> In-branch demonstration sessions across all 20+ branches</li>
        <li><strong>May 15:</strong> Full feature rollout with customer reward program</li>
      </ul>
      
      <p>As part of our commitment to digital inclusion, we'll be conducting free smartphone literacy workshops at all our branches throughout May and June. These sessions will help customers navigate not just our app but other essential digital services.</p>
      
      <h3>Looking Ahead</h3>
      <p>This mobile app is just the beginning of our digital innovation roadmap. Later this year, we plan to introduce:</p>
      <ul>
        <li>AI-powered chat support for instant query resolution</li>
        <li>Peer-to-peer community support features</li>
        <li>Integration with national digital identity systems</li>
        <li>Expanded digital payment options including cryptocurrency for remittance corridors</li>
      </ul>
      
      <p>We believe technology should serve people, not the other way around. Our mobile app embodies this philosophy by putting customers in control of their insurance experience while maintaining the human touch that has always been our hallmark.</p>
      
      <p>To stay updated on the app launch, <Link to="/contact" className="text-decoration-none fw-medium">sign up for notifications</Link> or visit your nearest branch for a preview demonstration.</p>
    `,
    category: "Product Updates",
    date: "2025-03-15",
    author: "Bishwo Ram Timila",
    authorRole: "Chief Executive Officer",
    authorBio:
      "Bishwo Ram Timila has led Star Micro Insurance since 2020, bringing over 15 years of experience in microfinance and insurance innovation across South Asia. Under his leadership, the company has expanded to serve over 300,000 customers across Nepal.",
    authorImage: "https://randomuser.me/api/portraits/men/32.jpg",
    imageUrl:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    readTime: "4 min read",
    tags: [
      "Mobile App",
      "Digital Banking",
      "Customer Experience",
      "Technology",
    ],
  },
  // Add more posts with similar structure
];

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.id === parseInt(id));
  const [activeTab, setActiveTab] = useState("comments");

  // Get related posts (same category, excluding current post)
  const relatedPosts = BLOG_POSTS.filter(
    (p) => p.category === post?.category && p.id !== post?.id
  ).slice(0, 3);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (!post) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h2 className="mb-3">Post Not Found</h2>
          <p className="text-muted mb-4">
            The blog post you're looking for doesn't exist.
          </p>
          <button
            className="btn btn-primary px-4 py-2 rounded-pill"
            onClick={() => navigate("/blog")}
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      {/* Post Hero Section */}
      <section
        className="post-hero position-relative overflow-hidden text-white py-5"
        style={{
          background: "linear-gradient(90deg, #0d6efd, #20c997)",
          minHeight: "300px",
        }}
      >
        <div className="container position-relative z-2">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="badge bg-light text-dark px-3 py-2 mb-3">
                {post.category}
              </span>
              <h1 className="display-4 fw-bold mb-3">{post.title}</h1>
              <div className="d-flex align-items-center justify-content-center gap-4 mt-4">
                <div className="d-flex align-items-center">
                  <div className="me-3">
                    <div
                      className="bg-light rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "45px", height: "45px" }}
                    >
                      <span className="fw-bold text-primary">
                        {post.author.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="text-start">
                    <h6 className="mb-0 fw-semibold">{post.author}</h6>
                    <small className="text-white-75">{post.authorRole}</small>
                  </div>
                </div>
                <div className="vr text-white-50 mx-3"></div>
                <div className="text-center">
                  <div>{formatDate(post.date)}</div>
                  <small className="text-white-75">{post.readTime}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="position-absolute bottom-0 start-0 w-100 overflow-hidden z-1"
          style={{ height: "120px" }}
        >
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120H1440V0C1260 60 1080 60 900 30C720 0 540 60 360 30C180 0 90 30 0 120Z"
              fill="white"
              fillOpacity="0.15"
            />
          </svg>
        </div>
      </section>

      {/* Post Content */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Main Content */}
            <div className="col-lg-8">
              <article className="mb-5">
                <div className="position-relative mb-5 rounded-4 overflow-hidden shadow-sm">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-100"
                    style={{ height: "500px", objectFit: "cover" }}
                  />
                  <div className="position-absolute bottom-0 start-0 bg-dark bg-opacity-50 text-white p-3 w-100">
                    <div className="d-flex justify-content-between align-items-center">
                      <span>{formatDate(post.date)}</span>
                      <div className="d-flex gap-3">
                        <button className="btn btn-sm btn-outline-light">
                          <i className="fas fa-share-alt me-1"></i> Share
                        </button>
                        <button className="btn btn-sm btn-outline-light">
                          <i className="fas fa-bookmark me-1"></i> Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="content-body fs-5 lh-lg mb-5">
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
                </div>

                {/* Tags */}
                <div className="mb-5">
                  <h5 className="fw-bold mb-3">Tags:</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="badge bg-light text-dark border py-2 px-3 fs-small cursor-pointer"
                        onClick={() =>
                          navigate(
                            `/blog?tag=${tag
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`
                          )
                        }
                        style={{ cursor: "pointer" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Author Bio */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-start gap-4">
                      <div
                        className="flex-shrink-0"
                        style={{ width: "80px", height: "80px" }}
                      >
                        <img
                          src={post.authorImage}
                          alt={post.author}
                          className="w-100 h-100 rounded-circle object-fit-cover"
                        />
                      </div>
                      <div>
                        <h4 className="fw-bold mb-1">{post.author}</h4>
                        <h6 className="text-muted mb-3">{post.authorRole}</h6>
                        <p className="mb-0">{post.authorBio}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comments Section */}
                <div className="mb-5">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold fs-2 mb-0">Comments (24)</h3>
                    <div className="nav nav-pills">
                      <button
                        className={`nav-link ${
                          activeTab === "comments"
                            ? "active bg-primary text-white"
                            : "text-muted"
                        }`}
                        onClick={() => setActiveTab("comments")}
                      >
                        Comments
                      </button>
                      <button
                        className={`nav-link ${
                          activeTab === "leave-comment"
                            ? "active bg-primary text-white"
                            : "text-muted"
                        }`}
                        onClick={() => setActiveTab("leave-comment")}
                      >
                        Leave a Comment
                      </button>
                    </div>
                  </div>

                  {activeTab === "comments" && (
                    <div className="vstack gap-4">
                      {[1, 2, 3].map((commentId) => (
                        <div key={commentId} className="border-bottom pb-4">
                          <div className="d-flex gap-3">
                            <div
                              className="flex-shrink-0"
                              style={{ width: "50px", height: "50px" }}
                            >
                              <div className="bg-light rounded-circle d-flex align-items-center justify-content-center w-100 h-100">
                                <span className="fw-bold text-primary">U</span>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <div className="d-flex justify-content-between align-items-start mb-1">
                                <h6 className="fw-semibold mb-0">
                                  User {commentId}
                                </h6>
                                <small className="text-muted">2 days ago</small>
                              </div>
                              <p className="mb-2">
                                This is a really informative article. I've been
                                looking for information about mobile insurance
                                apps for a while now, and this covers exactly
                                what I needed to know.
                              </p>
                              <div>
                                <button className="btn btn-sm btn-outline-primary me-2">
                                  Reply
                                </button>
                                <button className="btn btn-sm btn-outline-secondary">
                                  Like
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="text-center py-4">
                        <button className="btn btn-outline-primary rounded-pill px-4 py-2">
                          Load More Comments
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab === "leave-comment" && (
                    <form>
                      <div className="mb-3">
                        <label htmlFor="commentName" className="form-label">
                          Your Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="commentName"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="commentEmail" className="form-label">
                          Email Address
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="commentEmail"
                          placeholder="Enter your email"
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="commentContent" className="form-label">
                          Your Comment
                        </label>
                        <textarea
                          className="form-control"
                          id="commentContent"
                          rows="4"
                          placeholder="Write your comment here..."
                        ></textarea>
                      </div>
                      <div className="mb-3 form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="subscribeComments"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="subscribeComments"
                        >
                          Notify me of follow-up comments via email
                        </label>
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary px-4 py-2 rounded-pill fw-medium"
                      >
                        Post Comment
                      </button>
                    </form>
                  )}
                </div>

                {/* Newsletter Signup */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5">
                  <div
                    className="card-body p-4 text-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #0d6efd 0%, #20c997 100%)",
                    }}
                  >
                    <i className="fas fa-envelope fs-1 text-white mb-3"></i>
                    <h4 className="text-white fw-bold mb-2">
                      Never Miss an Update
                    </h4>
                    <p className="text-white-75 mb-3">
                      Subscribe to our newsletter for the latest news, articles,
                      and resources.
                    </p>
                    <div className="input-group max-w-400 mx-auto">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your email address"
                      />
                      <button className="btn btn-light" type="button">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Navigation - Previous/Next Post */}
              <div className="d-flex justify-content-between border-top pt-4">
                <div>
                  <Link
                    to="/blog"
                    className="text-muted text-decoration-none d-flex align-items-center"
                  >
                    <i className="fas fa-arrow-left me-2"></i> Back to Blog
                  </Link>
                </div>
                <div>
                  <Link
                    to="/blog"
                    className="text-muted text-decoration-none d-flex align-items-center"
                  >
                    View All Posts <i className="fas fa-arrow-right ms-2"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="sticky-top" style={{ top: "100px" }}>
                {/* Related Posts */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Related Articles
                  </div>
                  <div className="card-body p-0">
                    <ul className="list-group list-group-flush">
                      {relatedPosts.map((relatedPost) => (
                        <li
                          key={relatedPost.id}
                          className="list-group-item py-3 px-4 cursor-pointer"
                          onClick={() => navigate(`/blog/${relatedPost.id}`)}
                          style={{
                            cursor: "pointer",
                            transition: "background-color 0.2s ease",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "#f8f9fa")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = "")
                          }
                        >
                          <div className="d-flex align-items-start gap-3">
                            <div
                              style={{
                                width: "70px",
                                height: "70px",
                                flexShrink: 0,
                                overflow: "hidden",
                              }}
                            >
                              <img
                                src={relatedPost.imageUrl}
                                alt={relatedPost.title}
                                className="w-100 h-100 object-fit-cover rounded"
                              />
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="fw-semibold mb-1 fs-6">
                                {relatedPost.title}
                              </h6>
                              <div className="d-flex align-items-center">
                                <span className="badge bg-light text-dark border fs-tiny">
                                  {formatDate(relatedPost.date)}
                                </span>
                                <span className="ms-2 text-muted small">
                                  {relatedPost.readTime}
                                </span>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Popular Categories */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Popular Categories
                  </div>
                  <div className="card-body p-0">
                    <ul className="list-group list-group-flush">
                      {[
                        "Company News",
                        "Product Updates",
                        "Industry Insights",
                        "Community",
                        "Education",
                      ].map((category, index) => (
                        <li
                          key={category}
                          className="list-group-item d-flex justify-content-between align-items-center py-3 px-4 cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/blog?category=${category
                                .toLowerCase()
                                .replace(/\s+/g, "-")}`
                            )
                          }
                          style={{
                            cursor: "pointer",
                            transition: "background-color 0.2s ease",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "#f8f9fa")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = "")
                          }
                        >
                          <div className="d-flex align-items-center">
                            <i
                              className={`fas ${
                                index === 0
                                  ? "fa-building"
                                  : index === 1
                                  ? "fa-bolt"
                                  : index === 2
                                  ? "fa-chart-line"
                                  : index === 3
                                  ? "fa-users"
                                  : "fa-book"
                              } me-3 text-primary`}
                            ></i>
                            <span>{category}</span>
                          </div>
                          <span className="badge bg-primary rounded-pill">
                            {Math.floor(Math.random() * 5) + 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Social Media */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Connect With Us
                  </div>
                  <div className="card-body p-4 text-center">
                    <p className="text-muted mb-4">
                      Follow us on social media for daily updates and community
                      stories.
                    </p>
                    <div className="d-flex justify-content-center gap-3 mb-4">
                      <a
                        href="#"
                        className="btn btn-light btn-circle shadow-sm"
                      >
                        <i className="fab fa-facebook-f text-primary"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-light btn-circle shadow-sm"
                      >
                        <i className="fab fa-twitter text-info"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-light btn-circle shadow-sm"
                      >
                        <i className="fab fa-linkedin-in text-primary"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-light btn-circle shadow-sm"
                      >
                        <i className="fab fa-instagram text-danger"></i>
                      </a>
                    </div>
                    <div className="bg-light-subtle p-3 rounded-3">
                      <p className="mb-0 text-muted small">
                        <i className="fas fa-hashtag text-primary me-1"></i>
                        #StarMicroInsurance #FinancialInclusion #Nepal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
