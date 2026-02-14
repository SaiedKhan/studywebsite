/**
 * /subjects — Browse all available subjects.
 * SEO page listing all subjects with tutor counts and links.
 */
import { Metadata } from "next";
import Link from "next/link";
import { fetchSubjects } from "@/lib/api";
import { AdBanner } from "@/components/ads/AdBanner";

export const metadata: Metadata = {
  title: "Browse Subjects | TutorConnect",
  description:
    "Explore all subjects available on TutorConnect. Find expert tutors for Mathematics, Science, Languages, Arts, and more.",
};

export default async function SubjectsPage() {
  const res = await fetchSubjects().catch(() => ({ data: [] }));
  const subjects = res.data || [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
          Browse Subjects
        </h1>
        <p className="mt-3 text-slate-500 max-w-lg mx-auto">
          Find expert tutors for any subject. Click a subject to see all
          available tutors, their ratings, and pricing.
        </p>
      </div>

      {/* Ad: Leaderboard after title */}
      <div className="mb-8">
        <AdBanner slot="subjects-top-leaderboard" size="full-width" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            href={`/tutors/${subject.slug}`}
            className="card p-6 flex flex-col items-center text-center
                       hover:border-brand-300 hover:shadow-md transition-all group"
          >
            <span className="text-4xl mb-3">{subject.icon || "📖"}</span>
            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-brand-600 transition-colors">
              {subject.name}
            </h2>
            {subject._count && (
              <p className="text-sm text-slate-400 mt-1">
                {subject._count.tutors} tutor
                {subject._count.tutors !== 1 ? "s" : ""} available
              </p>
            )}
            <span className="mt-3 text-sm text-brand-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Browse Tutors →
            </span>
          </Link>
        ))}
      </div>

      {subjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500">
            No subjects available. Check back soon!
          </p>
        </div>
      )}

      {/* Ad: Bottom leaderboard */}
      <div className="mt-10">
        <AdBanner slot="subjects-bottom-leaderboard" size="full-width" />
      </div>
    </div>
  );
}
