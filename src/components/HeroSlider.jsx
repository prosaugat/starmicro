// src/components/HeroSlider.jsx
import React, { useEffect, useState } from "react";

const slides = [
  {
    id: 1,
    title: "Commercial Vehicle",
    description: "Life is unpredictable, but your coverage doesn't have to be.",
    image: "https://nepalmicro.com/storage/files/products/new-holland-7966414_1920.jpg",
    link: "/products/commercial-vehicle",
    icon: "🚚",
    navIcon: "bi-truck",
  },
  {
    id: 2,
    title: "Private Vehicle",
    description: "Whatever the destination, the safety of your vehicle is our priority.",
    image: "https://nepalmicro.com/storage/files/products/tempo.png",
    link: "/products/private-vehicle",
    icon: "🚗",
    navIcon: "bi-car-front",
  },
  {
    id: 3,
    title: "Accidental",
    description: "Accidents are unpredictable, but your safety doesn't have to be.",
    image: "https://nepalmicro.com/storage/files/products/nick-agus-arya-XAzU-hRgR8I-unsplash.jpg",
    link: "/products/accidental-micro-insurance",
    icon: "🛡️",
    navIcon: "bi-shield-fill",
  },
  {
    id: 4,
    title: "Burglary/Theft",
    description: "Unexpected burglary losses can strike anytime, but your protection stays vigilant.",
    image: "https://nepalmicro.com/storage/files/products/robber-holding-little-house.jpg",
    link: "/products/burglary-theft-micro-insurance",
    icon: "🔒",
    navIcon: "bi-lock-fill",
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const carousel = document.getElementById("heroCarousel");
    if (!carousel) return;

    const handleSlide = (e) => setActiveIndex(e.to);
    carousel.addEventListener("slid.bs.carousel", handleSlide);

    const interval = setInterval(() => {
      const bsCarousel = bootstrap.Carousel.getInstance(carousel);
      if (bsCarousel) bsCarousel.next();
    }, 5000);

    return () => {
      clearInterval(interval);
      carousel.removeEventListener("slid.bs.carousel", handleSlide);
    };
  }, []);

  return (
    <div
      id="heroCarousel"
      className="hero-slider carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="5000"
    >
      <div className="carousel-inner h-100">
        {slides.map((slide, idx) => (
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
              <a
                href={slide.link}
                className="hero-slide-btn"
              >
                Learn More →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation Icons */}
      <div className="hero-slider-nav position-absolute bottom-0 start-0 end-0 d-flex justify-content-center align-items-center gap-3 pb-3 z-3">
        {slides.map((slide, idx) => (
          <button
            key={idx}
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to={idx}
            className={`hero-nav-btn d-flex align-items-center justify-content-center p-2 rounded ${
              activeIndex === idx ? 'active' : ''
            }`}
            aria-label={`Slide ${idx + 1}: ${slide.title}`}
          >
            <i className={`${slide.navIcon} fs-5`}></i>
          </button>
        ))}
      </div>

      {/* Right-Side Action Buttons - Styled as Requested */}
      <div className="hero-action-buttons position-absolute top-50 end-0 translate-middle-y pe-4 d-flex flex-column gap-3 z-3">
        {[
          { icon: "bi-credit-card", label: "Buy Policies", href: "#" },
          { icon: "bi-calculator", label: "Premium Calculator", href: "#" },
          { icon: "bi-heart", label: "Make a Claim", href: "/claim" },
        ].map((item, i) => (
          <a
            key={i}
            href={item.href}
            aria-label={item.label}
            className="hero-action-btn text-decoration-none d-flex flex-column align-items-center justify-content-center rounded-4 shadow-sm"
          >
            <i className={`${item.icon} fs-3 mb-1 hero-action-icon text-danger`}></i> {/* Icon: Red */}
            <span className="hero-action-label small fw-bold text-dark text-center">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;