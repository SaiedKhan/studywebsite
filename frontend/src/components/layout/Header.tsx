/**
 * Header component with navigation.
 * Responsive — hamburger menu on mobile, inline links on desktop.
 */
"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-lg">
              T
            </div>
            <span className="text-xl font-bold text-slate-900">
              Tutor<span className="text-brand-600">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/tutors/home"
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Find Tutors
            </Link>
            <Link
              href="/subjects"
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Subjects
            </Link>
            <Link
              href="/tutors/home?mode=ONLINE"
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Online Tutoring
            </Link>
            <div className="h-5 w-px bg-slate-200" />
            <Link href="/login" className="btn-ghost text-sm">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm">
              Get Started
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100 mt-2 pt-4 space-y-2">
            <Link
              href="/tutors/home"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Tutors
            </Link>
            <Link
              href="/subjects"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Subjects
            </Link>
            <Link
              href="/tutors/home?mode=ONLINE"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Online Tutoring
            </Link>
            <div className="border-t border-slate-100 pt-2 mt-2 flex gap-2">
              <Link href="/login" className="btn-ghost text-sm flex-1 text-center">
                Sign In
              </Link>
              <Link href="/register" className="btn-primary text-sm flex-1 text-center">
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
