import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import {
  getStructural,
  addStructural,
  updateStructural,
  deleteStructural,
} from "../controllers/structuralController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getStructural);
router.post("/", protect, upload.single("image"), addStructural);
router.put("/:id", protect, updateStructural);
router.delete("/:id", protect, deleteStructural);

export default router;
