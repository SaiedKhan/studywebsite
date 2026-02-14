/**
 * Lead validation schemas.
 */
import { z } from "zod";

export const createLeadSchema = z.object({
  tutorId: z.string().uuid("Invalid tutor ID"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500).optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
