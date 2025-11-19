import React from 'react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';

// Define your SVG icons as strings
const motorIconSvg = `
  <svg fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
    <circle cx="7" cy="17" r="2"/>
    <circle cx="17" cy="17" r="2"/>
  </svg>
`;

const propertyIconSvg = `
  <svg fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
`;

const burglaryIconSvg = `
  <svg fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    <circle cx="12" cy="16" r="1"/>
  </svg>
`;

const accidentIconSvg = `
  <svg fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
`;


const Products = () => {
  const products = [
    {
      title: "Motor Insurance",
      iconSvg: motorIconSvg,
      description:
        "Comprehensive coverage for your vehicle against accidents, theft, and damages. Drive with confidence knowing you're fully protected.",
      path: "/products/motor-insurance",
    },
    {
      title: "Property Insurance",
      iconSvg: propertyIconSvg,
      description:
        "Safeguard your home and assets from fire, natural disasters, and unforeseen events. Your property deserves the best protection.",
      path: "/products/property-insurance",
    },
    {
      title: "Burglary Insurance",
      iconSvg: burglaryIconSvg,
      description:
        "Protect your valuables and possessions from theft and burglary. Secure your belongings with comprehensive coverage you can trust.",
      path: "/products/burglary-insurance",
    },
    {
      title: "Accidental Insurance",
      iconSvg: accidentIconSvg,
      description:
        "Financial protection against unexpected accidents and injuries. Stay covered with comprehensive personal accident insurance plans.",
      path: "/products/accident-insurance",
    },
   
  ];
  
  return (
    <div className="page-products">
      <SEO
        title="Insurance Products"
        description="Explore our range of non-life insurance products tailored for you."
      />

      {/* Header Section */}
      <section
        className="py-5 py-md-6"
        style={{
          background: "linear-gradient(135deg, #faf8f3 0%, #ffffff 100%)",
        }}
      >
        <div className="container" style={{marginTop:'90px'}}>
          <div className="text-center mb-5">
            <h1
              className="display-4 fw-bold mb-3"
              style={{
                fontSize: "3.5rem",
                fontWeight: 700,
                color: "#000",
                letterSpacing: "-1px",
              }}
            >
             Our <span className="text-warning">Insured Products</span>
            </h1>
            <p
              className="lead"
              style={{
                fontSize: "1.3rem",
                color: "#666",
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              Protect what matters most with our tailored insurance products designed for your peace of mind
            </p>
          </div>

          {/* Products Grid - MODIFIED FOR DESKTOP STRUCTURE */}
          <div
            className="row g-4 mb-4"
            style={{
              display: "grid",
              gap: "30px",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              "@media (minWidth: 1200px)": {
                gridTemplateColumns: "repeat(5, 1fr)",
                justifyContent: "center",
              },
            }}
          >
            {products.map((product, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <ProductCard
                  title={product.title}
                  iconSvg={product.iconSvg}
                  description={product.description}
                  linkTo={product.path}
                />
              </div>
            ))}
          </div>
          
        </div>
      </section>
    </div>
  );
};

export default Products;
