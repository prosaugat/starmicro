// src/pages/Contact.jsx

import React from 'react';
import ContactForm from '../components/ContactForm';
import HeroSection from '../components/HeroSection';

const Contact = () => {
  return (
    <div className="">
        <HeroSection
        title='Secure Your Future with Confidence'
        subtitle=' We are here to help protect your future with comprehensive insurance solutions. Our commitment is to safeguard your long-term well-being by offering tailored coverage options.'
        />
      <div className="container py-md" >
        {/* <div className="mb-md">
          <h1 className="fs-h2 fw-bold text-primary">Secure Your Future with Confidence</h1>
          <p className="text-muted fs-body">
            We are here to help protect your future with comprehensive insurance solutions. Our commitment is to safeguard your long-term well-being by offering tailored coverage options.
          </p>
        </div> */}
      

        {/* Contact Section: Cards + Form */}
        <div className="row g-4">
          {/* Right Column: Contact Form */}
          <div className="col-lg-8">
            <div className="bg-white p-md rounded shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;