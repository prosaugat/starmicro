import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', mobile: '', subject: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Thank you for contacting us!');
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form row g-3">
      <div className="col-12">
        <label className="form-label">Full Name <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Email <span className="text-danger">*</span></label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Mobile Number <span className="text-danger">*</span></label>
        <input
          type="tel"
          className="form-control"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-12">
        <label className="form-label">Subject <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-12">
        <label className="form-label">Message <span className="text-danger">*</span></label>
        <textarea
          className="form-control"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="col-12">
        <button type="submit" className="contact-form__submit-btn w-100">
          Send Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;