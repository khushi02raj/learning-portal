import jwt from "jsonwebtoken";
import env from "../../config/env.js";
import type { RequestHandler } from "express";
import type { AuthClaims } from "../../modules/auth/auth.types.js";

const requireAuth: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Missing access token" });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.auth = decoded as AuthClaims;
    return next();
  } catch (_error) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

const requireRoles =
  (...roles: string[]): RequestHandler =>
  (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res
        .status(403)
        .json({ success: false, message: "Insufficient permissions" });
    }

    return next();
  };

export { requireAuth, requireRoles };
