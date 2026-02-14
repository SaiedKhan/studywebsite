/**
 * Lead routes — all require authentication.
 */
import { Router } from "express";
import * as leadController from "./lead.controller";
import { authenticate, validate } from "../../middleware";
import { createLeadSchema } from "./lead.validation";

const router = Router();

// All lead routes require authentication
router.use(authenticate);

// POST /api/leads — Contact a tutor
router.post("/", validate(createLeadSchema), leadController.createLead);

// GET /api/leads — My lead history
router.get("/", leadController.getMyLeads);

// GET /api/leads/credits — Credit balance
router.get("/credits", leadController.getBalance);

export default router;
