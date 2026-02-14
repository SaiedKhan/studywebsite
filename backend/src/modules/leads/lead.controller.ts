/**
 * Lead controller — handles student contact/lead endpoints.
 */
import { Request, Response, NextFunction } from "express";
import * as leadService from "./lead.service";
import { CreateLeadInput } from "./lead.validation";
import { sendSuccess } from "../../utils/response";

/**
 * POST /api/leads — Create a new lead (contact tutor).
 * Requires authentication.
 */
export async function createLead(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = req.body as CreateLeadInput;
    const lead = await leadService.createLead(req.user!.userId, input);
    sendSuccess(res, lead, 201);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/leads — Get current student's lead history.
 */
export async function getMyLeads(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const leads = await leadService.getStudentLeads(req.user!.userId);
    sendSuccess(res, leads);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/credits/balance — Get credit balance.
 */
export async function getBalance(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const balance = await leadService.getCreditBalance(req.user!.userId);
    sendSuccess(res, { balance });
  } catch (err) {
    next(err);
  }
}
