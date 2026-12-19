import express from "express";
import { body } from "express-validator";
import { register, login, currentUser } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", [
  body("name").trim().notEmpty().withMessage("Name is required.").isLength({ max: 60 }),
  body("email").trim().isEmail().withMessage("Enter a valid email address."),
  body("password").isLength({ min: 8 }).withMessage("Password must contain at least 8 characters.")
], register);

router.post("/login", [
  body("email").trim().isEmail().withMessage("Enter a valid email address."),
  body("password").notEmpty().withMessage("Password is required.")
], login);

router.get("/me", protect, currentUser);

export default router;
