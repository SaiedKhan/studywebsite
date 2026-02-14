/**
 * InFeedAd — Ad unit designed to blend into tutor card grids.
 * Mimics the tutor card dimensions but displays an ad.
 * Inserted every N cards in the listing grid.
 */
"use client";

interface InFeedAdProps {
  slot: string;
  className?: string;
}

export function InFeedAd({ slot, className = "" }: InFeedAdProps) {
  return (
    <div
      className={`card border-dashed border-slate-300 flex flex-col items-center justify-center p-6 min-h-[200px] bg-gradient-to-br from-slate-50 to-blue-50/30 ${className}`}
      data-ad-slot={slot}
    >
      <span className="text-[10px] uppercase tracking-wider text-slate-400 mb-3">
        Sponsored
      </span>

      {/*
        REPLACE WITH AD NETWORK CODE or a custom sponsored tutor card.
        Example: a promoted tutor listing or a course banner.
      */}
      <div className="w-16 h-16 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
        <svg className="w-8 h-8 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
        </svg>
      </div>

      <p className="text-sm font-medium text-slate-500 text-center">
        Promoted Content
      </p>
      <p className="text-xs text-slate-400 mt-1 text-center">
        Advertise your tutoring services here
      </p>

      <button className="mt-4 text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors">
        Learn More →
      </button>
    </div>
  );
}
