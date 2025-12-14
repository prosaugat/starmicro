// src/components/HeroSlider.jsx

import React, { useEffect, useState } from "react";
import ActionBtn from "../common/buttons/ActionBtn";
import affordable from "../../assets/images/slides/affordable.png";
import reliable from "../../assets/images/slides/reliable.png";
import trust from "../../assets/images/slides/trustworthy.png";
import sustainable from "../../assets/images/slides/sustainable.png";
import "../../index.css";

const coreValues = [
  {
    id: 'S',
    title: 'S – Sustainable',
    description: 'We design long-term solutions that support Nepal’s financial resilience and inclusive growth.',
    image: sustainable,
    icon: '🌱',
  },
  {
    id: 'T',
    title: 'T – Trustworthy',
    description: 'Integrity, transparency, and accountability guide every interaction with our customers.',
    image: trust,
    icon: '🤝',
  },
  {
    id: 'A',
    title: 'A – Affordable',
    description: 'Premiums are tailored for low-income households and small businesses across Nepal.',
    image: affordable,
    icon: '💰',
  },
  {
    id: 'R',
    title: 'R – Reliable',
    description: 'Fast, fair, and dependable claim settlements build lasting trust in every community we serve.',
    image: reliable,
    icon: '⚙️',
  }
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const carousel = document.getElementById("heroCarousel");
    if (!carousel) return;

    const handleSlide = (e) => setActiveIndex(e.to);
    carousel.addEventListener("slid.bs.carousel", handleSlide);

    const interval = setInterval(() => {
      const bsCarousel = bootstrap.Carousel.getInstance(carousel);
      if (bsCarousel) bsCarousel.next();
    }, 5000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      carousel.removeEventListener("slid.bs.carousel", handleSlide);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <div
        id="heroCarousel"
        className="hero-slider carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-inner h-100">
          {coreValues.map((slide, idx) => (
            <div key={slide.id} className={`carousel-item h-100 ${idx === 0 ? "active" : ""}`}>
              <div
                className="hero-slide-bg"
                style={{
                  backgroundImage: `url(${slide.image.trim()})`,
                }}
              ></div>

              <div className="hero-slide-overlay"></div>

              <div className="carousel-caption d-md-block text-start">
                <div className="fs-h1 mb-md">{slide.icon}</div>
                <h1 className="fw-bold fs-h1 hero-slide-title">{slide.title}</h1>
                <p className="hero-slide-description fs-body">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="d-none d-md-block">
          <ActionBtn />
        </div>
      </div>

      <div className="d-md-none action-btn-mobile-container">

        <div className="action-btn-mobile-row">
          <a href="/products" className="action-btn-mobile fs-small" aria-label="Buy Policies">
            <i className="bi bi-credit-card fs-4"></i>
            <span>Buy Policies</span>
          </a>
          <a href="/premium-calculator" className="action-btn-mobile fs-small" aria-label="Premium Calculator">
            <i className="bi bi-calculator fs-7"></i>
            <span>Calculator</span>
          </a>
          <a href="/claim" className="action-btn-mobile fs-small" aria-label="Make a Claim">
            <i className="bi bi-heart fs-4"></i>
            <span>Make a Claim</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default HeroSlider;