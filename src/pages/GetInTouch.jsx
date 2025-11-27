// src/components/ContactSection.jsx

import React from 'react';
import '../styles/pages/ContactSection.css';
import ContactForm from '../components/ContactForm';

const GetInTouch = () => {
  return (
    <section className="contact-section py-5 min-vh-100" style={{ backgroundColor: '#000', color: '#fff' }}>
      <div className="container">
        {/* Main Row: Header + Contact Info + Form */}
        <div className="row gx-5 align-items-start" style={{ maxWidth: '1300px', margin: '0 auto' }}>

          {/* Left Column: Heading + Contact Info */}
          <div className="col-lg-5 d-flex flex-column">
            {/* Section Header */}
            <div className="section-header mb-4 text-start">
              <h2 className="display-3 fw-bold text-white mb-2" style={{ fontSize: '4.5rem', lineHeight: 1.1, letterSpacing: '-2px' }}>
                Get in <span className="text-warning">Touch</span>
              </h2>
              <p className="fs-4 text-white mb-0" style={{ color: '#aaa', fontWeight: 300, lineHeight: 1.6, maxWidth: '350px' }}>
                We're here to help and answer any questions you might have
              </p>
            </div>

            {/* Contact Info Below Header */}
            <div className="contact-info-side d-flex flex-column gap-4 mt-5">
              {[
                {
                  label: 'PHONE',
                  value: '+977 1-5234567',
                  link: 'tel:+97715234567',
                },
                {
                  label: 'LOCATION',
                  value: 'Kathmandu, Nepal\nBagmati Province',
                },
                {
                  label: 'EMAIL',
                  value: 'info@starmicroinsure.com',
                  link: 'mailto:info@starmicro.com.np',
                }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="contact-item position-relative ps-4"
                >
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
                            <span key={i} className="d-block">{line}</span>
                          ))}
                        </a>
                      ) : (
                        item.value.split('\n').map((line, i) => (
                          <span key={i} className="d-block">{line}</span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form (starts at same height as heading) */}
          <div className="col-lg-6">
            <div 
              className="contact-form-side rounded-4 p-5 p-lg-6"
              style={{
                backgroundColor: '#fff',
                boxShadow: '0 10px 60px rgba(230, 166, 0, 0.15)',
              }}
            >
              <h4 className="mb-0 fw-bold">Send us a message</h4>
              <ContactForm />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GetInTouch;