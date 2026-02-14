/**
 * /tutors/home — Main tutor listing page
 * SSR with filters via URL search params.
 * This is the primary marketplace browse page.
 */
import { Metadata } from "next";
import { fetchTutors, fetchSubjects, fetchCities } from "@/lib/api";
import { TutorListing } from "@/components/tutors/TutorListing";
import { TutorFilters } from "@/types";

export const metadata: Metadata = {
  title: "Find Home Tutors Near You",
  description:
    "Browse verified home tutors across India. Filter by subject, location, price, and teaching mode. Book your first session today.",
  openGraph: {
    title: "Find Home Tutors Near You | TutorConnect",
    description:
      "Browse verified home tutors across India. Filter by subject, location, price, and teaching mode.",
  },
};

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function TutorsHomePage({ searchParams }: PageProps) {
  // Normalize search params into TutorFilters
  const filters: TutorFilters = {};
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value === "string") {
      (filters as any)[key] = value;
    }
  }

  // Fetch all data in parallel for fast SSR
  const [tutorsRes, subjectsRes, citiesRes] = await Promise.all([
    fetchTutors(filters).catch(() => ({
      data: [],
      meta: { page: 1, limit: 12, total: 0, totalPages: 0 },
    })),
    fetchSubjects().catch(() => ({ data: [] })),
    fetchCities().catch(() => ({ data: [] })),
  ]);

  return (
    <TutorListing
      tutors={tutorsRes.data || []}
      subjects={subjectsRes.data || []}
      cities={citiesRes.data || []}
      meta={tutorsRes.meta || { page: 1, limit: 12, total: 0, totalPages: 0 }}
      basePath="/tutors/home"
      initialFilters={filters}
      pageTitle="Find Home Tutors"
      pageDescription="Browse top-rated tutors across India. Filter by subject, location, price range, and teaching mode to find your perfect match."
    />
  );
}
