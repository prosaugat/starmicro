// src/ui/ImageCard.jsx
import React from 'react';

const ImageCard = ({ image, name, position, appointmentDate, bio }) => {
  return (
    <div className="image-card-container   ">
      <div className="image-card">
        <img src={image} alt={name} className="img-fluid" />
      </div>

      {/* Always Visible: Name + Position */}
      <div className="card-body p-3 text-center" style={{border:'1px solid grey'}}>
        <h5 className="card-title mb-0">{name}</h5>
        <p className="card-text small text-muted mb-1">{position}</p>
      </div>

      {/* Hover Overlay: Bio + Appointment Date */}
      <div className="bio-overlay">
        <div className="bio-content">
          <h5>{name}</h5>
          <p className="small mb-1">{position}</p>
          <p className="small text-accent mb-2">{appointmentDate}</p>
          <p className="bio-text">{bio}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;