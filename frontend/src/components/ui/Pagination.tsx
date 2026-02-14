/**
 * Pagination component.
 * Renders page numbers with previous/next controls.
 * Uses URL search params for SEO-friendly pagination.
 */
import Link from "next/link";
import { PaginationMeta } from "@/types";

interface PaginationProps {
  meta: PaginationMeta;
  basePath: string;
  currentParams: Record<string, string>;
}

export function Pagination({ meta, basePath, currentParams }: PaginationProps) {
  const { page, totalPages, total } = meta;

  if (totalPages <= 1) return null;

  // Generate page numbers to display (show max 7 pages)
  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  const buildHref = (pageNum: number) => {
    const params = new URLSearchParams(currentParams);
    params.set("page", String(pageNum));
    return `${basePath}?${params.toString()}`;
  };

  return (
    <nav
      className="flex items-center justify-between border-t border-slate-200 pt-6 mt-8"
      aria-label="Pagination"
    >
      <p className="text-sm text-slate-500">
        Showing page <strong>{page}</strong> of <strong>{totalPages}</strong>{" "}
        ({total} tutors)
      </p>

      <div className="flex items-center gap-1">
        {/* Previous */}
        {page > 1 ? (
          <Link
            href={buildHref(page - 1)}
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Previous
          </Link>
        ) : (
          <span className="px-3 py-2 text-sm rounded-lg border border-slate-100 text-slate-300 cursor-not-allowed">
            Previous
          </span>
        )}

        {/* Page numbers */}
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`dots-${i}`} className="px-2 py-2 text-sm text-slate-400">
              ...
            </span>
          ) : (
            <Link
              key={p}
              href={buildHref(p)}
              className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                p === page
                  ? "bg-brand-600 text-white font-medium"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {p}
            </Link>
          )
        )}

        {/* Next */}
        {page < totalPages ? (
          <Link
            href={buildHref(page + 1)}
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Next
          </Link>
        ) : (
          <span className="px-3 py-2 text-sm rounded-lg border border-slate-100 text-slate-300 cursor-not-allowed">
            Next
          </span>
        )}
      </div>
    </nav>
  );
}
