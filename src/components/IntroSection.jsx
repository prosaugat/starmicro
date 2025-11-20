// src/components/IntroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import nrc from "../assets/images/Nre.png";
import nia from "../assets/images/NIA.png";

const IntroSection = () => (
  <section className="hero-section py-5 text-center px-3" style={{ backgroundColor: "#fff" }}>
    <div className="container">

      {/* Badge with vibrant colors */}
      <motion.div
        className="hero-badge d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill mb-4 border border-warning"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D4AF37" // Gold color matching your logo
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="me-1"
          aria-hidden="true"
        >
          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
          <path d="m9 11 3 3L22 4" />
        </svg>
        <span className="fw-bold small text-dark">
          Approved by Nepal Insurance Authority
        </span>
      </motion.div>

      {/* Authorized By */}
      <div className="d-flex flex-column align-items-center gap-3 mb-5">
        <h3 className="text-uppercase fw-bold" style={{ color: "black" }}>
          Authorized & Regulated By
        </h3>

        <div className="d-flex gap-4 align-items-center">
          <img
            src={nia}
            alt="Nepal Insurance Authority"
            className="partner-logo"
            title="Nepal Insurance Authority"
            style={{ height: "60px", transition: "transform 0.3s ease" }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          />
        </div>
      </div>

      {/* Partner Strip Section */}
      <div className="text-center">
        <div className="d-flex flex-column align-items-center gap-3">
          <h3 className="text-uppercase fw-bold" style={{ color: "black" }}>
            Reinsurance Partners / Strategic Partners
          </h3>

          <div className="d-flex gap-5 align-items-start flex-wrap justify-content-center">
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
              <span className="text-dark fw-medium" style={{ fontSize: "0.9rem" }}>
                Nepal Reinsurance Company
              </span>
            </div>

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
              <span className="text-dark fw-medium" style={{ fontSize: "0.9rem" }}>
                Himalayan Reinsurance Limited
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default IntroSection;