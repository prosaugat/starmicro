// src/components/ContactSection.jsx

import React, { useState } from 'react';
import '../styles/pages/ContactSection.css'
import ContactForm from '../components/ContactForm';

const ContactSection = () => {
  return (
    <section className="contact-section py-md min-vh-100">
      <div className="container">
        <div className="section-header mb-md text-center text-md-start">
          <h2 className="fs-h1 fw-bold mb-md">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="fs-h3 text-white w-md-50 mx-auto">
            We're here to help and answer any questions you might have
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Info - Left Side */}
          <div className="col-lg-5">
            <div className="contact-info-side">
              {[
                {
                  label: 'Phone',
                  value: '+977 1-5234567',
                  link: 'tel:+97715234567',
                  icon: '📞'
                },
                {
                  label: 'Location',
                  value: 'Kathmandu, Nepal\nBagmati Province',
                  icon: '📍'
                },
                {
                  label: 'Email',
                  value: 'info@starmicro.com.np',
                  link: 'mailto:info@starmicro.com.np',
                  icon: '✉️'
                }
              ].map((item, index) => (
                <div className="contact-item mb-md" key={index}>
                  <div className="contact-icon fs-lg mb-2 d-inline-block">
                    {item.icon}
                  </div>
                  <div className="contact-details">
                    <div className="contact-label text-uppercase text-secondary fw-bold mb-sm fs-small">
                      {item.label}
                    </div>
                    <div className="contact-value fs-body fw-medium">
                      {item.link ? (
                        <a 
                          href={item.link} 
                          className="text-white text-decoration-none contact-link"
                        >
                          {item.value.split('\n').map((line, i) => (
                            <span key={i}>
                              {line}
                              <br />
                            </span>
                          ))}
                        </a>
                      ) : (
                        <span className="text-white">
                          {item.value.split('\n').map((line, i) => (
                            <span key={i} className="d-block">
                              {line}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="col-lg-6 offset-lg-1">
            <div className="contact-form-side rounded-4 p-md shadow">
              <ContactForm/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;