// SelectField.jsx
import React from 'react';

const SelectField = ({ label, name, value, onChange, options }) => {
    return (
        <div className="mb-3">
            <label className="form-label fw-medium">{label}</label>
            <select name={name} value={value} onChange={onChange} className="form-select">
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectField;