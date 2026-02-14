/**
 * API client — centralized fetch wrapper for backend communication.
 * Handles base URL, auth headers, and error formatting.
 */
import { ApiResponse, TutorProfile, TutorFilters, Subject, AuthResponse, Lead } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

/**
 * Generic fetch wrapper with error handling.
 */
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE}${endpoint}`;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Attach auth token if present (client-side only)
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("auth_token");
    if (token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "API request failed");
  }

  return json;
}

// ─── Tutor Endpoints ──────────────────────────────────────────────────────────

/**
 * Fetch paginated tutor listings with optional filters.
 * Used by both SSR pages and client-side filtering.
 */
export async function fetchTutors(
  filters: TutorFilters = {}
): Promise<ApiResponse<TutorProfile[]>> {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const query = params.toString();
  return apiFetch<TutorProfile[]>(`/tutors${query ? `?${query}` : ""}`);
}

/**
 * Fetch a single tutor profile by ID.
 */
export async function fetchTutorById(
  id: string
): Promise<ApiResponse<TutorProfile>> {
  return apiFetch<TutorProfile>(`/tutors/${id}`);
}

/**
 * Fetch available cities for location filter.
 */
export async function fetchCities(): Promise<ApiResponse<string[]>> {
  return apiFetch<string[]>("/tutors/cities");
}

// ─── Subject Endpoints ────────────────────────────────────────────────────────

/**
 * Fetch all subjects with tutor counts.
 */
export async function fetchSubjects(): Promise<ApiResponse<Subject[]>> {
  return apiFetch<Subject[]>("/subjects");
}

// ─── Auth Endpoints ───────────────────────────────────────────────────────────

export async function loginUser(
  email: string,
  password: string
): Promise<ApiResponse<AuthResponse>> {
  return apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
  role: string = "STUDENT"
): Promise<ApiResponse<AuthResponse>> {
  return apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, role }),
  });
}

// ─── Lead Endpoints ───────────────────────────────────────────────────────────

/**
 * Contact a tutor — creates a lead and deducts credits.
 */
export async function contactTutor(
  tutorId: string,
  message?: string
): Promise<ApiResponse<Lead>> {
  return apiFetch<Lead>("/leads", {
    method: "POST",
    body: JSON.stringify({ tutorId, message }),
  });
}

/**
 * Get current user's credit balance.
 */
export async function fetchCreditBalance(): Promise<
  ApiResponse<{ balance: number }>
> {
  return apiFetch<{ balance: number }>("/leads/credits");
}
