/**
 * General utility functions for the frontend.
 */

/**
 * Format currency amount to Indian Rupee format.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Render star rating as an array of filled/empty indicators.
 * Returns an array like [true, true, true, true, false] for 4/5.
 */
export function getStarArray(rating: number, max = 5): boolean[] {
  return Array.from({ length: max }, (_, i) => i < Math.round(rating));
}

/**
 * Generate a readable label from a teaching mode enum.
 */
export function formatTeachingMode(mode: string): string {
  switch (mode) {
    case "ONLINE":
      return "Online Only";
    case "OFFLINE":
      return "In-Person Only";
    case "BOTH":
      return "Online & In-Person";
    default:
      return mode;
  }
}

/**
 * Capitalize the first letter, lowercase the rest.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Slugify a city name for URL usage: "New Delhi" → "new-delhi"
 */
export function slugifyCity(city: string): string {
  return city.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

/**
 * Reverse slugify: "new-delhi" → "New Delhi"
 */
export function deslugify(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Truncate text to a max length with ellipsis.
 */
export function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + "…";
}

/**
 * Build a clean page title for SEO.
 */
export function buildPageTitle(segments: string[]): string {
  return [...segments, "TutorConnect"].join(" | ");
}
