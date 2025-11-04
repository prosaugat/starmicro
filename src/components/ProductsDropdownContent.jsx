// src/components/ProductsDropdownContent.jsx
import { Link } from 'react-router-dom';

const ProductsDropdownContent = () => {
  const products=[
              {
                "title": "Motor Insurance",
                "icon": "fa-car",
                "description": "Affordable coverage for  vehicles against accidents, theft, fire, and natural disasters.",
                 path: "/products/motor-insurance"
              },
              {
                "title": "Property Micro Insurance",
                "icon": "fa-home",
                "description": "Protects homes, shops & small businesses from fire, flood, earthquake, and burglary.",
                 path: "/products/property-micro-insurance"
              },
              {
                "title": "Burglary Insurance",
                "icon": "fa-lock",
                "description": "Covers loss from burglary or housebreaking — ideal for homes, shops, and warehouses.",
                 path: "/products/burglary-insurance"
              },
              {
                "title": "Accident Insurance",
                "icon": "fa-shield",
                "description": "Financial support for accidental death, disability, or medical costs — simple & fast.",
                 path: "/products/accident-insurance"
              },
              {
                "title": "Marine Cargo Insurance",
                "icon": "fa-ship",
                "description": "Secure goods in transit — protects against damage, theft, or natural risks by sea, air, or land.",
                 path: "/products/marine-cargo-insurance"
              }
            ]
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
            {products.map((item, i) => (
              <div key={i} className="col-md-6">
                <Link to={item.path} className="product-card d-block">
                  <div className="d-flex gap-2 align-items-start">
                    <i className={`fa ${item.icon} fa-lg text-muted`}></i>
                    <div>
                      <h5 className="products-dropdown__product-title">{item.title}</h5>
                      <p className="text-muted small mb-0">{item.description}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdownContent;