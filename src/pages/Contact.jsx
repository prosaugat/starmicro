import React from 'react';
import InfoCard from '../components/InfoCard';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="py-5 py-md-6">
      <div className="container">
        <div className="mb-5 mb-md-6">
          <h1 className="display-5 fw-bold text-primary">Secure Your Future with Confidence</h1>
          <p className="text-muted">
            We are here to help protect your future with comprehensive insurance solutions. Our commitment is to safeguard your long-term well-being by offering tailored coverage options.
          </p>
        </div>

        {/* Contact Section: Cards + Form */}
        <div className="row g-4 mb-5">
          {/* Left Column: Info Cards */}
          <div className="col-lg-4">
            <InfoCard
              title="Head Office"
              location="Bagamati"
              address="Bharatpur Metropolitan City, Chitwan, Bagamati"
              phone="056-494327"
              email="info@starmicro.com"
            />
            <InfoCard
              title="Province Office"
              location="Bagamati"
              address="Kathmandu Metropolitan City, Kathmandu, Bagamati"
              phone="01-4529362/63"
              email="info@starmicro.com"
            />
          </div>

          {/* Right Column: Contact Form */}
          <div className="col-lg-8">
            <div className="bg-white p-4 p-md-5 rounded shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Full-width Map */}
        <div className="rounded-3 overflow-hidden shadow-sm">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.385728303313!2d84.4207559753231!3d27.01228927632275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3994e5a5b0e3b0e3%3A0x5b0e3b0e3b0e3b0e!2sBhanuchowk%2C%20Dhanusha%2C%20Janakpur!5e0!3m2!1sen!2snp!4v1712345678901!5m2!1sen!2snp"
            title="Star Micro Insurance Location"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;