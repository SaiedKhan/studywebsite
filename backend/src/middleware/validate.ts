/**
 * Zod-based request validation middleware.
 * Validates body, query, or params against a Zod schema
 * and returns 400 with detailed error messages on failure.
 */
import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

type ValidationTarget = "body" | "query" | "params";

export function validate(schema: ZodSchema, target: ValidationTarget = "body") {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(req[target]);
      // Replace with parsed (coerced/transformed) values
      (req as any)[target] = parsed;
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const messages = err.errors.map(
          (e) => `${e.path.join(".")}: ${e.message}`
        );
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: messages,
        });
        return;
      }
      next(err);
    }
  };
}
