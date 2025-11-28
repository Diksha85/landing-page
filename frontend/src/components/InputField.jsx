import React from "react";

export default function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  max,     
  min     
}) {
  return (
    <div className="field-block">
      {label && (
        <label>
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        max={max}    
        min={min}
      />
    </div>
  );
}
