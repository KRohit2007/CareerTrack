import express from "express";
import { body } from "express-validator";
import { protect } from "../middleware/auth.js";
import {
  getApplications, createApplication, getApplication,
  updateApplication, deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();
const validateApplication = [
  body("company").trim().notEmpty().withMessage("Company name is required.").isLength({ max: 100 }),
  body("role").trim().notEmpty().withMessage("Job role is required.").isLength({ max: 100 }),
  body("status").optional().isIn(["Applied", "Shortlisted", "Interview", "Selected", "Rejected"]),
  body("location").optional().isLength({ max: 100 }),
  body("notes").optional().isLength({ max: 1000 }),
  body("jobUrl").optional({ checkFalsy: true }).isURL().withMessage("Job link must be a valid URL.")
];

router.use(protect);
router.get("/", getApplications);
router.post("/", validateApplication, createApplication);
router.get("/:id", getApplication);
router.put("/:id", validateApplication, updateApplication);
router.delete("/:id", deleteApplication);

export default router;
