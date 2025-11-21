// src/components/ContactForm.jsx

import React, { useState } from 'react';
import '../styles/pages/ContactSection.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form after submission
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <>
      <h3 className="form-title fs-3 fw-bold mb-5" style={{ color: '#000', fontSize: '2rem' }}>
        Send us a message
      </h3>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-row mb-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label 
              className="d-block fs-6 fw-semibold mb-2" 
              style={{ color: '#333', fontSize: '0.95rem' }}
            >
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="form-control py-3 px-4 rounded-2"
              style={{ 
                background: '#f8f8f8', 
                border: '2px solid transparent', 
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          
          <div className="form-group">
            <label 
              className="d-block fs-6 fw-semibold mb-2" 
              style={{ color: '#333', fontSize: '0.95rem' }}
            >
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="form-control py-3 px-4 rounded-2"
              style={{ 
                background: '#f8f8f8', 
                border: '2px solid transparent', 
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
            />
          </div>
        </div>
        
        <div className="form-group mb-4">
          <label 
            className="d-block fs-6 fw-semibold mb-2" 
            style={{ color: '#333', fontSize: '0.95rem' }}
          >
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-control py-3 px-4 rounded-2"
            style={{ 
              background: '#f8f8f8', 
              border: '2px solid transparent', 
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
          />
        </div>
        
        <div className="form-group mb-4">
          <label 
            className="d-block fs-6 fw-semibold mb-2" 
            style={{ color: '#333', fontSize: '0.95rem' }}
          >
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="form-control py-3 px-4 rounded-2"
            style={{ 
              background: '#f8f8f8', 
              border: '2px solid transparent', 
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
          />
        </div>
        
        <div className="form-group mb-4">
          <label 
            className="d-block fs-6 fw-semibold mb-2" 
            style={{ color: '#333', fontSize: '0.95rem' }}
          >
            Your Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="form-control py-3 px-4 rounded-2"
            style={{ 
              background: '#f8f8f8', 
              border: '2px solid transparent', 
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              resize: 'vertical'
            }}
          ></textarea>
        </div>
        
        <button
          type="submit"
          className="submit-button w-100 py-3 fs-5 fw-bold rounded-2 text-uppercase"
          style={{ 
            background: 'linear-gradient(135deg, #e6a600 0%, #ffbd1a 100%)',
            color: '#000',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          Send Message
        </button>
      </form>
    </>
  );
};

export default ContactForm;