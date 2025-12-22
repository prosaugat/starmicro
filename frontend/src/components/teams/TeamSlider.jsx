// src/components/TeamSlider.jsx
import React from 'react';
import hod from '../assets/images/hod/hod.jpg';
import anc from '../assets/images/teamPhotos/anc.jpg';
import finance from '../assets/images/teamPhotos/finance.jpg';
import marketing from '../assets/images/teamPhotos/marketing.jpg';
import management from '../assets/images/teamPhotos/management.jpg';
import opertaions from '../assets/images/teamPhotos/opertaions.jpg';
import underwriting from '../assets/images/teamPhotos/underwriting.jpg';

const TeamSlider = () => {
  const slides = [    
    {
      name: "MANAGEMENT TEAM",
      image: management,
    },
    {
      name: "Department Heads",
      image: hod,
    },
    {
      name: "AML AND COMPLIANCE TEAM",
      image: anc,
    },
    {
      name: "FINANCE TEAM",
      image: finance,
    },
    {
      name: "KATHMANDU MARKETING TEAM",
      image: marketing,
    },
    {
      name: "OPERATIONS TEAM",
      image: opertaions,
    },
    {
      name: "UNDERWRITING TEAM",
      image: underwriting,
    },
  ];

  return (
    <div
      id="teamCarousel"
      className="team-slider carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="4000"
    >
      {/* Slides */}
      <div className="carousel-inner h-100">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-item h-100 ${index === 0 ? 'active' : ''}`}
          >
            {/* Team Image */}
            <div
              className="team-slide-bg"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // No filter — keep image clean
              }}
            ></div>

            {/* Overlay for text contrast */}
            <div className="team-slide-overlay"></div>

            {/* Caption */}
            <div className="carousel-caption d-md-block text-center">
              <h1 className="fw-bold display-5 team-slide-title">{slide.name}</h1>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#teamCarousel"
        data-bs-slide="prev"
        aria-label="Previous"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#teamCarousel"
        data-bs-slide="next"
        aria-label="Next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>

      {/* Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#teamCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? 'active' : ''}
            aria-current={index === 0 ? 'true' : undefined}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default TeamSlider;