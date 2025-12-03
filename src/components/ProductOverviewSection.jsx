import React from "react";

// Reusable ProductOverviewSection Component
export default function ProductOverviewSection({ icon, titleLine1, titleLine2, paragraphs, bgColor = "rgba(230,166,0,0.1)" }) {
  return (
    <section
      className="overview-section"
      style={{
        padding: "40px 0 60px",
        backgroundColor: "white",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "250px 1fr",
            gap: "40px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "15px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                backgroundColor: bgColor,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#E6A600", // primaryGold
              }}
            >
              {icon}
            </div>

            <h2
              style={{
                fontSize: "1.8rem",
                color: "#1a1a1a", // textDark
                lineHeight: 1.2,
                fontWeight: 700,
              }}
            >
              {titleLine1}
              <br />
              {titleLine2}
            </h2>
          </div>

          <div>
            {paragraphs.map((text, idx) => (
              <p
                key={idx}
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.7,
                  marginBottom: "15px",
                  color: "#555", // textBody
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


