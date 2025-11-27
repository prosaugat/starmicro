// src/components/IntroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import nrc from "../assets/images/Nre.png";
import nia from "../assets/images/NIA.png";

const IntroSection = () => (
  <section className="hero-section py-5 px-3" style={{ backgroundColor: "#fff" }}>
    <div className="container">
      {/* Main Container for Horizontal Layout */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-4">

        {/* Left Column: Authorized By */}
        <div className="d-flex flex-column align-items-center gap-2 flex-grow-1">
          <h4 className="text-uppercase fw-bold text-muted mb-3" style={{ fontSize: "0.85rem" }}>
            AUTHORIZED & REGULATED BY
          </h4>
          <div className="d-flex flex-column align-items-center gap-2">
            <img
              src={nia}
              alt="Nepal Insurance Authority"
              className="partner-logo"
              title="Nepal Insurance Authority"
              style={{ height: "60px", transition: "transform 0.3s ease" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            />
            <span className="text-dark fw-medium text-center" style={{ fontSize: "0.9rem" }}>
              Nepal Insurance Authority
            </span>
          </div>
        </div>

        {/* Vertical Divider (Optional but recommended for visual separation) */}
        <div className="vr d-none d-md-block" style={{ height: "auto", color: "black" }}></div>

        {/* Right Column: Reinsurance Partners */}
        <div className="d-flex flex-column align-items-center gap-2 flex-grow-1">
          <h4 className="text-uppercase fw-bold text-muted mb-3" style={{ fontSize: "0.85rem" }}>
            REINSURANCE PARTNERS
          </h4>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {/* Nepal Reinsurance Company */}
            <div className="d-flex flex-column align-items-center gap-2">
              <img
                src={nrc}
                alt="Nepal Reinsurance Company"
                className="partner-logo"
                title="Nepal Reinsurance Company Ltd."
                style={{ height: "60px", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              />
              <span className="text-dark fw-medium text-center" style={{ fontSize: "0.9rem" }}>
                Nepal Reinsurance Company
              </span>
            </div>
            <div className="vr d-none d-md-block" style={{ height: "auto", color: "transparent" }}></div>
            {/* Himalayan Reinsurance Limited */}
            <div className="d-flex flex-column align-items-center gap-2">
              <img
                src="https://himalayanre.com/wp-content/uploads/2025/04/Layer_1.svg"
                alt="Himalayan Reinsurance"
                className="partner-logo"
                title="Himalayan Reinsurance Limited"
                style={{ height: "60px", transition: "transform 0.3s ease" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              />
              <span className="text-dark fw-medium text-center" style={{ fontSize: "0.9rem" }}>
                Himalayan Reinsurance
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default IntroSection;