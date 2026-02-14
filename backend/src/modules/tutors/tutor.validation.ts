/**
 * Tutor validation schemas (Zod).
 * Used in route middleware to validate incoming requests.
 */
import { z } from "zod";

// Query params for tutor search/listing endpoint
export const tutorQuerySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("12"),
  subject: z.string().optional(),         // Filter by subject slug
  city: z.string().optional(),            // Filter by city (lowercase)
  minRate: z.string().optional(),         // Min hourly rate
  maxRate: z.string().optional(),         // Max hourly rate
  mode: z.enum(["ONLINE", "OFFLINE", "BOTH"]).optional(), // Teaching mode
  sort: z.enum(["rating", "price_asc", "price_desc", "experience"]).optional().default("rating"),
  search: z.string().optional(),          // Free-text name/headline search
});

export type TutorQueryParams = z.infer<typeof tutorQuerySchema>;

// Single tutor route param
export const tutorIdParamSchema = z.object({
  id: z.string().uuid("Invalid tutor ID format"),
});
