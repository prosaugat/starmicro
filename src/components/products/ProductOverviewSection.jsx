// src/components/ProductOverviewSection.jsx
import React from 'react';

const ProductOverviewSection = ({ icon, titleLine1, titleLine2, paragraphs, bgColor = "rgba(230,166,0,0.1)" }) => {
  return (
    <section className="overview-section py-5 py-md-6" style={{ backgroundColor: "white", borderBottom: "1px solid #f0f0f0" }}>
      <div className="container">
        <div className="row align-items-start g-4">
          <div className="col-md-4">
            <div className="d-flex flex-column align-items-start gap-3">
              <div style={{
                width: "60px",
                height: "60px",
                backgroundColor: bgColor,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#E6A600"
              }}>
                {icon}
              </div>
              <h2 className="fw-bold mb-0" style={{ fontSize: "1.8rem", color: "#1a1a1a", lineHeight: 1.2 }}>
                {titleLine1}
                <br />
                {titleLine2}
              </h2>
            </div>
          </div>
          <div className="col-md-8">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="fs-5 mb-4 text-muted" style={{ lineHeight: 1.7 }}>
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverviewSection;