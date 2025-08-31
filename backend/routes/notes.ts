import express from "express";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { asyncHandler, ok, ApiError } from "../utils/responses.js";
import { noteCreateValidator } from "../utils/validators.js";
import { validationResult } from "express-validator";
import Note from "../models/Note.js";

const router = express.Router();

// GET /api/notes
router.get(
  "/",
  requireAuth,
  asyncHandler(async (req: AuthedRequest, res: express.Response<any, Record<string, any>>) => {
    const notes = await Note.find({ user: req.auth!.id }).sort({ createdAt: -1 }).lean();
    return ok(res, notes);
  })
);

// POST /api/notes
router.post(
  "/",
  requireAuth,
  noteCreateValidator,
  asyncHandler(async (req: AuthedRequest, res: express.Response<any, Record<string, any>>) => {
    const result = validationResult(req);
    if (!result.isEmpty())
      throw new ApiError(400, "VALIDATION_ERROR", "Invalid inputs", result.array());

    const note = await Note.create({ user: req.auth!.id, content: req.body.content });
    return ok(res, note, 201);
  })
);

// DELETE /api/notes/:id
router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req: AuthedRequest, res: express.Response<any, Record<string, any>>) => {
    const note = await Note.findOne({ _id: req.params.id, user: req.auth!.id });
    if (!note) throw new ApiError(404, "NOTE_NOT_FOUND", "Note not found");
    await note.deleteOne();
    return ok(res, { message: "Deleted" });
  })
);

export default router;
