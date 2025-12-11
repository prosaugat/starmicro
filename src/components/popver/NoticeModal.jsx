import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import noticeImage from "../../assets/images/star-micro-finance-First-quarter_page-0001.jpg";

const NoticeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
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

  // Return null if modal is not open
  if (!isOpen) return null;

  return (
    // Overlay to catch outside clicks
    <section
      className="roadblock-overlay"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      {/* Modal content - stop click propagation so clicking inside doesn't close */}
      <div
        className="roadblock-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="roadblock__notice">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="skip-ad"
            aria-label="Close Notice Modal"
          >
            <i className="fas fa-times"></i>
          </button>

          {/* Image */}
          <div className="desktop-view">
            <img
              src={noticeImage}
              alt="Quarterly Financial Results Notice"
              className="w-full object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/1200x800/gray/white?text=Financial+Results+Notice";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeModal;
