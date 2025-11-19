// src/components/ProductsDropdownContent.jsx
import { Link } from 'react-router-dom';
import trust from '../assets/images/trust.jpeg';

const ProductsDropdownContent = ({ onLinkClick }) => {
  const products = [
    {
      "title": "Motor Insurance",
      "icon": "fa-car",
      "description": "Affordable coverage for vehicles against accidents, theft, fire, and natural disasters.",
      "path": "/products/motor-insurance"
    },
    {
      "title": "Property Micro Insurance",
      "icon": "fa-home",
      "description": "Protects homes, shops & small businesses from fire, flood, earthquake, and burglary.",
      "path": "/products/property-micro-insurance"
    },
    {
      "title": "Burglary Insurance",
      "icon": "fa-lock",
      "description": "Covers loss from burglary or housebreaking — ideal for homes, shops, and warehouses.",
      "path": "/products/burglary-insurance"
    },
    {
      "title": "Accident Insurance",
      "icon": "fa-shield",
      "description": "Financial support for accidental death, disability, or medical costs — simple & fast.",
      "path": "/products/accident-insurance"
    },
    
  ];

  return (
    <div className="products-dropdown-content">
      <div className="row g-3">
        {/* Left Column: Why People Trust Us */}
        <div className="col-md-4">
          <h3 className="products-dropdown__heading text-primary fw-bold">Why People Trust Us:</h3>
          <h4 className="products-dropdown__subheading mt-2">
            Tailored Protection, Transparent Policies, Unmatched Care.
          </h4>

          {/* Single Diamond Image */}
          <div className="single-diamond-image mb-3">
            <img
              src={trust}
              alt="Trusted by customers"
              className="diamond-img img-fluid rounded shadow-sm"
              style={{ maxHeight: '200px', objectFit: 'cover' }}
            />
          </div>

          <p className="text-muted small mb-3">
            Choose Star Micro Insurance for personalized coverage, transparent policies, and exceptional service...
          </p>

          <Link
            to="/products"
            className="btn btn-primary rounded-pill px-4 py-2"
            onClick={onLinkClick}
          >
            View all Services
          </Link>
        </div>

        {/* Right Columns: Products in Modern Cards */}
        <div className="col-md-8">
          <div className="row g-3">
            {/* Product Cards */}
            {products.map((item, i) => (
              <div key={i} className="col-md-6">
                <div className="product-card h-100 p-3 border-0 bg-light-subtle rounded-3 transition-all"
                     style={{ 
                       boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                       transition: 'all 0.3s ease',
                       cursor: 'pointer'
                     }}
                     onMouseEnter={(e) => {
                       e.target.style.transform = 'translateY(-5px)';
                       e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                     }}
                     onMouseLeave={(e) => {
                       e.target.style.transform = 'translateY(0)';
                       e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                     }}>
                  <Link
                    to={item.path}
                    className="text-decoration-none d-block h-100"
                    onClick={onLinkClick}
                  >
                    <div className="d-flex gap-3 align-items-start">
                      <div className=" rounded-circle d-flex align-items-center justify-content-center"
                           style={{ width: '40px', height: '40px' }}>
                        <i className={`fa ${item.icon} text-primary`}></i>
                      </div>
                      <div>
                        <h5 className="product-title mb-2 fw-semibold">{item.title}</h5>
                        <p className="text-muted small mb-0">{item.description}</p>
                      </div>
                    </div>
                  </Link>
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