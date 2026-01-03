import Package from "../models/Package.js";

export const getPackages = async (req, res) => {
  try {
    const items = await Package.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPackage = async (req, res) => {
  try {
    const item = await Package.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Package not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addPackage = async (req, res) => {
  try {
    const { title, category, leadTime, bullets, featured, description } = req.body;
    const bulletsArr = typeof bullets === "string" ? bullets.split("||").map((s) => s.trim()).filter(Boolean) : bullets || [];
    const pkg = await Package.create({ title, category, leadTime, bullets: bulletsArr, featured: featured === "true" || featured === true, description });
    res.status(201).json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updatePackage = async (req, res) => {
  try {
    const data = req.body;
    if (data.bullets && typeof data.bullets === 'string') data.bullets = data.bullets.split('||').map(s=>s.trim()).filter(Boolean);
    const updated = await Package.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Package deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
