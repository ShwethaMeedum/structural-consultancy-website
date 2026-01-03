import Project from "../models/Project.js";
import cloudinary from "../utils/cloudinary.js";

export const getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

export const addProject = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    const project = await Project.create({
      title: req.body.title,
      desc: req.body.desc,
      image: result.secure_url,
      category: req.body.category || "General",
      description: req.body.description || req.body.desc || "",
      location: req.body.location || "",
      metrics: req.body.metrics || "",
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProject = async (req, res) => {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

export const deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Project deleted" });
};
