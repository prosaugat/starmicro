// src/components/ClaimForm.jsx

import React, { useState } from 'react';

const ClaimForm = () => {
  const [formData, setFormData] = useState({
    policynumber: '',
    insuredname: '',
    phonenumber: '',
    email: '',
    typeofinsurance: '',
    datetimeofincident: '',
    descriptionofloss: '',
    placeofincident: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.policynumber || !formData.insuredname || !formData.phonenumber || !formData.datetimeofincident) {
      alert('Please fill in all required fields (Policy Number, Name of Insured, Contact Number, Date/Time of Incident).');
      return;
    }
    console.log('Claim Form Data:', formData);
    alert('Your claim has been submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="claim-form">
      <h2 className="claim-form__title fs-h2 mb-md">Claim Intimation Form</h2>

      <div className="row g-4">
        {/* Policy Number */}
        <div className="col-12">
          <label htmlFor="policynumber" className="form-label fs-body mb-sm">
            Policy Number <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="policynumber"
            name="policynumber"
            value={formData.policynumber}
            onChange={handleChange}
            placeholder="e.g. STAR-2024-XXXX"
            required
          />
        </div>

        {/* Name of Insured */}
        <div className="col-12">
          <label htmlFor="insuredname" className="form-label fs-body mb-sm">
            Name of Insured <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="insuredname"
            name="insuredname"
            value={formData.insuredname}
            onChange={handleChange}
            placeholder="Full name as per policy"
            required
          />
        </div>

        {/* Contact Number */}
        <div className="col-md-6">
          <label htmlFor="phonenumber" className="form-label fs-body mb-sm">
            Contact Number <span className="text-danger">*</span>
          </label>
          <input
            type="tel"
            className="form-control claim-form__input fs-body"
            id="phonenumber"
            name="phonenumber"
            value={formData.phonenumber}
            onChange={handleChange}
            placeholder="+977 98XXXXXXX"
            required
          />
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label htmlFor="email" className="form-label fs-body mb-sm">
            Email
          </label>
          <input
            type="email"
            className="form-control claim-form__input fs-body"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
          />
        </div>

        {/* Type of Insurance */}
        <div className="col-12">
          <label htmlFor="typeofinsurance" className="form-label fs-body mb-sm">
            Type of Insurance
          </label>
          <select
            className="form-select claim-form__input fs-body"
            id="typeofinsurance"
            name="typeofinsurance"
            value={formData.typeofinsurance}
            onChange={handleChange}
          >
            <option value="">Select type...</option>
            <option value="Motor">Motor Insurance</option>
            <option value="Property">Property Insurance</option>
            <option value="Burglary">Burglary Insurance</option>
            <option value="Accident">Accident Insurance</option>
            <option value="Marine">Marine Cargo Insurance</option>
          </select>
        </div>

        {/* Date and Time of Incident */}
        <div className="col-md-6">
          <label htmlFor="datetimeofincident" className="form-label fs-body mb-sm">
            Date and Time of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="datetime-local"
            className="form-control claim-form__input fs-body"
            id="datetimeofincident"
            name="datetimeofincident"
            value={formData.datetimeofincident}
            onChange={handleChange}
            required
          />
        </div>

        {/* Place of Incident */}
        <div className="col-md-6">
          <label htmlFor="placeofincident" className="form-label fs-body mb-sm">
            Place of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="placeofincident"
            name="placeofincident"
            value={formData.placeofincident}
            onChange={handleChange}
            placeholder="Village, Municipality, District"
            required
          />
        </div>

        {/* Description of Loss/Damage */}
        <div className="col-12">
          <label htmlFor="descriptionofloss" className="form-label fs-body mb-sm">
            Description of Loss/Damage
          </label>
          <textarea
            className="form-control claim-form__input fs-body"
            id="descriptionofloss"
            name="descriptionofloss"
            rows="4"
            value={formData.descriptionofloss}
            onChange={handleChange}
            placeholder="Describe the incident, nature of loss/damage..."
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="col-12">
          <button type="submit" className="claim-form__submit-btn btn btn-primary w-100 fs-body py-2">
            Submit Claim Intimation
          </button>
          <small className="claim-form__note d-block mt-sm fs-small text-muted">
            We'll review your claim and contact you within 2–3 business days.
          </small>
        </div>
      </div>
    </form>
  );
};

export default ClaimForm;