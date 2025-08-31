import { body } from "express-validator";

export const sendOtpValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("dob").matches(/^\d{4}-\d{2}-\d{2}$/).withMessage("DOB must be YYYY-MM-DD"),
  body("email").isEmail().withMessage("Valid email is required")
];

export const verifyOtpValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("otp").isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits")
];

export const googleIdTokenValidator = [
  body("idToken").isString().withMessage("idToken is required")
];

export const noteCreateValidator = [
  body("content").trim().notEmpty().withMessage("Note content required")
];
