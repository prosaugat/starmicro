import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import noticeImage from '../../assets/images/star-micro-finance-First-quarter_page-0001.jpg';

const NoticeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef(null);
  const location = useLocation();
  const hasShownModal = useRef(false);

  useEffect(() => {
    hasShownModal.current = false;
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && !hasShownModal.current) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    hasShownModal.current = true;
  };

  if (!isOpen) return null;

  return (
    <section className="roadblock">
      {/* Close Button - Outside Modal, Top-Right of Screen */}
      <button 
        onClick={handleClose}
        className="skip-ad"
        aria-label="Close notice"
      >
        <i className="fas fa-times"></i>
      </button>

      {/* Modal Content */}
      <div className="roadblock-wrap">
        <div className="roadblock__notice">
          {/* Image Container */}
          <div className="desktop-view">
            <img 
              src={noticeImage} 
              alt="Quarterly Financial Results Notice" 
              className="w-full object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/1200x800/gray/white?text=Financial+Results+Notice";
              }}
            />
          </div>

          {/* Important Notice Text */}
          <div className="notice-text">
            <strong>Important Notice:</strong> This document contains the unaudited quarterly financial results of Star Micro Insurance Company Limited. The figures are subject to change as per the direction of the regulator and statutory auditor.
          </div>

          {/* Action Button */}
          <button
            onClick={handleClose}
            className="action-button"
          >
            I Understand & Close
          </button>
        </div>
      </div>
    </section>
  );
};

export default NoticeModal;