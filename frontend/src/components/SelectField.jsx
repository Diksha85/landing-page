import React from "react";

export default function SelectField({ label, options = [], value, onChange, required }) {
  return (
    <div className="field-block">
      {label && (
        <label>
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}
      <select value={value} onChange={onChange} required={required}>
        <option value="">Select {label}</option>
        {options.map((opt, index) => (
          <option key={index} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
