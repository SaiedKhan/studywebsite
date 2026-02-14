/**
 * Tutor card component — the primary unit of the marketplace grid.
 * Shows tutor summary: photo, name, subjects, rating, rate, location.
 * Links to full profile page. Includes "Contact" CTA.
 */
import Link from "next/link";
import { TutorProfile } from "@/types";
import { formatCurrency, truncate, formatTeachingMode } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";

interface TutorCardProps {
  tutor: TutorProfile;
}

export function TutorCard({ tutor }: TutorCardProps) {
  const subjectNames = tutor.subjects.map((s) => s.subject.name);

  return (
    <article className="card group flex flex-col overflow-hidden">
      {/* Top section: avatar + key info */}
      <div className="p-5 flex gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="relative">
            <img
              src={
                tutor.user.avatarUrl ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${tutor.user.name}`
              }
              alt={tutor.user.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-slate-100"
              loading="lazy"
            />
            {tutor.isVerified && (
              <div
                className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center"
                title="Verified Tutor"
              >
                <svg
                  className="w-3 h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-900 truncate">
                {tutor.user.name}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-1 mt-0.5">
                {tutor.headline}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-lg font-bold text-brand-600">
                {formatCurrency(tutor.hourlyRate)}
              </div>
              <span className="text-xs text-slate-400">/hour</span>
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2">
            <StarRating
              rating={tutor.avgRating}
              reviewCount={tutor.totalReviews}
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Subject chips */}
      <div className="px-5 pb-3">
        <div className="flex flex-wrap gap-1.5">
          {subjectNames.slice(0, 3).map((name) => (
            <span key={name} className="badge-blue">
              {name}
            </span>
          ))}
          {subjectNames.length > 3 && (
            <span className="badge bg-slate-100 text-slate-500">
              +{subjectNames.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Meta info bar */}
      <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <div className="font-semibold text-slate-700">
            {tutor.experience}yr
          </div>
          <div className="text-slate-400">Experience</div>
        </div>
        <div>
          <div className="font-semibold text-slate-700">
            {tutor.totalStudents}
          </div>
          <div className="text-slate-400">Students</div>
        </div>
        <div>
          <div className="font-semibold text-slate-700">
            {formatTeachingMode(tutor.teachingMode).split(" ")[0]}
          </div>
          <div className="text-slate-400">Mode</div>
        </div>
      </div>

      {/* Location + CTA */}
      <div className="px-5 py-3 flex items-center justify-between border-t border-slate-100">
        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {tutor.city}
          {tutor.state ? `, ${tutor.state}` : ""}
        </div>
        <Link
          href={`/tutors/profile/${tutor.id}`}
          className="btn-primary text-sm py-2 px-4"
        >
          View Profile
        </Link>
      </div>
    </article>
  );
}
