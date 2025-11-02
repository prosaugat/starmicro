// src/pages/About.jsx
import React from "react";


const About = () => (
  <div className="about-page container py-5 px-3">
    <h2 className="about-page__title text-center fw-bold mb-5 fs-2">
      About Us
    </h2>

    <p className="about-page__text mb-3">
      Star Micro Insurance Company Limited is a non-life insurance provider in Nepal offering accessible and affordable insurance solutions.
    </p>
    <p className="about-page__text mb-4">
      We aim to promote financial protection and awareness through transparent and reliable services.
    </p>

    <div className="d-flex flex-column gap-4">
      <div>
        <h3 className="about-page__section-title fs-4 fw-semibold mb-2">
          Our Mission
        </h3>
        <p className="about-page__text">
          To deliver innovative, customer-focused insurance solutions for every Nepali.
        </p>
      </div>
      <div>
        <h3 className="about-page__section-title fs-4 fw-semibold mb-2">
          Our Vision
        </h3>
        <p className="about-page__text">
          To be the most trusted micro insurance brand in the region.
        </p>
      </div>
    </div>
  </div>
);

export default About;