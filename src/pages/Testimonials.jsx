// src/components/Testimonials.jsx

import React, { useEffect, useRef } from 'react';
import '../styles/pages/testimonials.css'

const Testimonials = () => {
  const trackRef = useRef(null);

  // Calculate dynamic year based on company's founding year (e.g., 2024)
  const currentYear = new Date().getFullYear();
  const companyAge = currentYear - 2024; // Replace 2024 with the actual founding year
  const membershipDuration = companyAge > 0 ? `${companyAge} year${companyAge > 1 ? 's' : ''}` : '1 year';

  useEffect(() => {
    if (trackRef.current) {
      const originalCards = Array.from(trackRef.current.children);
      originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.classList.add('cloned-card');
        trackRef.current.appendChild(clone);
      });
    }
  }, []);

  const testimonials = [
    {
      id: 1,
      text: "Star Micro Insurance made the claim process incredibly smooth after my car accident. They were transparent, quick, and supportive throughout. Highly recommend!",
      name: "Rajesh Sharma",
      location: "Kathmandu, Nepal",
      initials: "RS"
    },
    {
      id: 2,
      text: "When our home was damaged during the monsoon, Star Micro Insurance handled everything professionally. Their property insurance gave us peace of mind.",
      name: "Sita Poudel",
      location: "Pokhara, Nepal",
      initials: "SP"
    },
    {
      id: 3,
      text: "Affordable, reliable, and customer-focused. Star Micro Insurance has been serving our community for years. Best insurance company in Nepal!",
      name: "Anil Karki",
      location: "Lalitpur, Nepal",
      initials: "AK"
    },
    {
      id: 4,
      text: "Their burglary insurance saved us after a break-in. The team was compassionate and efficient, settling our claim within days. Thank you for everything.",
      name: "Maya Pradhan",
      location: "Bhaktapur, Nepal",
      initials: "MP"
    },
    {
      id: 5,
      text: `I've been with Star Micro Insurance for ${membershipDuration}. Their accidental insurance has given my family security. Excellent service and reasonable premiums.`,
      name: "Bikash Tamang",
      location: "Chitwan, Nepal",
      initials: "BT"
    }
  ];

  return (
    <div className="bg-light py-md min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="text-center mb-md">
          <h1 className="fs-h1 fw-bold mb-md">
            What Our Customers Say
          </h1>
          <p className="lead text-muted w-md-75 mx-auto fs-body">
            Real stories from people who trust <span className="text-warning fw-bold">Star Micro Insurance</span>
          </p>
        </div>

        <div className="carousel-wrapper position-relative overflow-hidden py-3 px-3">
          <div 
            className="carousel-track d-flex gap-4" 
            ref={trackRef}
          >
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="testimonial-card bg-white rounded-4 p-md position-relative shadow-sm border"
              >
                <div className="quote-icon bg-warning bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center mb-md">
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M12.232 13.5c-.382.155-.77.232-1.166.232a3.5 3.5 0 0 1-3.5-3.5V9H4.5a3 3 0 0 1-3-3V4.5c0-1.657 1.343-3 3-3h6c1.657 0 3 1.343 3 3v2.5c0 1.657-1.343 3-3 3h-1.5v1.5a1.5 1.5 0 0 0 1.5 1.5c.396 0 .784-.077 1.166-.232Zm-7 0c-.382.155-.77.232-1.166.232a3.5 3.5 0 0 1-3.5-3.5V9H4.5a3 3 0 0 1-3-3V4.5c0-1.657 1.343-3 3-3h6c1.657 0 3 1.343 3 3v2.5a3 3 0 0 1-3 3h-1.5v1.5a1.5 1.5 0 0 0 1.5 1.5c.396 0 .784-.077 1.166-.232Z"/>
                  </svg>
                </div>
                <p className="testimonial-text fst-italic text-dark mb-md fs-body">
                  "{testimonial.text}"
                </p>
                <div className="customer-info d-flex align-items-center pt-2 mt-2 border-top border-light">
                  <div className="customer-avatar bg-warning text-white rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 fs-small">
                    {testimonial.initials}
                  </div>
                  <div className="customer-details">
                    <div className="customer-name fw-bold fs-h4 mb-0">{testimonial.name}</div>
                    <div className="customer-location text-muted small">{testimonial.location}</div>
                    <div className="rating mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-warning">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;