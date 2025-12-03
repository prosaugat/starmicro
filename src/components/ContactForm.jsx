// src/components/ContactForm.jsx
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactForm = ({ compact = false }) => {
  const [formData, setFormData] = useState({
    fullName: '',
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
    // In a real app, you'd send this to your backend
    console.log('Form submitted:', formData);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: ''
    });
    alert('Message sent successfully!');
  };

  // Dynamic styling based on compact mode
  const formClasses = compact 
    ? "contact-card p-4 shadow-sm" 
    : "bg-white rounded-3 p-5 mb-5";
  
  const titleClasses = compact 
    ? "form-title text-dark mb-4 fs-4 fw-bold" 
    : "text-center mb-5 fw-bold display-5";
  
  const inputClasses = compact 
    ? "form-control py-2 px-3" 
    : "form-control py-3 px-4";
  
  const buttonClasses = compact
    ? "submit-button w-100 py-2 mt-3 fw-bold rounded-2"
    : "submit-button w-100 py-3 mt-4 fs-5 fw-bold rounded-3 text-uppercase";

  return (
    <div className={formClasses}>
      <h3 className={titleClasses}>
        {compact ? "Send us a message" : "Contact Us"}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="fullName" className="form-label fw-semibold text-secondary small mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className={inputClasses}
            style={{ 
              background: '#f8f8f8',
              border: '2px solid transparent',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold text-secondary small mb-1">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClasses}
            style={{ 
              background: '#f8f8f8',
              border: '2px solid transparent',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label fw-semibold text-secondary small mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className={inputClasses}
            style={{ 
              background: '#f8f8f8',
              border: '2px solid transparent',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="form-label fw-semibold text-secondary small mb-1">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={compact ? 3 : 4}
            className={inputClasses}
            style={{ 
              background: '#f8f8f8',
              border: '2px solid transparent',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              resize: 'vertical'
            }}
          ></textarea>
        </div>

        <button
          type="submit"
          className={buttonClasses}
          style={{ 
            background: 'linear-gradient(135deg, #e6a600 0%, #ffbd1a 100%)',
            color: '#000',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            letterSpacing: compact ? '0.5px' : '1px'
          }}
        >
          {compact ? "SEND MESSAGE" : "Send Message"}
        </button>
      </form>

      <style jsx>{`
        .submit-button {
          transform: translateY(0);
        }
        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(230, 166, 0, 0.3);
        }
        .submit-button:active {
          transform: translateY(0);
        }
        .contact-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 8px 30px rgba(230, 166, 0, 0.12);
        }
        @media (max-width: 768px) {
          .contact-card {
            padding: 25px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactForm;