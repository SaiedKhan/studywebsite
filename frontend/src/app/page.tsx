/**
 * Homepage — Landing page with hero section, subject links, and featured tutors.
 * Server-side rendered for SEO.
 */
import Link from "next/link";
import { fetchTutors, fetchSubjects } from "@/lib/api";
import { TutorCard } from "@/components/tutors/TutorCard";
import { AdBanner } from "@/components/ads/AdBanner";

export default async function HomePage() {
  // Fetch featured tutors and subjects in parallel
  const [tutorsRes, subjectsRes] = await Promise.all([
    fetchTutors({ sort: "rating", limit: "6" }).catch(() => null),
    fetchSubjects().catch(() => null),
  ]);

  const featuredTutors = tutorsRes?.data || [];
  const subjects = subjectsRes?.data || [];

  return (
    <>
      {/* ─── Hero Section ──────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-brand-300 rounded-full blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Find the Perfect
              <span className="block text-amber-300">Tutor for You</span>
            </h1>
            <p className="mt-5 text-lg text-blue-100 max-w-xl">
              Connect with verified, experienced tutors for any subject.
              Online and in-person tutoring across India — tailored to your
              learning goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tutors/home"
                className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                Browse Tutors
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/subjects"
                className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors"
              >
                Explore Subjects
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm text-blue-200">Expert Tutors</div>
              </div>
              <div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm text-blue-200">Subjects</div>
              </div>
              <div>
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-blue-200">Students Helped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Ad: Leaderboard after Hero ─────────────────────────────────── */}
      <section className="py-4 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdBanner slot="homepage-top-leaderboard" size="full-width" />
        </div>
      </section>

      {/* ─── Subject Browse ────────────────────────────────────────────────── */}
      {subjects.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Browse by Subject
              </h2>
              <p className="mt-2 text-slate-500">
                Find specialized tutors in your area of study
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {subjects.map((subject) => (
                <Link
                  key={subject.id}
                  href={`/tutors/${subject.slug}`}
                  className="card flex flex-col items-center gap-2 p-5 text-center hover:border-brand-200 hover:bg-brand-50/50 transition-all group"
                >
                  <span className="text-2xl">{subject.icon || "📖"}</span>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-brand-700">
                    {subject.name}
                  </span>
                  {subject._count && (
                    <span className="text-xs text-slate-400">
                      {subject._count.tutors} tutor
                      {subject._count.tutors !== 1 ? "s" : ""}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Ad: Banner between Subject & Tutors ──────────────────────── */}
      <section className="py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdBanner slot="homepage-mid-banner" size="leaderboard" />
        </div>
      </section>

      {/* ─── Featured Tutors ───────────────────────────────────────────────── */}
      {featuredTutors.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Top Rated Tutors
                </h2>
                <p className="mt-2 text-slate-500">
                  Highly reviewed tutors trusted by hundreds of students
                </p>
              </div>
              <Link
                href="/tutors/home"
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredTutors.map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </div>
            <div className="text-center mt-8 sm:hidden">
              <Link href="/tutors/home" className="btn-primary">
                View All Tutors
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ─── How It Works ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              How TutorConnect Works
            </h2>
            <p className="mt-2 text-slate-500">
              Three simple steps to start learning
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Search & Filter",
                desc: "Browse tutors by subject, location, price, or teaching mode. Our smart filters help you find the perfect match.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Contact Tutor",
                desc: "Review profiles, check ratings, and send a message to your chosen tutor. Use credits to unlock contact details.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Start Learning",
                desc: "Schedule sessions at your convenience — online or in-person. Track progress and leave reviews to help others.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div key={item.step} className="card p-6 text-center">
                <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-600 text-white text-sm font-bold mb-3">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Ad: Between How-It-Works & CTA ───────────────────────────── */}
      <section className="py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdBanner slot="homepage-bottom-leaderboard" size="full-width" />
        </div>
      </section>

      {/* ─── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-brand-600 to-brand-800 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Are You a Tutor?
            </h2>
            <p className="text-blue-100 max-w-lg mx-auto mb-6">
              Join TutorConnect and reach thousands of students looking for
              expert guidance. Set your own schedule and rates.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              Register as Tutor
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
