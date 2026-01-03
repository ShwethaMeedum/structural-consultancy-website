import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getPackages, addPackage, updatePackage, deletePackage, getPackage } from "../controllers/packageController.js";

const router = express.Router();

router.get("/", getPackages);
router.get("/:id", getPackage);
router.post("/", protect, addPackage);
router.put("/:id", protect, updatePackage);
router.delete("/:id", protect, deletePackage);

export default router;
