/**
 * Global error-handling middleware.
 * Catches all errors thrown or passed via next() and returns
 * a consistent JSON error response.
 */
import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";
import { logger } from "../config";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Log full error in development, structured in production
  if (err instanceof AppError) {
    logger.warn(`AppError: ${err.message}`, {
      statusCode: err.statusCode,
      stack: err.stack,
    });
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Unexpected errors — log full stack, return generic message
  logger.error("Unhandled error", {
    message: err.message,
    stack: err.stack,
  });

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
