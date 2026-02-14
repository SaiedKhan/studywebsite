/**
 * Tutor listing grid — the main content area of the marketplace page.
 * Wraps TutorCards in a responsive grid and handles empty state.
 */
"use client";

import { TutorProfile, TutorFilters, Subject, PaginationMeta } from "@/types";
import { TutorCard } from "./TutorCard";
import { FilterSidebar } from "./FilterSidebar";
import { Pagination } from "@/components/ui/Pagination";
import { AdBanner, InFeedAd } from "@/components/ads";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface TutorListingProps {
  tutors: TutorProfile[];
  subjects: Subject[];
  cities: string[];
  meta: PaginationMeta;
  basePath: string;
  initialFilters: TutorFilters;
  pageTitle: string;
  pageDescription: string;
}

export function TutorListing({
  tutors,
  subjects,
  cities,
  meta,
  basePath,
  initialFilters,
  pageTitle,
  pageDescription,
}: TutorListingProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Build current params from URL
  const currentParams: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    currentParams[key] = value;
  });

  // Handle filter changes — update URL search params
  const handleFilterChange = useCallback(
    (filters: TutorFilters) => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      router.push(`${basePath}?${params.toString()}`);
    },
    [router, basePath]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">{pageTitle}</h1>
        <p className="mt-2 text-slate-500 max-w-2xl">{pageDescription}</p>
        <div className="mt-3 text-sm text-slate-400">
          {meta.total} tutor{meta.total !== 1 ? "s" : ""} found
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filter Sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0 space-y-5">
          <FilterSidebar
            subjects={subjects}
            cities={cities}
            currentFilters={initialFilters}
            onFilterChange={handleFilterChange}
          />

          {/* Sidebar Ad — below filters */}
          <div className="sticky top-24">
            <AdBanner slot="listing-sidebar-1" size="rectangle" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {tutors.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {tutors.map((tutor, index) => (
                  <>
                    <TutorCard key={tutor.id} tutor={tutor} />
                    {/* Insert in-feed ad after every 4th tutor card */}
                    {(index + 1) % 4 === 0 && index < tutors.length - 1 && (
                      <InFeedAd
                        key={`ad-${index}`}
                        slot={`listing-infeed-${Math.floor(index / 4)}`}
                      />
                    )}
                  </>
                ))}
              </div>

              {/* Leaderboard ad above pagination */}
              <div className="mt-6">
                <AdBanner slot="listing-bottom-leaderboard" size="full-width" />
              </div>

              <Pagination
                meta={meta}
                basePath={basePath}
                currentParams={currentParams}
              />
            </>
          ) : (
            /* Empty State */
            <div className="text-center py-16 px-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-10 h-10 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">
                No tutors found
              </h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Try adjusting your filters or search terms to find more tutors.
              </p>
              <button
                onClick={() => handleFilterChange({ page: "1" })}
                className="btn-secondary mt-4"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
