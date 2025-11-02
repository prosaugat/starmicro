// src/components/InfoCard.jsx
import React from "react";

const InfoCard = ({ title, location, address, phone, email }) => {
  return (
    <div className="info-card">
      <h3 className="info-card__title">{title}</h3>
      <p className="info-card__location">{location}</p>

      <div className="info-card__details d-flex flex-column gap-2 small">
        <div className="d-flex align-items-start gap-2">
          <i className="fa fa-map-marker-alt text-muted"></i>
          <span>{address}</span>
        </div>

        <div className="d-flex align-items-center gap-2">
          <i className="fa fa-phone text-muted"></i>
          <a href={`tel:${phone}`} className="info-card__link">{phone}</a>
        </div>

        <div className="d-flex align-items-center gap-2">
          <i className="fa fa-envelope text-muted"></i>
          <a href={`mailto:${email}`} className="info-card__link">{email}</a>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;