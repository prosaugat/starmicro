// src/components/ClaimForm.jsx
import React, { useState } from 'react';

const ClaimForm = () => {
  const [formData, setFormData] = useState({
    policynumber: '', // Changed from policynumber
    insuredname: '', // Changed from insuredname (matches Name of Insured)
    phonenumber: '', // Changed from phonenumber (matches Contact Number)
    email: '', // Matches Email
    typeofinsurance: '', // New field for Type of Insurance
    datetimeofincident: '', // New field for Date and Time of Incident
    descriptionofloss: '', // New field for Description of Loss/Damage
    placeofincident: '', // New field for Place of Incident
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
    // Check for required fields as per your requirements
    // Assuming Policy Number, Name of Insured, Contact Number, Date/Time of Incident are required
    if (!formData.policynumber || !formData.insuredname || !formData.phonenumber || !formData.datetimeofincident) {
      alert('Please fill in all required fields (Policy Number, Name of Insured, Contact Number, Date/Time of Incident).');
      return;
    }
    console.log('Claim Form Data:', formData);
    alert('Your claim has been submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="claim-form">
      <h2 className="claim-form__title">Claim Intimation Form</h2>

      <div className="row g-3">
        {/* Policy Number */}
        <div className="col-12">
          <label htmlFor="policynumber" className="form-label">
            Policy Number <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input"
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
          <label htmlFor="insuredname" className="form-label">
            Name of Insured <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input"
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
          <label htmlFor="phonenumber" className="form-label">
            Contact Number <span className="text-danger">*</span>
          </label>
          <input
            type="tel"
            className="form-control claim-form__input"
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
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control claim-form__input"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
          />
        </div>

        {/* Type of Insurance */}
        <div className="col-12">
          <label htmlFor="typeofinsurance" className="form-label">
            Type of Insurance
          </label>
          <select
            className="form-select claim-form__input"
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
          <label htmlFor="datetimeofincident" className="form-label">
            Date and Time of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="datetime-local"
            className="form-control claim-form__input"
            id="datetimeofincident"
            name="datetimeofincident"
            value={formData.datetimeofincident}
            onChange={handleChange}
            required
          />
        </div>

        {/* Place of Incident */}
        <div className="col-md-6">
          <label htmlFor="placeofincident" className="form-label">
            Place of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input"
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
          <label htmlFor="descriptionofloss" className="form-label">
            Description of Loss/Damage
          </label>
          <textarea
            className="form-control claim-form__input"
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
          <button type="submit" className="claim-form__submit-btn">
            Submit Claim Intimation
          </button>
          <small className="claim-form__note">
            We’ll review your claim and contact you within 2–3 business days.
          </small>
        </div>
      </div>
    </form>
  );
};

export default ClaimForm;