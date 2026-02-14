/**
 * Subject routes — public endpoints for browsing subjects.
 */
import { Router } from "express";
import * as tutorController from "../tutors/tutor.controller";

const router = Router();

// GET /api/subjects — All subjects with tutor counts
router.get("/", tutorController.getSubjects);

export default router;
