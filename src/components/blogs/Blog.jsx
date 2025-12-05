import { useState, useEffect } from "react";
import SEO from "../SEO";
import axios from "axios";
import HeroSection from "../../components/heros/HeroSection";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Fetch blog data from API
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs")
      .then((res) => {
        // Add category, author, and other fields if missing in API response
        const formattedBlogs = res.data.map((blog) => ({
          ...blog,
          category: blog.category || "News",
          author: blog.author || "Admin",
          authorRole: blog.authorRole || "Content Writer",
          date: blog.date || new Date().toISOString(),
          readTime: blog.readTime || "3 min read",
          featured: blog.featured || false,
          tags: blog.tags || ["insurance", "updates"],
        }));
        setBlogs(formattedBlogs);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setError("Failed to load blog posts. Please try again later.");
        setLoading(false);
      });
  }, []);

  // Get categories from blog data
  const categories = ["All", ...new Set(blogs.map((blog) => blog.category))];

  // Filter and search blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch = searchTerm
      ? blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  // Get featured posts
  const featuredPosts = filteredBlogs
    .filter((post) => post.featured)
    .slice(0, 2);

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredBlogs.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100">
      {/* Hero Section */}

      <HeroSection
        title="Blog & News"
        subtitle="Stay informed about the latest developments in microinsurance, community impact stories, 
                and product updates from Star Micro Insurance."
      />

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-5 bg-light-subtle">
          <div className="container">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h2 className="fw-bold fs-2">Featured Stories</h2>
              <a
                href="/blog"
                className="link-primary text-decoration-none fw-medium"
              >
                View All <i className="fas fa-arrow-right ms-1"></i>
              </a>
            </div>
            <div className="row g-4">
              {featuredPosts.map((post) => (
                <div key={post.id} className="col-lg-6">
                  <div
                    className="card border-0 rounded-4 overflow-hidden h-100 shadow-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow =
                        "0 10px 25px rgba(0,0,0,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow =
                        "0 2px 10px rgba(0,0,0,0.05)";
                    }}
                  >
                    <div className="row g-0">
                      <div className="col-md-5">
                        <div
                          className="position-relative"
                          style={{ height: "200px" }}
                        >
                          <img
                            src={
                              post.image ||
                              "https://via.placeholder.com/400x250?text=Blog+Image"
                            }
                            alt={post.title}
                            className="w-100 h-100 object-fit-cover"
                          />
                          <div className="position-absolute top-0 start-0 bg-warning text-dark px-2 py-1 fs-small fw-medium">
                            {post.category}
                          </div>
                        </div>
                      </div>
                      <div className="col-md-7">
                        <div className="card-body d-flex flex-column p-4">
                          <div className="d-flex align-items-center mb-3">
                            <span className="badge bg-light text-dark border">
                              {formatDate(post.date)}
                            </span>
                            <span className="ms-3 text-muted small">
                              {post.readTime}
                            </span>
                          </div>
                          <h3 className="card-title fs-4 fw-bold mb-2">
                            <a
                              href={`/blog/${post.id}`}
                              className="text-decoration-none text-dark"
                            >
                              {post.title}
                            </a>
                          </h3>
                          <p className="card-text text-muted mb-3">
                            {post.excerpt}
                          </p>
                          <div className="mt-auto d-flex align-items-center">
                            <div className="me-3">
                              <div
                                className="bg-light rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: "40px", height: "40px" }}
                              >
                                <span className="fw-bold text-primary">
                                  {post.author.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div>
                              <h6 className="mb-0 fw-semibold">
                                {post.author}
                              </h6>
                              <small className="text-muted">
                                {post.authorRole}
                              </small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Content Section with Sidebar */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Blog Posts */}
            <div className="col-lg-8">
              {/* Search and Filter */}
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                <div className="d-flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      className={`btn ${
                        selectedCategory === category
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <div className="position-relative" style={{ width: "250px" }}>
                  <input
                    type="text"
                    className="form-control ps-4"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <i className="fas fa-search position-absolute top-50 start-3 translate-middle-y text-muted"></i>
                </div>
              </div>

              {/* Blog Posts Grid */}
              <div className="vstack gap-4">
                {currentPosts.length > 0 ? (
                  currentPosts.map((post) => (
                    <div
                      key={post.id}
                      className="card border-0 shadow-sm rounded-4 overflow-hidden position-relative"
                      style={{
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        (window.location.href = `/blog/${post.id}`)
                      }
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 5px 15px rgba(0,0,0,0.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "none";
                        e.currentTarget.style.boxShadow =
                          "0 2px 8px rgba(0,0,0,0.08)";
                      }}
                    >
                      <div className="row g-0">
                        <div className="col-md-4">
                          <div
                            className="position-relative overflow-hidden"
                            style={{ height: "200px" }}
                          >
                            <img
                              src={
                                post.image ||
                                "https://via.placeholder.com/400x250?text=Blog+Image"
                              }
                              alt={post.title}
                              className="w-100 h-100 object-fit-cover"
                            />
                            <div className="position-absolute top-0 start-0 bg-warning text-dark px-2 py-1 fs-small fw-medium">
                              {post.category}
                            </div>
                          </div>
                        </div>
                        <div className="col-md-8">
                          <div className="card-body p-4">
                            <div className="d-flex align-items-center mb-2">
                              <span className="badge bg-light text-dark border">
                                {formatDate(post.date)}
                              </span>
                              <span className="ms-3 text-muted small">
                                {post.readTime}
                              </span>
                            </div>
                            <h3 className="card-title fs-4 fw-bold mb-2">
                              {post.title}
                            </h3>
                            <p className="card-text text-muted mb-3">
                              {post.excerpt}
                            </p>
                            <div className="d-flex align-items-center">
                              <div className="me-3">
                                <div
                                  className="bg-light rounded-circle d-flex align-items-center justify-content-center"
                                  style={{ width: "36px", height: "36px" }}
                                >
                                  <span className="fw-bold text-primary">
                                    {post.author.charAt(0)}
                                  </span>
                                </div>
                              </div>
                              <div>
                                <h6 className="mb-0 fw-semibold">
                                  {post.author}
                                </h6>
                                <small className="text-muted">
                                  {post.authorRole}
                                </small>
                              </div>
                            </div>
                            <div className="position-absolute bottom-0 end-0 p-3">
                              <i className="fas fa-arrow-right text-primary fs-4"></i>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-5">
                    <i className="fas fa-newspaper fs-1 text-muted mb-3 d-block"></i>
                    <h4 className="text-muted">No articles found</h4>
                    <p className="text-muted">
                      Try adjusting your search or filter criteria
                    </p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {filteredBlogs.length > postsPerPage && (
                <div className="d-flex justify-content-center mt-5">
                  <nav aria-label="Blog posts pagination">
                    <ul className="pagination pagination-lg">
                      <li
                        className={`page-item ${
                          currentPage === 1 ? "disabled" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => paginate(currentPage - 1)}
                          aria-disabled={currentPage === 1}
                        >
                          <i className="fas fa-chevron-left"></i>
                        </button>
                      </li>
                      {Array.from({ length: totalPages }, (_, i) => (
                        <li
                          key={i + 1}
                          className={`page-item ${
                            currentPage === i + 1 ? "active" : ""
                          }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => paginate(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li
                        className={`page-item ${
                          currentPage === totalPages ? "disabled" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => paginate(currentPage + 1)}
                          aria-disabled={currentPage === totalPages}
                        >
                          <i className="fas fa-chevron-right"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="py-5  text-white"
        style={{
          background: "#e6a600",
        }}
      >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-7 mb-4 mb-lg-0">
              <h2 className="fw-bold fs-2 mb-3">
                Have Questions About Our Services?
              </h2>
              <p className="lead opacity-90 mb-0">
                Our team of experts is ready to help you find the right
                insurance solutions for your needs.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a
                href="/contact"
                className="btn btn-light btn-lg rounded-pill px-4 py-3 fw-bold fs-5"
                style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}
              >
                Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
