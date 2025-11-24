// RadioGroup.jsx
import React from 'react';

const RadioGroup = ({ label, name, value, onChange, options }) => {
    return (
        <div className="mb-3">
            <label className="form-label fw-medium d-block">{label}</label>
            {options.map((opt) => (
                <div key={opt.value} className="form-check form-check-inline">
                    <input
                        className="form-check-input"
                        type="radio"
                        name={name}
                        id={`${name}-${opt.value}`}
                        value={opt.value}            // <-- Important!
                        checked={value === opt.value}
                        onChange={() => onChange(name, opt.value)}
                    />

                    <label className="form-check-label" htmlFor={`${name}-${opt.value}`}>
                        {opt.label}
                    </label>
                </div>
            ))}
        </div>
    );
};

export default RadioGroup;