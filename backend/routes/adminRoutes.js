import { Router } from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  dashboardStats,
  listUsers,
  listApplications,
  updateApplicationStatus,
  listConsultations,
  updateConsultation,
  listMessages,
} from "../controllers/adminController.js";
const router = Router();
router.use(protect, adminOnly);
router.get("/stats", dashboardStats);
router.get("/users", listUsers);
router.get("/applications", listApplications);
router.patch("/applications/:id/status", updateApplicationStatus);
router.get("/consultations", listConsultations);
router.patch("/consultations/:id", updateConsultation);
router.get("/messages", listMessages);
export default router;
