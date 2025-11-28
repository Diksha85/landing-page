const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    match: [/^[A-Za-z ]+$/, "Only letters allowed"],
  },
  lastName: {
    type: String,
    required: true,
    match: [/^[A-Za-z ]+$/, "Only letters allowed"],
  },
  mobileNumber: {
    type: String,
    required: true,
    match: [/^[0-9]{10}$/, "Must be 10 digits"],
  },
  altMobileNumber: {
    type: String,
    match: [/^[0-9]{10}$/, "Must be 10 digits"],
  },
  vehicleNumber: {
    type: String,
    required: true,
    maxlength: 16,
    uppercase: true,
  },
  vehicleType: {
    type: String,
    required: true,
  },
  title: {
    type: String,
  },
  dob: {
    type: Date,
    required: true,
    validate: {
      validator: function (v) {
        return v <= new Date();
      },
      message: "Future date not allowed",
    },
  },
  email: {
    type: String,
    required: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"],
  },
  gender: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Agent", agentSchema);
