// src/components/ProductsDropdownContent.jsx

import { Link } from 'react-router-dom';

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
      <div className="row g-3"> {/* Reduced gap for compactness */}
        {products.map((item, i) => (
          <div key={i} className="col-12 col-md-6 col-lg-3"> {/* 4 items per row on lg+, 2 on md, 1 on mobile */}
            <div 
              className="product-card h-100 p-3 border-0 bg-light-subtle rounded-3"
              style={{ 
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
            >
              <Link
                to={item.path}
                className="text-decoration-none d-block h-100 text-dark"
                onClick={onLinkClick}
              >
                <div className="d-flex gap-2 align-items-start">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '36px', height: '36px', backgroundColor: 'rgba(0,123,255,0.1)' }}
                  >
                    <i className={`fa ${item.icon} text-black`}></i>
                  </div>
                  <div>
                    <h6 className="fw-semibold mb-1 fs-6">{item.title}</h6>
                    <p className="text-muted small mb-0">{item.description}</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsDropdownContent;