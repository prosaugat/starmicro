// src/components/ContactForm.jsx

import React, { useState } from 'react';
import '../styles/pages/ContactSection.css'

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
      <h3 className="form-title fs-h3 fw-bold mb-md text-dark">Send us a message</h3>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="form-group mb-md">
              <label className="text-dark fw-medium fs-small">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="form-control form-control-lg py-2 fs-body rounded-3"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-md">
              <label className="text-dark fw-medium fs-small">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="form-control form-control-lg py-2 fs-body rounded-3"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-md">
              <label className="text-dark fw-medium fs-small">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-control form-control-lg py-2 fs-body rounded-3"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-md">
              <label className="text-dark fw-medium fs-small">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="form-control form-control-lg py-2 fs-body rounded-3"
              />
            </div>
          </div>
          <div className="col-12">
            <div className="form-group mb-md">
              <label className="text-dark fw-medium fs-small">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="form-control form-control-lg py-2 fs-body rounded-3"
              ></textarea>
            </div>
          </div>
          <div className="col-12">
            <button
              type="submit"
              className="submit-button w-100 py-2 fs-body fw-bold bg-warning border-0 rounded-3 text-dark"
            >
              Send Message
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default ContactForm;