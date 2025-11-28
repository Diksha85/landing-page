
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import "../styles/panel.css";

export default function AgentPanel() {
  const [formData, setFormData] = useState({
    mobileNumber: "",
    vehicleNumber: "",
    vehicleType: "",
    title: "",
    firstName: "",
    lastName: "",
    dob: "",
    altMobileNumber: "",
    email: "",
    gender: "",
  });

  const [error, setError] = useState("");

  const validateField = (field, value) => {
    const trimmedValue = value.trim();

    switch (field) {
      case "mobileNumber":
        if (!/^\d{10}$/.test(trimmedValue))
          return "Mobile number must be 10 digits.";
        break;

      case "altMobileNumber":
        if (trimmedValue && !/^\d{10}$/.test(trimmedValue))
          return "Alternate mobile number must be 10 digits.";
        break;

      case "firstName":
      case "lastName":
        if (trimmedValue === "")
          return `${field === "firstName" ? "First" : "Last"} name is required.`;
        if (!/^[a-zA-Z\s]+$/.test(trimmedValue))
          return `${
            field === "firstName" ? "First" : "Last"
          } name can only contain letters.`;
        break;

      case "vehicleNumber":
        if (!/^[A-Z0-9]{4,16}$/.test(trimmedValue))
          return "Vehicle number must be 4–16 characters (A–Z, 0–9).";
        break;

      case "dob":
        const today = new Date().toISOString().split("T")[0];
        if (trimmedValue > today) return "Date of birth cannot be a future date.";
        break;

      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue))
          return "Enter a valid email address.";
        break;

      case "vehicleType":
      case "title":
      case "gender":
        if (trimmedValue === "") return `Please select a ${field}.`;
        break;

      default:
        if (trimmedValue === "") return `Please fill the ${field}.`;
    }
    return "";
  };

  const handleChange = (field, value) => {
    let updatedValue = value;

    updatedValue = updatedValue.replace(/^\s+/, "");

    if (field === "firstName" || field === "lastName") {
      updatedValue = updatedValue.replace(/[^a-zA-Z\s]/g, ""); 
      updatedValue = updatedValue.replace(/\s+/g, " "); 
    }

    if (field === "mobileNumber" || field === "altMobileNumber")
      updatedValue = updatedValue.replace(/\D/g, "").slice(0, 10);

    if (field === "vehicleNumber")
      updatedValue = updatedValue.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 16);

    setFormData({ ...formData, [field]: updatedValue });

    const fieldError = validateField(field, updatedValue);
    setError(fieldError);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    for (const [key, val] of Object.entries(formData)) {
      const fieldError = validateField(key, val);
      if (fieldError) {
        setError(fieldError);
        return;
      }
    }

    try {
      const response = await fetch("http://localhost:5000/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        alert("✅ Data saved successfully!");
        setError("");
      } else {
        setError("❌ Failed to save data: " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      setError("❌ Something went wrong!");
    }
  };

  return (
    <div className="panel-container">
      <TopBar />
      <div className="main-content">
        <Sidebar />
        <div className="form-section">
          {error && (
            <div
              style={{
                color: "red",
                fontWeight: "600",
                marginBottom: "10px",
                fontSize: "16px",
              }}
            >
              {error}
            </div>
          )}

          <form className="form-card" onSubmit={handleSubmit}>
            <div className="two-col">
              <InputField
                label="Mobile Number"
                placeholder="Enter mobile number"
                value={formData.mobileNumber}
                onChange={(e) => handleChange("mobileNumber", e.target.value)}
                required
              />

              <InputField
                label="Vehicle Number"
                placeholder="Enter vehicle number"
                value={formData.vehicleNumber}
                onChange={(e) => handleChange("vehicleNumber", e.target.value)}
                required
              />

              <SelectField
                label="Vehicle Type"
                options={["Car", "Bike", "Auto"]}
                value={formData.vehicleType}
                onChange={(e) => handleChange("vehicleType", e.target.value)}
                required
              />

              <SelectField
                label="Title"
                options={["Mr", "Ms", "Mrs"]}
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                required
              />

              <InputField
                label="First Name"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                required
              />

              <InputField
                label="Last Name"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                required
              />

              <InputField
                label="Date of Birth"
                type="date"
                value={formData.dob}
                onChange={(e) => handleChange("dob", e.target.value)}
                required
                max={new Date().toISOString().split("T")[0]} 
              />

              <InputField
                label="Alternate Mobile Number"
                placeholder="Enter alternate number"
                value={formData.altMobileNumber}
                onChange={(e) => handleChange("altMobileNumber", e.target.value)}
              />

              <InputField
                label="Email"
                placeholder="Enter email address"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                required
              />

              <SelectField
                label="Gender"
                options={["Male", "Female", "Other"]}
                value={formData.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
