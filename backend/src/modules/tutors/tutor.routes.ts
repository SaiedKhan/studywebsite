/**
 * Tutor routes.
 * Maps HTTP endpoints to controller methods with validation middleware.
 */
import { Router } from "express";
import * as tutorController from "./tutor.controller";
import { validate } from "../../middleware";
import { tutorQuerySchema, tutorIdParamSchema } from "./tutor.validation";

const router = Router();

// Public routes — no auth required for marketplace browsing

// GET /api/tutors — Search & list tutors
router.get("/", validate(tutorQuerySchema, "query"), tutorController.listTutors);

// GET /api/tutors/cities — Available cities
router.get("/cities", tutorController.getCities);

// GET /api/tutors/:id — Single tutor profile
router.get("/:id", validate(tutorIdParamSchema, "params"), tutorController.getTutor);

export default router;
