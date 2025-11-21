// src/components/ContactSection.jsx

import React from 'react';
import '../styles/pages/ContactSection.css'; // Your existing CSS file
import ContactForm from '../components/ContactForm';

const ContactSection = () => {
  return (
    <section className="contact-section py-md min-vh-100" style={{ backgroundColor: '#000', color: '#fff' }}>
      <div className="container position-relative">
        {/* Section Header */}
        <div className="section-header mb-5 mb-md-6 text-start" style={{ maxWidth: '1300px', margin: '0 auto 60px' }}>
          <h2 className="display-3 fw-bold text-white mb-3" style={{ fontSize: '4.5rem', lineHeight: 1.1, letterSpacing: '-2px' }}>
            Get in <span className="text-warning">Touch</span>
          </h2>
          <p className="fs-4 text-white mb-0" style={{ color: '#aaa', fontWeight: 300, lineHeight: 1.6, maxWidth: '350px' }}>
            We're here to help and answer any questions you might have
          </p>
        </div>

        {/* Content Wrapper */}
        <div className="content-wrapper row mx-auto" style={{ maxWidth: '1300px', gap: '100px', alignItems: 'start' }}>
          {/* Contact Info - Left Side */}
          <div className="col-lg-4">
            <div className="contact-info-side d-flex flex-column gap-5">
              {[
                {
                  label: 'Phone',
                  value: '+977 1-5234567',
                  link: 'tel:+97715234567',
                },
                {
                  label: 'Location',
                  value: 'Kathmandu, Nepal\nBagmati Province',
                },
                {
                  label: 'Email',
                  value: 'info@starmicro.com.np',
                  link: 'mailto:info@starmicro.com.np',
                }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="contact-item position-relative ps-4"
                  style={{ paddingLeft: '25px' }}
                >
                  {/* Left Border Accent */}
                  <div 
                    className="position-absolute start-0 top-0 bottom-0"
                    style={{
                      width: '3px',
                      background: 'linear-gradient(180deg, #e6a600 0%, #ffbd1a 100%)',
                    }}
                  ></div>
                  
                  <div className="contact-details">
                    <div className="contact-label text-uppercase text-secondary fw-bold mb-1" style={{ fontSize: '0.85rem', color: '#777', letterSpacing: '2px' }}>
                      {item.label}
                    </div>
                    <div className="contact-value fs-5 fw-bold text-white" style={{ fontSize: '1.5rem', lineHeight: 1.5 }}>
                      {item.link ? (
                        <a 
                          href={item.link} 
                          className="text-white text-decoration-none contact-link"
                          style={{ transition: 'color 0.3s ease' }}
                        >
                          {item.value.split('\n').map((line, i) => (
                            <span key={i} className="d-block">
                              {line}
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
          <div className="col-lg-6 offset-lg-0">
            <div 
              className="contact-form-side rounded-4 p-5 p-lg-6"
              style={{
                backgroundColor: '#fff',
                boxShadow: '0 10px 60px rgba(230, 166, 0, 0.15)',
              }}
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;