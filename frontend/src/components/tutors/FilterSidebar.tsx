/**
 * Filter sidebar component for tutor search.
 * Renders subject, city, price, and mode filters.
 * Calls onFilterChange when any filter is updated.
 */
"use client";

import { useState } from "react";
import { TutorFilters, Subject } from "@/types";

interface FilterSidebarProps {
  subjects: Subject[];
  cities: string[];
  currentFilters: TutorFilters;
  onFilterChange: (filters: TutorFilters) => void;
}

export function FilterSidebar({
  subjects,
  cities,
  currentFilters,
  onFilterChange,
}: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = (key: keyof TutorFilters, value: string) => {
    const newFilters = { ...currentFilters, [key]: value || undefined, page: "1" };
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    onFilterChange({ page: "1" });
  };

  const hasActiveFilters = Object.values(currentFilters).some(
    (v) => v && v !== "1" && v !== "12" && v !== "rating"
  );

  const filterContent = (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Search
        </label>
        <input
          type="text"
          placeholder="Search by name..."
          value={currentFilters.search || ""}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
      </div>

      {/* Subject Filter */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Subject
        </label>
        <select
          value={currentFilters.subject || ""}
          onChange={(e) => updateFilter("subject", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        >
          <option value="">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name} {s._count ? `(${s._count.tutors})` : ""}
            </option>
          ))}
        </select>
      </div>

      {/* City Filter */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          City
        </label>
        <select
          value={currentFilters.city || ""}
          onChange={(e) => updateFilter("city", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Price Range (₹/hr)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={currentFilters.minRate || ""}
            onChange={(e) => updateFilter("minRate", e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            min="0"
          />
          <span className="text-slate-400">–</span>
          <input
            type="number"
            placeholder="Max"
            value={currentFilters.maxRate || ""}
            onChange={(e) => updateFilter("maxRate", e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm
                       focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            min="0"
          />
        </div>
      </div>

      {/* Teaching Mode */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Teaching Mode
        </label>
        <div className="space-y-2">
          {[
            { value: "", label: "All Modes" },
            { value: "ONLINE", label: "Online" },
            { value: "OFFLINE", label: "In-Person" },
            { value: "BOTH", label: "Both Available" },
          ].map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="mode"
                value={option.value}
                checked={(currentFilters.mode || "") === option.value}
                onChange={(e) => updateFilter("mode", e.target.value)}
                className="text-brand-600 focus:ring-brand-500"
              />
              <span className="text-sm text-slate-600">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Sort By
        </label>
        <select
          value={currentFilters.sort || "rating"}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        >
          <option value="rating">Highest Rated</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="experience">Most Experienced</option>
        </select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button onClick={clearFilters} className="btn-ghost w-full text-sm text-red-500 hover:bg-red-50">
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile filter toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden flex items-center gap-2 btn-secondary text-sm mb-4 w-full justify-center"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        {isOpen ? "Hide Filters" : "Show Filters"}
        {hasActiveFilters && (
          <span className="badge-blue ml-1">Active</span>
        )}
      </button>

      {/* Mobile filter panel */}
      {isOpen && (
        <div className="lg:hidden bg-white rounded-xl border border-slate-200 p-5 mb-6">
          {filterContent}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 flex-shrink-0">
        <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Filters
          </h2>
          {filterContent}
        </div>
      </aside>
    </>
  );
}
