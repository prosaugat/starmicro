// ImageCard.js
import React from 'react';

const ImageCard = ({ image, name, position, appointmentDate, bio }) => {
  return (
    <div className="image-card-container">
      <div className="card image-card" style={{ width: '18rem' }}>
        <img src={image} className="card-img-top" alt={name} />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">
            <strong>{position}</strong>
          </p>
          <p className="card-text">
            <strong>Appointment Date:</strong> {appointmentDate}
          </p>
        </div>
      </div>
      <div className="bio-overlay">
        <div className="bio-content">
          <h5>{name}</h5>
          <p><strong>{position}</strong></p>
          <p><strong>Appointment Date:</strong> {appointmentDate}</p>
          <p className="bio-text">{bio}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;