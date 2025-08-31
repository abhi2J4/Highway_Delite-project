import express from "express";
import rateLimit from "express-rate-limit";
import { validationResult } from "express-validator";
import { asyncHandler, ok, ApiError } from "../utils/responses.js";
import { sendOtpValidator, verifyOtpValidator, googleIdTokenValidator } from "../utils/validators.js";
import User from "../models/User.js";
import { sendOtpMail } from "../utils/mailer.js";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ParsedQs } from "qs";

const router = express.Router();
const otpLimiter = rateLimit({ windowMs: 60_000, max: 5 }); // 5/min/IP

function ensureValid(req: express.Request) {
  const result = validationResult(req);
  if (!result.isEmpty()) throw new ApiError(400, "VALIDATION_ERROR", "Invalid inputs", result.array());
}

// Generate a 6-digit code
const genOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// POST /api/auth/send-otp
router.post(
  "/send-otp",
  otpLimiter,
  sendOtpValidator,
  asyncHandler(async (req: express.Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, res: express.Response<any, Record<string, any>>) => {
    ensureValid(req);
    const { name, dob, email } = req.body;

    let user = await User.findOne({ email });
    const now = new Date();
    const otp = genOtp();
    const ttlMin = parseInt(process.env.OTP_TTL_MIN || "5", 10);
    const expires = new Date(now.getTime() + ttlMin * 60 * 1000);

    if (!user) {
      user = await User.create({
        name, dob, email, provider: "local", isVerified: false,
        otpCode: otp, otpExpiresAt: expires
      });
    } else {
      // if the account was created by Google, block OTP signup
      if (user.provider === "google")
        throw new ApiError(400, "GOOGLE_ACCOUNT", "Use Google login for this email");
      user.name = name; user.dob = dob;
      user.otpCode = otp; user.otpExpiresAt = expires;
      await user.save();
    }

    await sendOtpMail(email, otp);
    return ok(res, { message: "OTP sent" });
  })
);

// POST /api/auth/verify-otp
router.post(
  "/verify-otp",
  verifyOtpValidator,
  asyncHandler(async (req: express.Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, res: express.Response<any, Record<string, any>>) => {
    ensureValid(req);
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.provider !== "local")
      throw new ApiError(400, "ACCOUNT_NOT_FOUND", "Account not found for email");

    if (!user.otpCode || !user.otpExpiresAt)
      throw new ApiError(400, "OTP_NOT_REQUESTED", "No OTP requested");

    if (user.otpCode !== otp)
      throw new ApiError(400, "OTP_INVALID", "Incorrect OTP");

    if (user.otpExpiresAt.getTime() < Date.now())
      throw new ApiError(400, "OTP_EXPIRED", "OTP has expired");

    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "1d" });
    return ok(res, {
      token,
      user: { id: user.id, name: user.name, email: user.email, provider: user.provider }
    });
  })
);

// POST /api/auth/google  (client sends Google ID token)
router.post(
  "/google",
  googleIdTokenValidator,
  asyncHandler(async (req: express.Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, res: express.Response<any, Record<string, any>>) => {
    ensureValid(req);
    const { idToken } = req.body;

    const client = new OAuth2Client(); // no clientId needed just for verifyIdToken
    const ticket = await client.verifyIdToken({ idToken, audience: undefined });
    const payload = ticket.getPayload();
    if (!payload?.email || !payload.sub)
      throw new ApiError(400, "GOOGLE_INVALID", "Invalid Google token");

    const email = payload.email;
    const googleId = payload.sub;
    const name = payload.name || email.split("@")[0];

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        provider: "google",
        googleId,
        isVerified: true
      });
    } else {
      // If the user originally signed up with email/OTP, allow linking Google too
      if (user.provider === "local" && !user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "1d" });
    return ok(res, {
      token,
      user: { id: user.id, name: user.name, email: user.email, provider: user.provider }
    });
  })
);

export default router;
