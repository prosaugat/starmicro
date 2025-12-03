// src/pages/Contact.jsx

import React from 'react';
import ContactForm from '../components/ContactForm';
import HeroSection from '../components/HeroSection';


const ContactPage = () => {
  return (
    <div className="bg-white py-5">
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