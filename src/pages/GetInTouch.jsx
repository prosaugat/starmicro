// src/components/GetInTouch.jsx
import React from 'react';
import ContactForm from '../components/ContactForm';

const GetInTouch = () => {
  return (
    <section className="contact-section bg-black text-white">
      <div className="container h-100">
        <div className="row h-100 align-items-center gx-lg-5 gx-0">
          {/* Contact Info - Left Side */}
          <div className="col-lg-5 mb-5 mb-lg-0">
            <div className="section-header mb-4">
              <h2 className="fw-bold display-3 mb-3">
                Get in <span className="text-warning">Touch</span>
              </h2>
              <p className="lead opacity-75" style={{ maxWidth: '300px' }}>
                We're here to help and answer any questions you might have.
              </p>
            </div>

            <div className="contact-info-side">
              {[
                { 
                  label: "Phone", 
                  value: "+977 1-5234567", 
                  link: "tel:+97715234567"
                },
                { 
                  label: "Location", 
                  value: "Kathmandu, Nepal\nBagmati Province"
                },
                { 
                  label: "Email", 
                  value: "info@starmicro.com.np", 
                  link: "mailto:info@starmicro.com.np"
                }
              ].map((item, index) => (
                <div 
                  className="contact-item d-flex align-items-start mb-4 position-relative pb-3" 
                  key={index}
                >
                  <div 
                    className="position-absolute start-0 top-0 h-100"
                    style={{ 
                      width: '3px', 
                      background: 'linear-gradient(180deg, #e6a600 0%, #ffbd1a 100%)' 
                    }}
                  ></div>
                  
                  <div className="contact-details ps-4">
                    <div className="contact-label text-uppercase fw-bold small opacity-75 mb-1">
                      {item.label}
                    </div>
                    <div className="touch-value fs-5 fw-medium">
                      {item.link ? (
                        <a href={item.link} className="text-white text-decoration-none">
                          {item.value}
                        </a>
                      ) : (
                        <span className="d-block">{item.value.split('\n').map((line, i) => (
                          <span key={i}>
                            {line}
                            {i < item.value.split('\n').length - 1 && <br />}
                          </span>
                        ))}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="col-lg-6">
            <ContactForm compact={true} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          height: 100vh;
          display: flex;
          align-items: center;
          padding: 20px 0; /* Allow container padding, but flex handles internal spacing */
        }

        .contact-item {
          padding-left: 20px;
        }

        @media (max-width: 992px) {
          .contact-section {
            height: auto;
            min-height: 100vh;
            padding: 50px 0;
          }
          
          .section-header h2 {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 30px 0;
          }
          
          .section-header {
            text-align: center;
          }
          
          .contact-item {
            padding-left: 0 !important;
          }

          .contact-item .position-absolute {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default GetInTouch;