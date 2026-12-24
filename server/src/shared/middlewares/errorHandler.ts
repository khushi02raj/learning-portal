import ApiError from "../utils/ApiError.js";
import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

const notFoundHandler: RequestHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: err.issues.map((e) => e.message).join(", "),
      ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {}),
    });
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {}),
  });
};

export { notFoundHandler, errorHandler };
