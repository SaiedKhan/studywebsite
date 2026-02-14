/**
 * Tutor profile view — full-page component for a single tutor.
 * Shows detailed bio, subjects, reviews, availability, and contact CTA.
 */
"use client";

import { useState } from "react";
import Link from "next/link";
import { TutorProfile } from "@/types";
import { formatCurrency, formatTeachingMode } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { ContactModal } from "./ContactModal";
import { AdBanner } from "@/components/ads";

interface TutorProfileViewProps {
  tutor: TutorProfile;
}

export function TutorProfileView({ tutor }: TutorProfileViewProps) {
  const [contactOpen, setContactOpen] = useState(false);

  const subjectNames = tutor.subjects.map((s) => s.subject.name);

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link href="/" className="hover:text-brand-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/tutors/home" className="hover:text-brand-600">
            Tutors
          </Link>
          <span>/</span>
          <span className="text-slate-900">{tutor.user.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ─── Main Content ────────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row gap-5">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={
                        tutor.user.avatarUrl ||
                        `https://api.dicebear.com/7.x/initials/svg?seed=${tutor.user.name}`
                      }
                      alt={tutor.user.name}
                      className="w-24 h-24 rounded-xl object-cover border-2 border-slate-100"
                    />
                    {tutor.isVerified && (
                      <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Verified
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {tutor.user.name}
                  </h1>
                  <p className="text-slate-500 mt-1">{tutor.headline}</p>
                  <div className="mt-3">
                    <StarRating
                      rating={tutor.avgRating}
                      reviewCount={tutor.totalReviews}
                      size="md"
                    />
                  </div>
                  {/* Quick stats */}
                  <div className="flex flex-wrap gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {tutor.city}{tutor.state ? `, ${tutor.state}` : ""}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {tutor.experience} years experience
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                      </svg>
                      {tutor.totalStudents} students
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About / Bio */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                About
              </h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {tutor.bio}
              </p>
            </div>

            {/* Subjects */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Subjects
              </h2>
              <div className="flex flex-wrap gap-2">
                {tutor.subjects.map((ts) => (
                  <Link
                    key={ts.id}
                    href={`/tutors/${ts.subject.slug}`}
                    className="badge-blue px-3 py-1.5 text-sm hover:bg-blue-100 transition-colors"
                  >
                    {ts.subject.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Availability */}
            {tutor.availability.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-3">
                  Availability
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {tutor.availability.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center gap-2 text-sm bg-slate-50 rounded-lg px-3 py-2"
                    >
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="font-medium text-slate-700 capitalize">
                        {slot.day.toLowerCase()}
                      </span>
                      <span className="text-slate-400">
                        {slot.startTime}–{slot.endTime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ad: In-content banner between availability and reviews */}
            <div className="py-2">
              <AdBanner slot="profile-in-content" size="full-width" />
            </div>

            {/* Reviews */}
            {tutor.reviews.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  Student Reviews
                </h2>
                <div className="space-y-4">
                  {tutor.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm font-medium text-slate-600">
                            {review.author.charAt(0)}
                          </div>
                          <span className="text-sm font-medium text-slate-700">
                            {review.author}
                          </span>
                        </div>
                        <StarRating
                          rating={review.rating}
                          size="sm"
                          showValue={false}
                        />
                      </div>
                      {review.comment && (
                        <p className="text-sm text-slate-600 ml-10">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Sidebar ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Price Card */}
              <div className="card p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-brand-600">
                    {formatCurrency(tutor.hourlyRate)}
                  </div>
                  <div className="text-sm text-slate-400">per hour</div>
                </div>

                <div className="space-y-3 mb-5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Teaching Mode</span>
                    <span className="font-medium">
                      {formatTeachingMode(tutor.teachingMode)}
                    </span>
                  </div>
                  {tutor.responseTime && (
                    <div className="flex justify-between text-slate-600">
                      <span>Response Time</span>
                      <span className="font-medium capitalize">
                        {tutor.responseTime}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Location</span>
                    <span className="font-medium">{tutor.city}</span>
                  </div>
                </div>

                <button
                  onClick={() => setContactOpen(true)}
                  className="btn-primary w-full text-center py-3"
                >
                  Contact Tutor
                </button>

                <p className="text-xs text-slate-400 text-center mt-3">
                  1 credit required to unlock contact details
                </p>
              </div>

              {/* Trust Signals */}
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">
                  Why choose {tutor.user.name.split(" ")[0]}?
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {tutor.isVerified && (
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Identity verified
                    </li>
                  )}
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {tutor.experience} years of teaching experience
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {tutor.totalStudents} students taught
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Rated {tutor.avgRating}/5 by {tutor.totalReviews} reviews
                  </li>
                </ul>
              </div>

              {/* Sidebar Ad — below trust signals */}
              <AdBanner slot="profile-sidebar-ad" size="rectangle" />
            </div>
          </div>
        </div>
      </div>

      <ContactModal
        tutor={tutor}
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
