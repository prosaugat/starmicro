// InputField.jsx
import React from 'react';

const InputField = ({ label, name, value, onChange, type = 'text', prefix, suffix, placeholder, required }) => {
    return (
        <div className="mb-3">
            <label className="form-label fw-medium">
                {label} {required && <span className="text-danger">*</span>}
            </label>
            <div className="input-group">
                {prefix && <span className="input-group-text">{prefix}</span>}
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="form-control"
                    placeholder={placeholder}
                />
                {suffix && <span className="input-group-text">{suffix}</span>}
            </div>
        </div>
    );
};

export default InputField;