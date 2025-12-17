// src/components/ClaimForm.jsx

import React, { useState } from 'react';
import api from '../../services/api';

const ClaimForm = () => {
 const [formData, setFormData] = useState({
  policy_number: '',
  insured_name: '',
  contact_number: '',
  email: '',
  insurance_type: '',
  incident_datetime: '',
  incident_place: '',
  loss_description: '',
});

  const [document, setDocument] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.policy_number || !formData.insured_name || !formData.contact_number || !formData.incident_datetime) {
    alert("Please fill all required fields.");
    return;
  }

  const data = new FormData();

  Object.entries(formData).forEach(([key, value]) => {
    data.append(key, value);
  });

  if (document) {
    data.append("attachment", document);
  }

  try {
    await api.post("/claim", data, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    alert("Your claim has been submitted successfully!");

    setFormData({
      policy_number: "",
      insured_name: "",
      contact_number: "",
      email: "",
      insurance_type: "",
      incident_datetime: "",
      loss_description: "",
      incident_place: "",
    });
    setDocument(null);
  } catch (error) {
    console.error(error);
    alert("Failed to submit claim. Please try again.");
  }
};


  return (
    <form onSubmit={handleSubmit} className="claim-form">
      <h2 className="claim-form__title fs-h2 mb-md">Claim Intimation Form</h2>

      <div className="row g-4">
        {/* Policy Number */}
        <div className="col-12">
          <label htmlFor="policy_number" className="form-label fs-body mb-sm">
            Policy Number <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="policy_number"
            name="policy_number"
            value={formData.policy_number}
            onChange={handleChange}
            placeholder="e.g. STAR-2024-XXXX"
            required
          />
        </div>

        {/* Name of Insured */}
        <div className="col-12">
          <label htmlFor="insured_name" className="form-label fs-body mb-sm">
            Name of Insured <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="insured_name"
            name="insured_name"
            value={formData.insured_name}
            onChange={handleChange}
            placeholder="Full name as per policy"
            required
          />
        </div>

        {/* Contact Number */}
        <div className="col-md-6">
          <label htmlFor="contact_number" className="form-label fs-body mb-sm">
            Contact Number <span className="text-danger">*</span>
          </label>
          <input
            type="tel"
            className="form-control claim-form__input fs-body"
            id="contact_number"
            name="contact_number"
            value={formData.contact_number}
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
          <label htmlFor="insurance_type" className="form-label fs-body mb-sm">
            Type of Insurance
          </label>
          <select
            className="form-select claim-form__input fs-body"
            id="insurance_type"
            name="insurance_type"
            value={formData.insurance_type}
            onChange={handleChange}
          >
            <option value="">Select type...</option>
            <option value="Motor">Motor Insurance</option>
            <option value="Property">Property Insurance</option>
            <option value="Burglary">Burglary Insurance</option>
            <option value="Accident">Accident Insurance</option>
          </select>
        </div>

        {/* Claim Document Upload */}
        <div className="col-12">
          <label htmlFor="document" className="form-label fs-body mb-sm">
            Upload Supporting Document (PDF)
          </label>
          <input
            type="file"
            className="form-control claim-form__input fs-body"
            id="document"
            accept=".pdf"
            onChange={(e) => setDocument(e.target.files[0])}
          />
          <small className="text-muted">
            Max size: 5MB.
          </small>
        </div>

        {/* Date and Time of Incident */}
        <div className="col-md-6">
          <label htmlFor="incident_datetime" className="form-label fs-body mb-sm">
            Date and Time of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="datetime-local"
            className="form-control claim-form__input fs-body"
            id="incident_datetime"
            name="incident_datetime"
            value={formData.incident_datetime}
            onChange={handleChange}
            required
          />
        </div>

        {/* Place of Incident */}
        <div className="col-md-6">
          <label htmlFor="incident_place" className="form-label fs-body mb-sm">
            Place of Incident <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input fs-body"
            id="incident_place"
            name="incident_place"
            value={formData.incident_place}
            onChange={handleChange}
            placeholder="Village, Municipality, District"
            required
          />
        </div>

        {/* Description of Loss/Damage */}
        <div className="col-12">
          <label htmlFor="loss_description" className="form-label fs-body mb-sm">
            Description of Loss/Damage
          </label>
          <textarea
            className="form-control claim-form__input fs-body"
            id="loss_description"
            name="loss_description"
            rows="4"
            value={formData.loss_description}
            onChange={handleChange}
            placeholder="Describe the incident, nature of loss/damage..."
          ></textarea>
        </div>


        {/* Submit Button */}
        <div className="col-12">
          <button type="submit" className="claim-form__submit-btn btn btn-warning w-100 fs-body py-2">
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