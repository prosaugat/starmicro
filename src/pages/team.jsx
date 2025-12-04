import './css/Team.css';
import HeroSection from '../components/HeroSection';

// src/pages/Team.js
import React, { useState, useEffect } from 'react';

import complianceTeam from '../assets/images/teamPhotos/anc.jpg';
import financeTeam from '../assets/images/teamPhotos/finance.jpg';
import managementTeam from '../assets/images/teamPhotos/management.jpg';
import marketingTeam from '../assets/images/teamPhotos/marketing.jpg';
import operationsTeam from '../assets/images/teamPhotos/operations.jpg';
import underwritingTeam from '../assets/images/teamPhotos/underwriting.jpg';

import './css/Team.css';

const Team = () => {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    currentImage: 0,
    caption: ''
  });

  const galleryItems = [
    {
      id: 0,
      src: managementTeam,
      alt: "Management Team",
      title: "Management Team"
    },
    {
      id: 1,
      src: complianceTeam,
      alt: "AML and Compliance Team",
      title: "AML and Compliance Team"
    },
    {
      id: 2,
      src: financeTeam,
      alt: "Finance Team",
      title: "Finance Team"
    },
    {
      id: 3,
      src: operationsTeam,
      alt: "Operations Team",
      title: "Operations Team"
    },
    {
      id: 4,
      src: marketingTeam,
      alt: "Kathmandu Marketing Team",
      title: "Kathmandu Marketing Team"
    },
    {
      id: 5,
      src: underwritingTeam,
      alt: "Underwriting Team",
      title: "Underwriting Team"
    }
  ];

  const openLightbox = (index) => {
    const item = galleryItems[index];
    setLightbox({
      isOpen: true,
      currentImage: index,
      caption: item.title
    });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox({
      isOpen: false,
      currentImage: 0,
      caption: ''
    });
    document.body.style.overflow = 'auto';
  };

  const changeSlide = (direction) => {
    const currentIndex = lightbox.currentImage;
    let newIndex = currentIndex + direction;

    if (newIndex >= galleryItems.length) newIndex = 0;
    if (newIndex < 0) newIndex = galleryItems.length - 1;

    setLightbox({
      ...lightbox,
      currentImage: newIndex,
      caption: galleryItems[newIndex].title
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightbox.isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') changeSlide(-1);
      if (e.key === 'ArrowRight') changeSlide(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen]);

  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('lightbox')) {
      closeLightbox();
    }
  };

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <HeroSection
        title='Photo Gallery'
        subtitle='Our dedicated team is the driving force behind our nationwide presence—spreading trust, quality, and our brand across Nepal.'
      />
      {/* Hero Section */}
      {/* <section className="gallery-hero">
        <div className="hero-content">
          <h1 className="hero-title">Photo Gallery</h1>
          <p className="hero-subtitle">Moments that Define Our Team Across Nepal</p>
        </div>
      </section> */}


      {/* Gallery Section */}
      <section className="gallery-section py-5">
        <div className="container">
          {/* Grid: 3 per row on medium+ screens */}
          <div className="row g-4">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="col-12 col-md-6 col-lg-4"
              >
                <div
                  className="image-card"
                  onClick={() => openLightbox(item.id)}
                >
                  <img src={item.src} alt={item.alt} />
                  <div className="card-overlay">
                    <div className="overlay-text">
                      <h4>{item.title}</h4>
                      <div className="gold-line"></div>
                    </div>
                  </div>
                </div>
                <div className="card-caption-outer mt-3">
                  <span className="caption-title">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox.isOpen && (
        <div
          className="lightbox open"
          onClick={handleLightboxClick}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <span className="lightbox-close" onClick={closeLightbox}>×</span>
          <div className="lightbox-nav nav-prev" onClick={() => changeSlide(-1)}>❮</div>
          <img
            src={galleryItems[lightbox.currentImage]?.src}
            alt={galleryItems[lightbox.currentImage]?.alt}
            className="lightbox-img"
          />
          <div className="lightbox-caption">{lightbox.caption}</div>
          <div className="lightbox-nav nav-next" onClick={() => changeSlide(1)}>❯</div>
        </div>
      )}
    </div>
  );
};

export default Team;