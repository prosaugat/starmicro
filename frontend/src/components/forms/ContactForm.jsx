// src/components/ContactForm.jsx
import React, { useState } from 'react';
import api from '../../services/api';

const ContactForm = ({ compact = false, tall = false }) => {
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

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  const payload = {
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    contact_number: formData.phone,
    message: formData.message
  };

  try {
    const response = await api.post("/message", payload);
    const messageId = response.data.id;
    
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: ""
    });

    // Optional: Show email status to user after 5 seconds
    setTimeout(async () => {
      try {
        const statusResponse = await api.get(`/email-status/${messageId}`);
        if (statusResponse.email_status === 'failed') {
          alert("We've received your message but encountered an issue sending the notification email. Our team will still respond to you!");
        }
      } catch (err) {
        // Don't show error to user - just log it
        console.log("Could not check email status");
      }
    }, 5000);

    console.log("Message sent successfully!");

  } catch (error) {
    console.error(error);
    console.log("Failed to send message. Please try again.");
  }
};


  // Dynamic styling based on compact mode
  const formClasses = compact
    ? `contact-card p-${tall ? '5' : '4'} shadow-sm`
    : "bg-white rounded-3 p-5 mb-5";

  const titleClasses = compact
    ? "form-title text-dark mb-4 fs-4 fw-bold text-center"
    : "text-center mb-5 fw-bold display-5";

  const inputClasses = compact
    ? "form-control py-1 px-3"
    : "form-control py-2 px-4";

  const buttonClasses = compact
    ? "submit-button w-100 py-2 mt-3 fw-bold rounded-2"
    : "submit-button w-100 py-3 mt-4 fs-5 fw-bold rounded-3 text-uppercase";

  return (
    <div className={formClasses}>
      <h3 className={titleClasses}>
        {compact ? "Send us a message" : "Contact Us"}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6 mb-3 mb-md-0">
            <label htmlFor="firstName" className="form-label fw-normal text-secondary small mb-1">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className={inputClasses}
              style={{
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => e.target.style.border = '1px solid #e6a600'}
              onBlur={(e) => e.target.style.border = '1px solid #ddd'}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="lastName" className="form-label fw-normal text-secondary small mb-1">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className={inputClasses}
              style={{
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => e.target.style.border = '1px solid #e6a600'}
              onBlur={(e) => e.target.style.border = '1px solid #ddd'}
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-normal text-secondary small mb-1">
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
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => e.target.style.border = '1px solid #e6a600'}
            onBlur={(e) => e.target.style.border = '1px solid #ddd'}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label fw-normal text-secondary small mb-1">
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
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => e.target.style.border = '1px solid #e6a600'}
            onBlur={(e) => e.target.style.border = '1px solid #ddd'}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="form-label fw-normal text-secondary small mb-1">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={compact ? 4 : 5} // 👈 Increased for taller textarea
            className={inputClasses}
            style={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              resize: 'vertical'
            }}
            onFocus={(e) => e.target.style.border = '1px solid #e6a600'}
            onBlur={(e) => e.target.style.border = '1px solid #ddd'}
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

      <style>{`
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
          max-width: 450px; /* 👈 MAKE FORM NARROWER */
          margin: 0 auto; /* Center if needed */
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        @media (max-width: 768px) {
          .contact-card {
            padding: 25px !important;
            max-width: 100%; /* Full width on mobile */
          }
          .form-control {
            font-size: 0.9rem;
            padding: 0.5rem 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactForm;