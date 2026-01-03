import Structural from "../models/Structural.js";
import cloudinary from "../utils/cloudinary.js";

export const getStructural = async (req, res) => {
  const designs = await Structural.find();
  res.json(designs);
};

export const addStructural = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    const newDesign = await Structural.create({
      title: req.body.title,
      desc: req.body.desc,
      image: result.secure_url,
    });
    res.status(201).json(newDesign);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateStructural = async (req, res) => {
  const updated = await Structural.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

export const deleteStructural = async (req, res) => {
  await Structural.findByIdAndDelete(req.params.id);
  res.json({ message: "Structural design deleted" });
};
