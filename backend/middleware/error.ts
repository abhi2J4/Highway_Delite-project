import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/responses.js";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (process.env.NODE_ENV !== "production") console.error(err);
  if (err instanceof ApiError) {
    return res.status(err.status).json({
      ok: false,
      error: { code: err.code, message: err.message, details: err.details ?? null }
    });
  }
  return res.status(500).json({
    ok: false,
    error: { code: "INTERNAL_ERROR", message: "Something went wrong" }
  });
}
