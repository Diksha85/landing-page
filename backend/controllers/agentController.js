const Agent = require("../models/agentModel");

exports.createAgent = async (req, res) => {
  try {

    const newAgent = new Agent(req.body);
    await newAgent.save();

    res.status(201).json({ success: true, message: "Agent saved successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
