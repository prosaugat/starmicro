import { useState, useEffect } from "react";
import SEO from '../components/SEO';
import axios from "axios";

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
        const formattedBlogs = res.data.map(blog => ({
          ...blog,
          category: blog.category || "News",
          author: blog.author || "Admin",
          authorRole: blog.authorRole || "Content Writer",
          date: blog.date || new Date().toISOString(),
          readTime: blog.readTime || "3 min read",
          featured: blog.featured || false,
          tags: blog.tags || ["insurance", "updates"]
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
  const categories = ["All", ...new Set(blogs.map(blog => blog.category))];

  // Filter and search blogs
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch = searchTerm 
      ? blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) || 
        blog.category.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  // Get featured posts
  const featuredPosts = filteredBlogs.filter(post => post.featured).slice(0, 2);

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredBlogs.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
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
    <div className="blog-page bg-light">
      <SEO
        title="Blog & News"
        description="Stay updated with the latest news, insights, and resources on microinsurance and financial protection."
      />
      
      
      {/* Hero Section */}
      <section className="blog-hero position-relative overflow-hidden text-white py-5" 
        style={{ 
          background: "linear-gradient(90deg, #0d6efd, #20c997)",
          minHeight: '300px'
        }}>
        <div className="container position-relative z-2" style={{marginTop:'90px'}}>
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-4 fw-bold mb-3">Blog & News</h1>
              <p className="lead opacity-90">
                Stay informed about the latest developments in microinsurance, community impact stories, 
                and product updates from Star Micro Insurance.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a href="/contact" className="btn btn-light btn-lg rounded-pill px-4 py-2 fw-medium">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="position-absolute bottom-0 start-0 w-100 overflow-hidden z-1" style={{ height: '120px' }}>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120H1440V0C1260 60 1080 60 900 30C720 0 540 60 360 30C180 0 90 30 0 120Z" fill="white" fillOpacity="0.15"/>
          </svg>
        </div>
      </section>

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-5 bg-light-subtle">
          <div className="container">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h2 className="fw-bold fs-2">Featured Stories</h2>
              <a href="/blog" className="link-primary text-decoration-none fw-medium">
                View All <i className="fas fa-arrow-right ms-1"></i>
              </a>
            </div>
            <div className="row g-4">
              {featuredPosts.map((post) => (
                <div key={post.id} className="col-lg-6">
                  <div 
                    className="card border-0 rounded-4 overflow-hidden h-100 shadow-sm"
                    style={{ 
                      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                    }}
                  >
                    <div className="row g-0">
                      <div className="col-md-5">
                        <div className="position-relative" style={{ height: '200px' }}>
                          <img 
                            src={post.image || "https://via.placeholder.com/400x250?text=Blog+Image"} 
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
                            <span className="badge bg-light text-dark border">{formatDate(post.date)}</span>
                            <span className="ms-3 text-muted small">{post.readTime}</span>
                          </div>
                          <h3 className="card-title fs-4 fw-bold mb-2">
                            <a href={`/blog/${post.id}`} className="text-decoration-none text-dark">{post.title}</a>
                          </h3>
                          <p className="card-text text-muted mb-3">{post.excerpt}</p>
                          <div className="mt-auto d-flex align-items-center">
                            <div className="me-3">
                              <div className="bg-light rounded-circle d-flex align-items-center justify-content-center" 
                                style={{ width: '40px', height: '40px' }}>
                                <span className="fw-bold text-primary">{post.author.charAt(0)}</span>
                              </div>
                            </div>
                            <div>
                              <h6 className="mb-0 fw-semibold">{post.author}</h6>
                              <small className="text-muted">{post.authorRole}</small>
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
                      className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <div className="position-relative" style={{ width: '250px' }}>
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
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                      }}
                      onClick={() => window.location.href = `/blog/${post.id}`}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'none';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                      }}
                    >
                      <div className="row g-0">
                        <div className="col-md-4">
                          <div className="position-relative overflow-hidden" style={{ height: '200px' }}>
                            <img 
                              src={post.image || "https://via.placeholder.com/400x250?text=Blog+Image"} 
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
                              <span className="badge bg-light text-dark border">{formatDate(post.date)}</span>
                              <span className="ms-3 text-muted small">{post.readTime}</span>
                            </div>
                            <h3 className="card-title fs-4 fw-bold mb-2">{post.title}</h3>
                            <p className="card-text text-muted mb-3">{post.excerpt}</p>
                            <div className="d-flex align-items-center">
                              <div className="me-3">
                                <div className="bg-light rounded-circle d-flex align-items-center justify-content-center" 
                                  style={{ width: '36px', height: '36px' }}>
                                  <span className="fw-bold text-primary">{post.author.charAt(0)}</span>
                                </div>
                              </div>
                              <div>
                                <h6 className="mb-0 fw-semibold">{post.author}</h6>
                                <small className="text-muted">{post.authorRole}</small>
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
                    <p className="text-muted">Try adjusting your search or filter criteria</p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {filteredBlogs.length > postsPerPage && (
                <div className="d-flex justify-content-center mt-5">
                  <nav aria-label="Blog posts pagination">
                    <ul className="pagination pagination-lg">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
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
                          className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                        >
                          <button 
                            className="page-link" 
                            onClick={() => paginate(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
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

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="sticky-top" style={{ top: '100px' }}>
                {/* Newsletter Signup */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                  <div className="card-body p-4" style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #20c997 100%)' }}>
                    <h3 className="text-white fw-bold mb-3">Subscribe to Our Newsletter</h3>
                    <p className="text-white-50 mb-4">Get the latest news, articles, and resources sent straight to your inbox every month.</p>
                    <form onSubmit={(e) => e.preventDefault()}>
                      <div className="input-group mb-3">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Your email address"
                          aria-label="Email address"
                        />
                      </div>
                      <button type="submit" className="btn btn-light w-100 fw-medium rounded-pill">
                        Subscribe
                      </button>
                    </form>
                  </div>
                </div>

                {/* Popular Categories */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Popular Categories
                  </div>
                  <div className="card-body p-0">
                    <ul className="list-group list-group-flush">
                      {categories.slice(1).map((category) => (
                        <li 
                          key={category}
                          className="list-group-item d-flex justify-content-between align-items-center py-3 px-4 cursor-pointer"
                          onClick={() => setSelectedCategory(category)}
                          style={{ 
                            cursor: 'pointer',
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                        >
                          <div className="d-flex align-items-center">
                            <i className="fas fa-folder me-3 text-primary"></i>
                            <span>{category}</span>
                          </div>
                          <span className="badge bg-primary rounded-pill">
                            {blogs.filter(blog => blog.category === category).length}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Recent Articles
                  </div>
                  <div className="card-body p-0">
                    <ul className="list-group list-group-flush">
                      {blogs.slice(0, 4).map((post) => (
                        <li 
                          key={post.id}
                          className="list-group-item py-3 px-4 cursor-pointer"
                          onClick={() => window.location.href = `/blog/${post.id}`}
                          style={{ 
                            cursor: 'pointer',
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                        >
                          <div className="d-flex align-items-start gap-3">
                            <div style={{ width: '70px', height: '70px', flexShrink: 0, overflow: 'hidden' }}>
                              <img 
                                src={post.image || "https://via.placeholder.com/70x70?text=Blog"} 
                                alt={post.title} 
                                className="w-100 h-100 object-fit-cover rounded"
                              />
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="fw-semibold mb-1 fs-6">{post.title}</h6>
                              <div className="d-flex align-items-center">
                                <span className="badge bg-light text-dark border fs-tiny">{formatDate(post.date)}</span>
                                <span className="ms-2 text-muted small">{post.readTime}</span>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tags */}
                <div className="card border-0 shadow-sm rounded-4">
                  <div className="card-header bg-white border-0 py-3 px-4 fw-bold fs-5">
                    Tags
                  </div>
                  <div className="card-body p-4">
                    <div className="d-flex flex-wrap gap-2">
                      {["Microinsurance", "Rural Development", "Climate Risk", "Digital Banking", "Community Support", "Healthcare", "Financial Literacy"].map((tag) => (
                        <span 
                          key={tag}
                          className="badge bg-light text-dark border fs-small py-2 px-3 cursor-pointer"
                          style={{ 
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#0d6efd';
                            e.currentTarget.style.color = 'white';
                            e.currentTarget.style.borderColor = '#0d6efd';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#f8f9fa';
                            e.currentTarget.style.color = 'inherit';
                            e.currentTarget.style.borderColor = '#e9ecef';
                          }}
                          onClick={() => setSearchTerm(tag)}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-7 mb-4 mb-lg-0">
              <h2 className="fw-bold fs-2 mb-3">Have Questions About Our Services?</h2>
              <p className="lead opacity-90 mb-0">Our team of experts is ready to help you find the right insurance solutions for your needs.</p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a 
                href="/contact" 
                className="btn btn-light btn-lg rounded-pill px-4 py-3 fw-bold fs-5"
                style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}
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