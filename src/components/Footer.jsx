// src/components/Footer.jsx

import React from 'react';
import dceo from '../assets/images/FDCEO.jpg';
import brand from '../assets/images/fbrand.jpg';
import './css/footer.css';

const Footer = () => {
  const exploreLinks = [
    { name: 'About Star Micro', href: '/about' },
    { name: 'Our Products', href: '/products' },
    { name: 'Claim Procedures', href: '/claim' },
    { name: 'Branch Network', href: '/branches' },
    { name: 'Team', href: '/team' },
    { name: 'Sitemap', href: '/sitemap' },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Column 1: Location & Map */}
        <div className="footer-col">
          <div className="footer-heading">
            <span className="title-text">LOCATION</span>
            <span className="dash">–</span>
          </div>
          <div className="location-text">
            Bhanuchowk-1, Dhanusha,<br />
            Janakpurdham, Nepal
          </div>
          <div className="minimal-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.206182208272!2d85.314474180731!3d27.71091961476364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19b788703d0b%3A0x74279ebef95b6c38!2sStar%20Micro%20Insurance%20Co.%20Ltd!5e0!3m2!1sen!2snp!4v1762854523296!5m2!1sen!2snp"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Star Micro Insurance Location"
            ></iframe>
          </div>
        </div>

        {/* Column 2: Contact Information */}
        <div className="footer-col">
          <div className="footer-heading">
            <span className="title-text">CONTACT US</span>
            <span className="dash">–</span>
          </div>

          <div className="footer-item">
            <span className="contact-label">Head Office</span>
            <span className="contactValue">+977-041-591453 / 01-5350859/60</span>
          </div>

          <div className="footer-item">
            <span className="contact-label">Email Support</span>
            <span className="contactValue">
              <a href="mailto:info@starmicroinsure.com">info@starmicroinsure.com</a>
              <br />
              <a href="mailto:claim@starmicroinsure.com">claim@starmicroinsure.com</a>
            </span>
          </div>

          <div className="footer-item">
            <span className="contact-label">Working Hours</span>
            <span className="contactValue">Sun - Fri: 09:30 AM - 04:30 PM</span>
          </div>
        </div>

        {/* Column 3: Key Officers - RESTRUCTURED */}
        <div className="footer-col">
          <div className="footer-heading">
            <span className="title-text">KEY OFFICERS</span>
            <span className="dash">–</span>
          </div>

          {/* Information Officer - Image on left, text on right */}
          <div className="officer-card">
            <div className="officer-image-container">
              <img
                src={dceo}
                alt="Deependra Raj Gautam"
                className="officer-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/52/1a1a1a/e6a600?text=DR';
                }}
              />
            </div>
            <div className="officer-info">
              <span className="officer-role">Information Officer</span>
              <span className="officer-name">Mr. Deependra Raj Gautam</span>
              <span className="officer-contact">9851046090</span>
            </div>
          </div>

          {/* Nodal Officer - Image on left, text on right */}
          <div className="officer-card">
            <div className="officer-image-container">
              <img
                src={brand}
                alt="Aman Bhatta"
                className="officer-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/52/1a1a1a/e6a600?text=AB';
                }}
              />
            </div>
            <div className="officer-info">
              <span className="officer-role">Nodal Officer</span>
              <span className="officer-name">Mr. Aman Bhatta</span>
              <span className="officer-contact">9802356514</span>
            </div>
          </div>
        </div>

        {/* Column 4: Quick Links & Social */}
        <div className="footer-col">
          <div className="footer-heading">
            <span className="title-text">EXPLORE</span>
            <span className="dash">–</span>
          </div>
          <ul className="footer-links">
            {exploreLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>

          <div className="social-group">
            <a href="#" className="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="social-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.204-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="#" className="social-btn" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 11-2 2 2 2 0 012-2z" />
              </svg>
            </a>
          </div>
        </div>
</div>
        <div className="footer-bottom">
          <div className="copyright">
            &copy; {new Date().getFullYear()} Star Micro Insurance.
          </div>

        </div>
    </footer>
  );
};

export default Footer;