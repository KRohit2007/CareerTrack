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
  body("appliedDate")
    .notEmpty().withMessage("Applied date is required.")
    .bail()
    .isISO8601({ strict: true, strictSeparator: true }).withMessage("Applied date must be a valid date.")
    .bail()
    .custom(value => {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
      if (!match) return false;

      const [, year, month, day] = match.map((part, index) => index === 0 ? part : Number(part));
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        throw new Error("Applied date must be a valid date.");
      }

      if (value > new Date().toISOString().slice(0, 10)) {
        throw new Error("Applied date cannot be a future date.");
      }
      return true;
    }),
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
