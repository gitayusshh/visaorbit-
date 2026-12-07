import { Router } from "express";
import {
  createApplication,
  getMyApplications,
  trackApplication,
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadDocuments } from "../middleware/uploadMiddleware.js";
const router = Router();
router.post("/", protect, uploadDocuments, createApplication);
router.get("/mine", protect, getMyApplications);
router.get("/track", protect, trackApplication);
export default router;
