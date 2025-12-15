// src/components/NoticeModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import api from "../../services/api";

const NoticeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const hasShownModal = useRef(false);

  useEffect(() => {
    hasShownModal.current = false;
  }, []);

  useEffect(() => {
    if (location.pathname === "/" && !hasShownModal.current) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      const fetchLatestPopup = async () => {
        try {
          const response = await api.get("/popup/latest");
          setPopupData(response.data);
        } catch (err) {
          console.error("Failed to fetch popup", err);
          setError("Notice temporarily unavailable.");
        } finally {
          setLoading(false);
        }
      };

      fetchLatestPopup();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    hasShownModal.current = true;
  };

  if (!isOpen) return null;

  if (loading) {
    return (
      <section className="roadblock-overlay" aria-live="polite">
        <div className="roadblock-wrap">
          <div className="roadblock__notice">
            <p>Loading notice...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="roadblock-overlay" onClick={handleClose}>
        <div className="roadblock-wrap" onClick={(e) => e.stopPropagation()}>
          <div className="roadblock__notice">
            <button onClick={handleClose} className="skip-ad" aria-label="Close">
              <i className="fas fa-times"></i>
            </button>
            <p>{error}</p>
          </div>
        </div>
      </section>
    );
  }

  // ✅ FIX: Convert is_active to number and compare
  const shouldShowImage = Number(popupData?.is_active) === 1;

  return (
    <section
      className="roadblock-overlay"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        className="roadblock-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="roadblock__notice">
          <button
            onClick={handleClose}
            className="skip-ad"
            aria-label="Close Notice Modal"
          >
            <i className="fas fa-times"></i>
          </button>

          {/* Title */}
          {/* <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
            {popupData.title}
          </h2> */}

          {shouldShowImage ? (
            <div className="desktop-view">
              <img
                src={`http://localhost:5000${popupData.image_url}`}
                alt={popupData.title}
                className="w-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/1200x800/gray/white?text=Notice+Unavailable";
                }}
              />
            </div>
          ) : (
            <div
              className="desktop-view"
              style={{
                padding: "20px",
                textAlign: "center",
                color: "#666",
                fontSize: "16px",
              }}
            >
              <p>Notice is currently hidden.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NoticeModal;