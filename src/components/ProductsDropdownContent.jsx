// src/components/ProductsDropdownContent.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductsDropdownContent = () => {
  return (
    <div className="products-dropdown-content">
      <div className="row g-3"> {/* Tighter row gap */}
        {/* Left Column: Why People Trust Us */}
        <div className="col-md-4">
          <h3 className="products-dropdown__heading">Why People Trust Us:</h3>
          <h4 className="products-dropdown__subheading">
            Tailored Protection, Transparent Policies, Unmatched Care.
          </h4>

          {/* Single Diamond Image */}
          <div className="single-diamond-image mb-3">
            <img
              src="https://nepalmicro.com/site/img/titlepic-1-1.png"
              alt="Trusted by customers"
              className="diamond-img"
            />
          </div>

          <p className="text-muted small mb-3">
            Choose Nepal Micro Insurance for personalized coverage, transparent policies, and exceptional service...
          </p>

          <Link to="/products" className="products-dropdown__btn">
            View all Services →
          </Link>
        </div>

        {/* Right Columns: Products in Small Cards */}
        <div className="col-md-8">
          <div className="row g-2"> {/* Very tight gap */}
            {/* Product Cards */}
            {[
              { icon: "fa-car", title: "Private Vehicle", desc: "Private vehicle micro insurance" },
              { icon: "fa-fingerprint", title: "Burglary / Theft", desc: "Burglary/ theft micro insurance" },
              { icon: "fa-truck", title: "Commercial", desc: "Commercial vehicle" },
              { icon: "fa-running", title: "Accidental", desc: "Accidental Micro Insurance" },
            ].map((item, i) => (
              <div key={i} className="col-md-6">
                <div className="product-card">
                  <div className="d-flex gap-2 align-items-start">
                    <i className={`fa ${item.icon} fa-lg text-muted`}></i>
                    <div>
                      <h5 className="products-dropdown__product-title">{item.title}</h5>
                      <p className="text-muted small mb-0">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdownContent;