// src/components/HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => (
  <section className="hero-section py-5 text-center px-3">
    <div className="container">
      {/* Badge */}
      <motion.div
        className="hero-badge d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="me-1"
          aria-hidden="true"
        >
          <path d="M21.801 10A10 10 0 1 1 17 3.335" />
          <path d="m9 11 3 3L22 4" />
        </svg>
        <span className="fw-medium small">
          Approved by Nepal Insurance Authority
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        className="hero-title fw-bold mb-3 display-5"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Affordable Insurance for Every Nepali
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="hero-subtitle lead mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Bringing insurance to low-income and marginalized communities across
        Nepal. Simpler, cheaper, and more accessible protection for your life
        and property.
      </motion.p>
    </div>
  </section>
);

export default HeroSection;