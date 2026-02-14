/**
 * Footer component.
 * Contains navigation links, subject categories, and legal info.
 */
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-bold">
                T
              </div>
              <span className="text-lg font-bold text-white">
                TutorConnect
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs">
              India&apos;s trusted platform to find verified tutors for every
              subject, online and in-person.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tutors/home" className="hover:text-white transition-colors">
                  Find Tutors
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-white transition-colors">
                  Browse Subjects
                </Link>
              </li>
              <li>
                <Link href="/tutors/home?mode=ONLINE" className="hover:text-white transition-colors">
                  Online Tutoring
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Become a Tutor
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Subjects */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Popular Subjects
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tutors/math" className="hover:text-white transition-colors">
                  Mathematics
                </Link>
              </li>
              <li>
                <Link href="/tutors/physics" className="hover:text-white transition-colors">
                  Physics
                </Link>
              </li>
              <li>
                <Link href="/tutors/english" className="hover:text-white transition-colors">
                  English
                </Link>
              </li>
              <li>
                <Link href="/tutors/computer-science" className="hover:text-white transition-colors">
                  Computer Science
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Cities */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Popular Cities
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tutors/in-delhi" className="hover:text-white transition-colors">
                  Tutors in Delhi
                </Link>
              </li>
              <li>
                <Link href="/tutors/in-mumbai" className="hover:text-white transition-colors">
                  Tutors in Mumbai
                </Link>
              </li>
              <li>
                <Link href="/tutors/in-bangalore" className="hover:text-white transition-colors">
                  Tutors in Bangalore
                </Link>
              </li>
              <li>
                <Link href="/tutors/in-chennai" className="hover:text-white transition-colors">
                  Tutors in Chennai
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} TutorConnect. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link href="#" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-slate-300">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-slate-300">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
