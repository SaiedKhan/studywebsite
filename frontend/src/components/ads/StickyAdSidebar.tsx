/**
 * StickyAdSidebar — A sticky sidebar ad widget.
 * Used in tutor profile pages and listing pages where
 * the sidebar has remaining space.
 */
"use client";

import { AdBanner } from "./AdBanner";

interface StickyAdSidebarProps {
  slot?: string;
  className?: string;
}

export function StickyAdSidebar({
  slot = "sidebar-sticky",
  className = "",
}: StickyAdSidebarProps) {
  return (
    <div className={`sticky top-24 space-y-4 ${className}`}>
      <AdBanner slot={`${slot}-rect`} size="rectangle" />
      <AdBanner slot={`${slot}-rect-2`} size="rectangle" className="hidden lg:flex lg:flex-col" />
    </div>
  );
}
