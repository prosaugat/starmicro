// src/components/ProductOptionsSection.jsx
import React from 'react';
import './css/ProductOptionsSection.module.css';

const ProductOptionsSection = ({
  title,
  highlight = "",
  options,
  sectionType = "product-options-section" // can be policy-container, ideal-for, motor-option
}) => {
  // shared color palette
  const bgDark = "#111111";
  const white = "#ffffff";
  const primaryGold = "#e6a600";
  const textGray = "#b3b3b3";
  const cardDark = "#1a1a1a";

  return (
    <section
      className={sectionType}
      style={{
        padding: "80px 0 100px",
        backgroundColor: bgDark,
        color: white,
        position: "relative",
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Title */}
        <h2
          className="text-white"
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "60px",
            fontWeight: 700,
          }}
        >
          {title}{" "}
          {highlight && (
            <span style={{ color: primaryGold }}>{highlight}</span>
          )}
        </h2>

        {/* GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "30px",
          }}
        >
          {options.map((card, idx) => (
            <div
              key={idx}
              className="policy-card"
              style={{
                background: cardDark,
                border: "1px solid #222",
                borderRadius: "20px",
                padding: "40px 30px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.borderColor = primaryGold;
                e.currentTarget.style.background = "#161616";
                e.currentTarget.style.boxShadow =
                  "0 20px 50px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.borderColor = "#222";
                e.currentTarget.style.background = cardDark;
                e.currentTarget.style.boxShadow = "";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  background: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: primaryGold,
                  marginBottom: "25px",
                  border: "1px solid rgba(255,255,255,0.05)",
                  transition: "all 0.3s ease",
                }}
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "1.3rem",
                  marginBottom: "15px",
                  lineHeight: 1.4,
                  color: white,
                  fontWeight: 700,
                }}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  color: textGray,
                  flexGrow: 1,
                }}
              >
                {card.desc}
              </p>

              {/* Optional link */}
              {card.link && (
                <a
                  href={card.link}
                  style={{
                    marginTop: "20px",
                    color: primaryGold,
                    fontWeight: "600",
                    textDecoration: "none",
                  }}
                >
                  Learn More →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductOptionsSection;
