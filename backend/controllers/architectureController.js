import Architecture from "../models/Architecture.js";
import cloudinary from "../utils/cloudinary.js";

export const getArchitecture = async (req, res) => {
  const works = await Architecture.find();
  res.json(works);
};

export const addArchitecture = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    const newWork = await Architecture.create({
      title: req.body.title,
      desc: req.body.desc,
      image: result.secure_url,
    });
    res.status(201).json(newWork);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateArchitecture = async (req, res) => {
  const updated = await Architecture.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

export const deleteArchitecture = async (req, res) => {
  await Architecture.findByIdAndDelete(req.params.id);
  res.json({ message: "Architecture work deleted" });
};
