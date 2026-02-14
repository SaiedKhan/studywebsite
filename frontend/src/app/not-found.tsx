/**
 * Custom 404 page.
 */
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <h1 className="text-6xl font-bold text-slate-200 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-slate-700 mb-2">
        Page Not Found
      </h2>
      <p className="text-slate-500 mb-6 text-center max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Link href="/" className="btn-primary">
          Go Home
        </Link>
        <Link href="/tutors/home" className="btn-secondary">
          Browse Tutors
        </Link>
      </div>
    </div>
  );
}
