/**
 * Auth controller — handles registration and login endpoints.
 */
import { Request, Response, NextFunction } from "express";
import * as authService from "./auth.service";
import { RegisterInput, LoginInput } from "./auth.validation";
import { sendSuccess } from "../../utils/response";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await authService.register(req.body as RegisterInput);
    sendSuccess(res, result, 201);
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await authService.login(req.body as LoginInput);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
