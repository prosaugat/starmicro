// src/ui/OfficerCard.jsx
import React from 'react';

const OfficerCard = ({ image, name, position, contactNo, title }) => {
  return (
    <>
    <div className="officer-card-full">
      <div className="officer-image-col">
        <img
          src={image}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '0', // Optional: remove corner rounding if needed
          }}
        />
      </div>
      <div className="officer-info-col">
        <div className="footer__officer-title">{title}</div>
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{position}</p>
        <div className="contact-info large">
          <i className="fas fa-phone"></i>
          <span>{contactNo}</span>
        </div>
      </div>
    </div>
    </>
  );
};

export default OfficerCard;