/**
 * Tutor controller — handles HTTP requests.
 * Each method is an Express route handler that delegates to the service layer.
 */
import { Request, Response, NextFunction } from "express";
import * as tutorService from "./tutor.service";
import { TutorQueryParams } from "./tutor.validation";
import { sendSuccess } from "../../utils/response";

/**
 * GET /api/tutors
 * List tutors with filtering, search, sort, and pagination.
 */
export async function listTutors(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const query = req.query as unknown as TutorQueryParams;
    const result = await tutorService.listTutors(query);
    sendSuccess(res, result.tutors, 200, result.meta);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tutors/:id
 * Get a single tutor profile by ID.
 */
export async function getTutor(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const tutor = await tutorService.getTutorById(req.params.id);
    sendSuccess(res, tutor);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tutors/cities
 * Returns list of unique cities with active tutors.
 */
export async function getCities(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const cities = await tutorService.getAvailableCities();
    sendSuccess(res, cities);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/subjects
 * Returns all subjects with tutor counts.
 */
export async function getSubjects(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const subjects = await tutorService.getAllSubjects();
    sendSuccess(res, subjects);
  } catch (err) {
    next(err);
  }
}
