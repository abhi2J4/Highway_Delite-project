import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiError } from "../utils/responses.js";

export interface AuthPayload { id: string }
export interface AuthedRequest extends Request { auth?: AuthPayload }

export function requireAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) throw new ApiError(401, "NO_TOKEN", "Authorization header missing");
  const token = header.replace("Bearer ", "");
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as AuthPayload;
    req.auth = decoded;
    next();
  } catch {
    throw new ApiError(401, "INVALID_TOKEN", "Invalid or expired token");
  }
}
