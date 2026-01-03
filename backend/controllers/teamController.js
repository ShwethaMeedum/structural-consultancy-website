import Team from "../models/Team.js";
import cloudinary from "../utils/cloudinary.js";

export const getTeam = async (req, res) => {
  const members = await Team.find();
  res.json(members);
};

export const addMember = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    const newMember = await Team.create({
      ...req.body,
      image: result.secure_url,
    });
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMember = async (req, res) => {
  await Team.findByIdAndDelete(req.params.id);
  res.json({ message: "Member deleted" });
};

export const updateMember = async (req, res) => {
  const updated = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};
