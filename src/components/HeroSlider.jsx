// src/components/HeroSlider.jsx
import React, { useEffect, useState } from "react";
import ActionBtn from "./actionbtn";
import affordable from "../assets/images/slides/affordable.png";
import reliable from "../assets/images/slides/reliable.png";
import trust from "../assets/images/slides/trustworthy.png";
import sustainable from "../assets/images/slides/sustainable.png";

const coreValues = [
  {
    id: 'S',
    title: 'S – Sustainable',
    description: 'We design long-term solutions that support Nepal’s financial resilience and inclusive growth.',
    image: sustainable,
    icon: '🌱',
    navIcon: 'bi bi-tree',
    link: '/about/sustainable'
  },
  {
    id: 'T',
    title: 'T – Trustworthy',
    description: 'Integrity, transparency, and accountability guide every interaction with our customers.',
    image: trust,
    icon: '🤝',
    navIcon: 'bi bi-shield-check',
    link: '/about/trustworthy'
  },
  {
    id: 'A',
    title: 'A – Affordable',
    description: 'Premiums are tailored for low-income households and small businesses across Nepal.',
    image: affordable,
    icon: '💰',
    navIcon: 'bi bi-wallet2',
    link: '/about/affordable'
  },
  {
    id: 'R',
    title: 'R – Reliable',
    description: 'Fast, fair, and dependable claim settlements build lasting trust in every community we serve.',
    image: reliable,
    icon: '⚙️',
    navIcon: 'bi bi-check2-circle',
    link: '/about/reliable'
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

    // Scroll listener to hide nav icons after scrolling
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // Hide after 50px scroll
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

              {/* Overlay for better text contrast */}
              <div className="hero-slide-overlay"></div>

              <div className="carousel-caption d-md-block text-start">
                <div className="fs-1 mb-2">{slide.icon}</div>
                <h1 className="fw-bold display-5 hero-slide-title">{slide.title}</h1>
                <p className="lead hero-slide-description">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Navigation Icons - Hidden on scroll */}
        {/* <div 
          className={`hero-slider-nav position-absolute bottom-0 start-0 end-0 d-flex justify-content-center align-items-center gap-3 pb-3 z-3 transition-opacity ${
            isScrolled ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ transition: 'opacity 0.3s ease-out' }}
        >
          {coreValues.map((slide, idx) => (
            <button
              key={idx}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={idx}
              className={`hero-nav-btn d-flex align-items-center justify-content-center p-2 rounded ${activeIndex === idx ? 'active' : ''
                }`}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
            >
              <i className={`${slide.navIcon} fs-5`}></i>
            </button>
          ))}
        </div> */}

        <div className="d-none d-md-block">
          <ActionBtn />
        </div>
      </div>

      {/* Mobile Action Buttons - Outside the Slider as a Row */}
      <div className="d-md-none action-btn-mobile-container">
        <div className="action-btn-mobile-row">
          <a href="#" className="action-btn-mobile" aria-label="Buy Policies">
            <i className="bi bi-credit-card fs-4"></i>
            <span>Buy Policies</span>
          </a>
          <a href="#" className="action-btn-mobile" aria-label="Premium Calculator">
            <i className="bi bi-calculator fs-4"></i>
            <span>Calculator</span>
          </a>
          <a href="/claim" className="action-btn-mobile" aria-label="Make a Claim">
            <i className="bi bi-heart fs-4"></i>
            <span>Make a Claim</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default HeroSlider;