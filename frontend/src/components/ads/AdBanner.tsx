/**
 * AdBanner — Reusable ad slot component.
 * Renders a placeholder ad container that can be replaced with real ad network
 * code (Google AdSense, Media.net, etc.) in production.
 *
 * Supports multiple sizes for different placements:
 *  - leaderboard:    728×90  (top of page / between sections)
 *  - banner:         468×60  (inline / between content)
 *  - rectangle:      300×250 (sidebar)
 *  - large-rectangle: 336×280 (sidebar / in-content)
 *  - skyscraper:     160×600 (sidebar sticky)
 *  - mobile-banner:  320×50  (mobile header/footer)
 *  - full-width:     100%×90 (responsive full-width strip)
 */
"use client";

interface AdBannerProps {
  slot: string;                 // Unique ad slot ID (e.g., "homepage-top", "sidebar-1")
  size?: "leaderboard" | "banner" | "rectangle" | "large-rectangle" | "skyscraper" | "mobile-banner" | "full-width";
  className?: string;
  showLabel?: boolean;          // Show "Advertisement" label
}

const sizeMap = {
  leaderboard:      { width: "728px",  height: "90px"  },
  banner:           { width: "468px",  height: "60px"  },
  rectangle:        { width: "300px",  height: "250px" },
  "large-rectangle": { width: "336px",  height: "280px" },
  skyscraper:       { width: "160px",  height: "600px" },
  "mobile-banner":  { width: "320px",  height: "50px"  },
  "full-width":     { width: "100%",   height: "90px"  },
};

export function AdBanner({
  slot,
  size = "banner",
  className = "",
  showLabel = true,
}: AdBannerProps) {
  const dimensions = sizeMap[size];

  return (
    <div
      className={`ad-container flex flex-col items-center justify-center ${className}`}
      data-ad-slot={slot}
    >
      {showLabel && (
        <span className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">
          Advertisement
        </span>
      )}
      <div
        className="bg-gradient-to-br from-slate-50 to-slate-100 border border-dashed border-slate-300 
                   rounded-lg flex items-center justify-center overflow-hidden transition-all
                   hover:border-slate-400"
        style={{
          width: dimensions.width,
          height: dimensions.height,
          maxWidth: "100%",
        }}
      >
        {/*
          ────────────────────────────────────────────────────
          REPLACE THIS BLOCK WITH YOUR AD NETWORK CODE:
          
          Google AdSense example:
          <ins className="adsbygoogle"
               style={{ display: "block" }}
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot={slot}
               data-ad-format="auto"
               data-full-width-responsive="true" />
          
          Or any custom ad HTML / image banner.
          ────────────────────────────────────────────────────
        */}
        <div className="text-center px-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
            </svg>
            <span className="text-sm font-medium text-slate-400">Ad Space</span>
          </div>
          <span className="text-[10px] text-slate-400">
            {size === "full-width" ? "Responsive" : `${dimensions.width} × ${dimensions.height}`}
          </span>
        </div>
      </div>
    </div>
  );
}
