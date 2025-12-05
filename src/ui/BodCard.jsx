// src/ui/BodCard.js


import React, { useState } from "react";

const BodCard = ({ image, name, position, bio,appointmentDate }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="d-flex align-items-center justify-content-center p-1">
      <div
        style={{ maxWidth: "18rem" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* IMAGE + OVERLAY */}
        <div className="position-relative">
          <img
            src={image}
            alt="image"
            className="card-img-top img-fluid"
            style={{
              opacity: isHovered ? 0.3 : 1,
              transition: "opacity 0.3s ease",
              // Add these styles to force consistent sizing
              objectFit: 'cover',
              objectPosition: 'center',
              height: '400px', // Adjust this value based on your design
              width: '100%',
              padding:'2px'
            }}
          />

          {/* OVERLAY CONTENT */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-md bg-white"
            style={{
              opacity: isHovered ? 0.9 : 0,
              transition: "opacity 0.3s ease",
              pointerEvents: "none",
              border: '1px solid #e6a600'
            }}
          >
            <div className="text-justify">
              {bio ?(
                <p className="fs-small mb-0">{bio}</p>
              ):(
                // Fallback content when bio is missing
                <div>
                  <h5 className="fw-bold mb-1 fs-5 text-truncate" style={{ maxHeight: '2.4em' }}>{name}</h5>
                  <p className="text-secondary mb-1 fs-6 text-truncate" style={{ maxHeight: '1.5em' }}>{position}</p>
                  {appointmentDate && (
                    <p className="small mb-0 text-muted" style={{ fontSize: '0.85rem' }}>{appointmentDate}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CARD BODY */}
        <div
          className="card-body text-center p-md"
          style={{
            opacity: isHovered ? 0 : 1,
            visibility: isHovered ? "hidden" : "visible",
            transition: "opacity 0.3s ease",
            height: "auto",
          }}
        >
          <h6 className="fw-bold mb-sm fs-h3">{name}</h6>
          <p className="text-dark mb-0 fs-small">{position}</p>
        </div>
      </div>
    </div>
  );
};

export default BodCard;