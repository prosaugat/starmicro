// src/pages/Contact.jsx

import React from 'react';
import ContactForm from '../../components/forms/ContactForm';
import HeroSection from '../../components/heros/HeroSection';


const ContactPage = () => {
  return (
   <div className="bg-light min-vh-100">
      <HeroSection
        title='Secure Your Future with Confidence'
        subtitle=' We are here to help protect your future with comprehensive insurance solutions. Our commitment is to safeguard your long-term well-being by offering tailored coverage options.'
      />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;