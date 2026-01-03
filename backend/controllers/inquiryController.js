import Inquiry from "../models/Inquiry.js";

export const createInquiry = async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);
    await inquiry.save();
    res.status(201).json({ message: "Inquiry received successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllInquiries = async (req, res) => {
  try {
    const data = await Inquiry.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
