import { Router } from "express";
import {
  createConsultation,
  getMyConsultations,
} from "../controllers/consultationController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = Router();
router.post("/", protect, createConsultation);
router.get("/mine", protect, getMyConsultations);
export default router;
