// src/components/ProductOptionsSection.jsx
import React from 'react';
import './css/ProductOptionsSection.module.css';

const ProductOptionsSection = ({ title, highlight = "", options, sectionType = "product-options-section" }) => {
  const bgDark = "#111111";
  const white = "#ffffff";
  const primaryGold = "#e6a600";
  const textGray = "#b3b3b3";
  const cardDark = "#1a1a1a";

  return (
    <section className={`${sectionType} py-5`} style={{
      backgroundColor: bgDark,
      color: white,
      backgroundImage: `
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
      `,
      backgroundSize: "40px 40px"
    }}>
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="text-white fw-bold" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
              {title}{" "}
              {highlight && <span style={{ color: primaryGold }}>{highlight}</span>}
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {options.map((card, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <div
                className="policy-card h-100"
                style={{
                  background: cardDark,
                  border: "1px solid #222",
                  borderRadius: "20px",
                  padding: "30px 25px",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.borderColor = primaryGold;
                  e.currentTarget.style.background = "#161616";
                  e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.borderColor = "#222";
                  e.currentTarget.style.background = cardDark;
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <div style={{
                  width: "50px",
                  height: "50px",
                  background: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: primaryGold,
                  marginBottom: "20px",
                  border: "1px solid rgba(255,255,255,0.05)"
                }}>
                  {card.icon}
                </div>

                <h3 className="fw-bold mb-3" style={{ fontSize: "1.25rem", color: white }}>
                  {card.title}
                  {card.mandatory && (
                    <span className="ms-2" style={{ 
                      fontSize: '0.75rem', 
                      backgroundColor: primaryGold, 
                      color: '#000', 
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontWeight: 500
                    }}>
                      Mandatory
                    </span>
                  )}
                </h3>

                <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: textGray, flexGrow: 1 }}>
                  {card.desc}
                </p>

                {card.link && (
                  <a
                    href={card.link}
                    className="mt-auto"
                    style={{
                      color: primaryGold,
                      fontWeight: "600",
                      textDecoration: "none"
                    }}
                  >
                    Learn More →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductOptionsSection;