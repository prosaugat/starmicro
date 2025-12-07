// src/pages/NotFoundPage.jsx

import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{
        minHeight: "80vh",
        padding: "2rem",
        marginTop: "60px",
      }}
    >
      {/* Animated Number */}
      <h1
        className="fw-bold"
        style={{
          fontSize: "8rem",
          color: "#e63946",
          animation: "bounce 1.5s infinite",
        }}
      >
        404
      </h1>

      {/* Message */}
      <h3 className="fw-semibold mb-md fs-h3">Oops! Page Not Found</h3>
      <p className="text-muted mb-md fs-body" style={{ maxWidth: "420px" }}>
        The page you’re trying to access doesn’t exist or has been moved. Please
        check the URL or return to a safe place.
      </p>

      {/* Back Home Button */}
      <Link
        to="/"
        className="btn btn-primary px-4 py-2 rounded-pill shadow-sm fs-body"
        style={{ backgroundColor: "#1d3557", border: "none" }}
      >
        ⬅ Back to Home
      </Link>

      {/* Extra small touch with animation */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
};

export default NotFoundPage;
