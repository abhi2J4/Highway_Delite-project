import express from "express";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { asyncHandler, ok } from "../utils/responses.js";
import User from "../models/User.js";

const router = express.Router();

router.get(
  "/",
  requireAuth,
  asyncHandler(async (req: AuthedRequest, res: express.Response<any, Record<string, any>>) => {
    const user = await User.findById(req.auth!.id).lean();
    if (!user) return ok(res, { }, 404);
    return ok(res, {
      id: user._id,
      name: user.name,
      email: user.email,
      provider: user.provider
    });
  })
);

export default router;
