// src/components/NoticeModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import api from "../../services/api";
import { getMediaUrl } from "../../utils/urls";

const NoticeModal = () => {
  const [visiblePopup, setVisiblePopup] = useState(null);
  const [validPopups, setValidPopups] = useState([]); // Only popups with working images
  const location = useLocation();
  const hasInitialized = useRef(false);
  const currentIndex = useRef(0);

  // Initialize once on homepage load
  useEffect(() => {
    if (location.pathname === "/" && !hasInitialized.current) {
      hasInitialized.current = true;
      loadAndValidatePopups();
    }
  }, [location.pathname]);

  // Handle body overflow when modal is open
  useEffect(() => {
    if (visiblePopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [visiblePopup]);

  // Preload image and return true if successful
  const preloadImage = (url) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  };

  // Fetch popups and preload images
  const loadAndValidatePopups = async () => {
    try {
      const response = await api.get("/popup");
      const popups = response.data;

      if (!Array.isArray(popups) || popups.length === 0) {
        return; // Nothing to show
      }

      // Validate each popup by preloading its image
      const validated = [];
      for (const popup of popups) {
        if (!popup.image_url) continue;
        const fullUrl = getMediaUrl(popup.image_url);
        const loaded = await preloadImage(fullUrl);
        if (loaded) {
          validated.push({ ...popup, fullImageUrl: fullUrl });
        }
      }

      if (validated.length > 0) {
        setValidPopups(validated);
        currentIndex.current = 0;
        setVisiblePopup(validated[0]);
      }
    } catch (err) {
      console.warn("Failed to load popups:", err.message || err);
      // Silently skip — no modal shown
    }
  };

  const handleClose = () => {
    const nextIndex = currentIndex.current + 1;
    if (nextIndex < validPopups.length) {
      currentIndex.current = nextIndex;
      setVisiblePopup(validPopups[nextIndex]);
    } else {
      setVisiblePopup(null);
    }
  };

  if (!visiblePopup) return null;

  return (
    <section
      className="roadblock-overlay"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div className="roadblock-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="roadblock__notice">
          <button
            onClick={handleClose}
            className="skip-ad"
            aria-label="Close notice"
          >
            <i className="fas fa-times"></i>
          </button>
          <div className="desktop-view">
            <img
              src={visiblePopup.fullImageUrl}
              alt={visiblePopup.title || "Notice"}
              className="w-full object-contain"
              // Image already preloaded, so no onError needed
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeModal;