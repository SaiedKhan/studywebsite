/**
 * /tutors/[slug] — Dynamic SSR route for subject and city-based tutor pages.
 *
 * Route Pattern Logic:
 * - /tutors/math         → Subject page (slug matches a subject)
 * - /tutors/in-delhi     → City page (slug starts with "in-")
 * - /tutors/home         → Handled by /tutors/home/page.tsx (not this route)
 *
 * Generates rich SEO metadata per page. Enables search engines to index
 * pages like "Math Tutors in India" or "Tutors in Delhi".
 */
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchTutors, fetchSubjects, fetchCities } from "@/lib/api";
import { TutorListing } from "@/components/tutors/TutorListing";
import { TutorFilters, Subject } from "@/types";
import { deslugify, buildPageTitle } from "@/lib/utils";

interface PageProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

/**
 * Determine whether this slug represents a subject or a city.
 */
function parseSlug(slug: string): { type: "subject" | "city"; value: string } {
  if (slug.startsWith("in-")) {
    return { type: "city", value: deslugify(slug.slice(3)) };
  }
  return { type: "subject", value: slug };
}

/**
 * Dynamic metadata generation for SEO.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type, value } = parseSlug(params.slug);

  if (type === "subject") {
    const subjectsRes = await fetchSubjects().catch(() => ({ data: [] }));
    const subject = (subjectsRes.data || []).find(
      (s: Subject) => s.slug === value
    );
    const name = subject?.name || deslugify(value);

    return {
      title: buildPageTitle([`${name} Tutors`]),
      description: `Find expert ${name} tutors near you. Compare ratings, experience, and hourly rates. Book online or in-person ${name} tutoring sessions across India.`,
      openGraph: {
        title: `${name} Tutors | TutorConnect`,
        description: `Browse verified ${name} tutors. Filter by location, price, and teaching mode.`,
      },
    };
  }

  // City page
  return {
    title: buildPageTitle([`Tutors in ${value}`]),
    description: `Find the best home tutors in ${value}. Browse verified tutors for all subjects with reviews, ratings, and transparent pricing.`,
    openGraph: {
      title: `Tutors in ${value} | TutorConnect`,
      description: `Top-rated tutors in ${value}. Online and in-person tutoring available.`,
    },
  };
}

export default async function TutorSlugPage({ params, searchParams }: PageProps) {
  const { type, value } = parseSlug(params.slug);

  // Build filter from slug
  const filters: TutorFilters = {};

  if (type === "subject") {
    filters.subject = value;
  } else {
    filters.city = value;
  }

  // Merge URL search params
  for (const [key, val] of Object.entries(searchParams)) {
    if (typeof val === "string") {
      (filters as any)[key] = val;
    }
  }

  // Parallel data fetch
  const [tutorsRes, subjectsRes, citiesRes] = await Promise.all([
    fetchTutors(filters).catch(() => ({
      data: [],
      meta: { page: 1, limit: 12, total: 0, totalPages: 0 },
    })),
    fetchSubjects().catch(() => ({ data: [] })),
    fetchCities().catch(() => ({ data: [] })),
  ]);

  // Determine page title based on route type
  let pageTitle: string;
  let pageDescription: string;

  if (type === "subject") {
    const subjectList = subjectsRes.data || [];
    const subject = subjectList.find((s: Subject) => s.slug === value);
    const name = subject?.name || deslugify(value);

    pageTitle = `${name} Tutors`;
    pageDescription = `Find verified ${name} tutors with proven track records. Compare experience, reviews, and rates to choose the best ${name} tutor for your needs.`;
  } else {
    pageTitle = `Tutors in ${value}`;
    pageDescription = `Top-rated home tutors in ${value}. Browse by subject, check reviews, and book online or in-person sessions with trusted local tutors.`;
  }

  return (
    <TutorListing
      tutors={tutorsRes.data || []}
      subjects={subjectsRes.data || []}
      cities={citiesRes.data || []}
      meta={tutorsRes.meta || { page: 1, limit: 12, total: 0, totalPages: 0 }}
      basePath={`/tutors/${params.slug}`}
      initialFilters={filters}
      pageTitle={pageTitle}
      pageDescription={pageDescription}
    />
  );
}
