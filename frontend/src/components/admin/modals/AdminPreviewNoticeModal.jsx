import React, { useEffect } from "react";

const AdminPreviewNoticeModal = ({ show, popup, onClose }) => {
  if (!show || !popup) return null;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // convert is_active safely
  const shouldShowImage = Number(popup.is_active) === 1;

  return (
    <section
      className="roadblock-overlay"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div className="roadblock-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="roadblock__notice">
          {/* CLOSE */}
          <button
            onClick={onClose}
            className="skip-ad"
            aria-label="Close Preview"
          >
            <i className="fas fa-times"></i>
          </button>


          {/* CONTENT */}
          {shouldShowImage ? (
            <div className="desktop-view">
              <img
                src={`http://localhost:3001${popup.image_url}`}
                alt={popup.title}
                className="w-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/1200x800/gray/white?text=Preview+Unavailable";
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
              }}
            >
              <p>This popup is currently hidden.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminPreviewNoticeModal;
