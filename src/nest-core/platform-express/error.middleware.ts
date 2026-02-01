import type { ErrorRequestHandler } from "express";
import { HttpException } from "./http.exception";

// as long as wi have global exception filter wi'll leave it for fallback
export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  if (res.headersSent) return;
  res.status(500).json({
    statusCode: 500,
    error: "InternalServerError",
    message: "Internal server error",
  });
};
