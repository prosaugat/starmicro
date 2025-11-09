/// src/components/HeroSlider.jsx
import React, { useEffect, useState } from "react";
import ActionBtn from "./actionbtn";

// Import images
import motorImg from "../assets/images/slides/motor.jpeg";
import propertyImg from "../assets/images/slides/property.jpeg";
import burglaryImg from "../assets/images/slides/burglary.jpeg";
import accidentImg from "../assets/images/slides/accident.jpeg";
import cargoImg from "../assets/images/slides/cargo.jpeg";

const slides = [
  {
    title: "Motor Insurance",
    icon: "🚚",
    image: motorImg, // ← Imported
    description: "Affordable coverage for vehicles against accidents, theft, fire, and natural disasters.",
    link: "/products/motor-insurance",
    navIcon: "bi-truck",
  },
  {
    title: "Property Micro Insurance",
    icon: "🏠",
    image: propertyImg, // ← Imported
    description: "Protects homes, shops & small businesses from fire, flood, earthquake, and burglary.",
    link: "/products/property-micro-insurance",
    navIcon: "bi-car-front",
  },
  {
    title: "Burglary Insurance",
    icon: "🔒",
    image: burglaryImg, // ← Imported
    description: "Covers loss from burglary or housebreaking — ideal for homes, shops, and warehouses.",
    link: "/products/burglary-insurance",
    navIcon: "bi-lock-fill",
  },
  {
    title: "Accident Insurance",
    icon: "🛡️",
    image: accidentImg, // ← Imported
    description: "Financial support for accidental death, disability, or medical costs — simple & fast.",
    link: "/products/accident-insurance",
    navIcon: "bi-shield-fill",
  },
  {
    title: "Marine Cargo Insurance",
    icon: "🚢", // Changed from "fa-ship" to emoji for consistency
    image: cargoImg, // ← Imported
    description: "Secure goods in transit — protects against damage, theft, or natural risks by sea, air, or land.",
    link: "/products/marine-cargo-insurance",
    navIcon: "bi-ship-fill", 
  }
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
    <>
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

    
    </div>
     <ActionBtn />
      </>
  );
};

export default HeroSlider;