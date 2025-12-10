// src/ui/ImageCard.js

import React, { useState } from "react";

const ImageCard = ({ image, name, position, appointmentDate, bio }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="d-flex align-items-center justify-content-center p-1">
      {/* 👇 Wrap the entire card in a container with fixed height */}
      <div
        style={{
          maxWidth: "18rem",
          // 👇 Set a fixed height for consistency across screens
          height: "auto", // We'll control height via inner elements
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* IMAGE + OVERLAY */}
        <div className="position-relative" style={{ flexShrink: 0 }}>
          {/* 👇 Force image to fill container height and width */}
          <img
            src={image}
            alt="image"
            className="card-img-top img-fluid"
            style={{
              width: "100%",
              height: "400px", // 👈 Fixed height for image - adjust as needed
              objectFit: "cover", // Ensures image fills area without distortion
              objectPosition: "center top", // Focus on face
              opacity: isHovered ? 0.3 : 1,
              transition: "opacity 0.3s ease",
            }}
          />

          {/* OVERLAY CONTENT */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-md bg-white"
            style={{
              opacity: isHovered ? 0.9 : 0,
              transition: "opacity 0.3s ease",
              pointerEvents: "none",
              border: '1px solid #e6a600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <div className="text-center">
              <h5 className="fw-bold mb-sm fs-h3" style={{ fontSize: '1rem', lineHeight: '1.2' }}>{name}</h5>
              <p className="text-secondary mb-sm fs-small" style={{ fontSize: '0.875rem', lineHeight: '1.2' }}>{position}</p>
              {appointmentDate && <p className="small mb-sm fs-small" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>{appointmentDate}</p>}
              <p className="mb-0 fs-small" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>{bio}</p>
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
            // 👇 Constrain text area height to prevent card expansion
            maxHeight: "80px", // Adjust based on your font size
            overflow: "hidden",
            textAlign: "center",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h6 className="fw-bold mb-sm fs-h3" style={{ fontSize: '1rem', lineHeight: '1.2', whiteSpace: 'normal', wordBreak: 'break-word' }}>
            {name}
          </h6>
          <p className="text-dark mb-0 fs-small" style={{ fontSize: '0.875rem', lineHeight: '1.2', whiteSpace: 'normal', wordBreak: 'break-word' }}>
            {position}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;