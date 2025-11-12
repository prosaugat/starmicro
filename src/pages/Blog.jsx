import React, { useEffect, useState } from "react";
import SEO from '../components/SEO';
import axios from "axios";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs")
      .then((res) => setBlogs(res.data))
      .catch(() => setBlogs([]));
  }, []);

  return (
    <div className="page-blog">
      <SEO
        title="Blog"
        description="Stay updated with the latest news, tips, and insights on insurance."
      />
      <div className="container py-5 px-3" style={{ marginTop: '90px' }}>
        <h2 className="blog-page__title text-center fw-bold mb-5 fs-2">
          Latest Articles & Updates
        </h2>

        {blogs.length > 0 ? (
          <div className="row g-4">
            {blogs.map((b, i) => (
              <div key={i} className="col-12 col-md-6 col-lg-4">
                <div className="blog-card card h-100 shadow-sm border-0">
                  <img
                    src={b.image || "https://via.placeholder.com/400x250?text=Blog+Image"}
                    alt={b.title}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="blog-card__title fw-semibold">{b.title}</h5>
                    <p className="blog-card__excerpt small">{b.excerpt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="blog-page__empty text-center fs-5">
            Blogs coming soon...
          </p>
        )}
      </div>
    </div>
  );
};

export default Blog; 