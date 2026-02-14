/**
 * Shared TypeScript types mirroring the backend API responses.
 * These are used across components and pages.
 */

// ─── User Types ───────────────────────────────────────────────────────────────

export type UserRole = "STUDENT" | "TUTOR" | "ADMIN";

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

export interface AuthResponse {
  user: UserSummary & { role: UserRole };
  token: string;
}

// ─── Subject Types ────────────────────────────────────────────────────────────

export interface Subject {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  _count?: {
    tutors: number;
  };
}

// ─── Tutor Types ──────────────────────────────────────────────────────────────

export type TeachingMode = "ONLINE" | "OFFLINE" | "BOTH";

export interface TutorSubject {
  id: string;
  subject: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string | null;
  createdAt: string;
}

export interface Availability {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
}

export interface TutorProfile {
  id: string;
  userId: string;
  headline: string;
  bio: string;
  experience: number;
  hourlyRate: number;
  city: string;
  state: string | null;
  country: string;
  teachingMode: TeachingMode;
  isVerified: boolean;
  isActive: boolean;
  avgRating: number;
  totalReviews: number;
  totalStudents: number;
  responseTime: string | null;
  user: UserSummary;
  subjects: TutorSubject[];
  reviews: Review[];
  availability: Availability[];
  createdAt: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: PaginationMeta;
}

// ─── Filter/Search Types ──────────────────────────────────────────────────────

export interface TutorFilters {
  subject?: string;
  city?: string;
  minRate?: string;
  maxRate?: string;
  mode?: TeachingMode;
  sort?: "rating" | "price_asc" | "price_desc" | "experience";
  search?: string;
  page?: string;
  limit?: string;
}

// ─── Lead Types ───────────────────────────────────────────────────────────────

export interface Lead {
  id: string;
  studentId: string;
  tutorId: string;
  message: string | null;
  status: "PENDING" | "UNLOCKED" | "CONTACTED" | "CLOSED";
  creditsUsed: number;
  createdAt: string;
  tutor?: {
    user: { name: string; avatarUrl: string | null };
  };
}
