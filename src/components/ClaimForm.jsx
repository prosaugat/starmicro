// src/components/ClaimForm.jsx
import React, { useState } from 'react';

const ClaimForm = () => {
  const [formData, setFormData] = useState({
    policynumber: '',
    insuredname: '',
    email: '',
    phonenumber: '',
    contactperson: '',
    dateofloss: '',
    causeofloss: '',
    placeofloss: '',
    claimamount: '',
    message: '',
    file: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.policynumber || !formData.insuredname || !formData.dateofloss) {
      alert('Please fill in all required fields.');
      return;
    }
    console.log('Claim Form Data:', { ...formData, file: formData.file?.name || 'No file' });
    alert('Your claim has been submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="claim-form">
      <h2 className="claim-form__title">Submit a Claim</h2>

      {/* Policy & Insured */}
      <div className="row g-3">
        <div className="col-md-6">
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
            placeholder="e.g. NMIC-2024-XXXX"
            required
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="insuredname" className="form-label">
            Insured Person Name <span className="text-danger">*</span>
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

        {/* Contact */}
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
        <div className="col-md-6">
          <label htmlFor="phonenumber" className="form-label">
            Phone Number <span className="text-danger">*</span>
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

        <div className="col-12">
          <label htmlFor="contactperson" className="form-label">Alternate Contact Person (Optional)</label>
          <input
            type="text"
            className="form-control claim-form__input"
            id="contactperson"
            name="contactperson"
            value={formData.contactperson}
            onChange={handleChange}
            placeholder="Name of family member or agent"
          />
        </div>

        {/* Loss Details */}
        <div className="col-md-6">
          <label htmlFor="dateofloss" className="form-label">
            Date of Loss/Incident <span className="text-danger">*</span>
          </label>
          <input
            type="date"
            className="form-control claim-form__input"
            id="dateofloss"
            name="dateofloss"
            value={formData.dateofloss}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="placeofloss" className="form-label">
            Place of Loss <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control claim-form__input"
            id="placeofloss"
            name="placeofloss"
            value={formData.placeofloss}
            onChange={handleChange}
            placeholder="Village, Municipality, District"
            required
          />
        </div>

        {/* Cause & Amount */}
        <div className="col-md-6">
          <label htmlFor="causeofloss" className="form-label">
            Cause of Loss <span className="text-danger">*</span>
          </label>
          <select
            className="form-select claim-form__input"
            id="causeofloss"
            name="causeofloss"
            value={formData.causeofloss}
            onChange={handleChange}
            required
          >
            <option value="">Select cause</option>
            <option value="Accident">Accident</option>
            <option value="Theft">Theft / Burglary</option>
            <option value="Fire">Fire</option>
            <option value="Natural Disaster">Natural Disaster</option>
            <option value="Health">Health / Medical Emergency</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="col-md-6">
          <label htmlFor="claimamount" className="form-label">Estimated Claim Amount (NPR)</label>
          <input
            type="number"
            className="form-control claim-form__input"
            id="claimamount"
            name="claimamount"
            value={formData.claimamount}
            onChange={handleChange}
            placeholder="e.g. 50000"
          />
        </div>

        {/* File Upload */}
        <div className="col-12">
          <label htmlFor="file" className="form-label">Upload Supporting Document</label>
          <input
            type="file"
            className="form-control claim-form__input"
            id="file"
            name="file"
            onChange={handleChange}
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
          />
          <div className="form-text claim-form__help-text">
            Max file size: 5MB. Accepted formats: PDF, JPG, PNG, DOC
          </div>
        </div>

        {/* Message */}
        <div className="col-12">
          <label htmlFor="message" className="form-label">Additional Details / Remarks</label>
          <textarea
            className="form-control claim-form__input"
            id="message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe the incident..."
          ></textarea>
        </div>

        {/* Submit */}
        <div className="col-12">
          <button type="submit" className="claim-form__submit-btn">
            Submit Claim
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