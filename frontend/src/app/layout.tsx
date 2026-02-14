import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdBanner } from "@/components/ads/AdBanner";

export const metadata: Metadata = {
  title: {
    default: "TutorConnect — Find Expert Tutors Near You",
    template: "%s | TutorConnect",
  },
  description:
    "Connect with verified, experienced tutors for any subject. Online and in-person tutoring across India. Find the perfect tutor today.",
  keywords: [
    "tutors",
    "home tutors",
    "online tutoring",
    "private tuition",
    "find a tutor",
    "best tutors in India",
  ],
  openGraph: {
    type: "website",
    siteName: "TutorConnect",
    title: "TutorConnect — Find Expert Tutors Near You",
    description:
      "Connect with verified, experienced tutors for any subject. Online and in-person tutoring across India.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />

        {/* Global top ad banner — below header on every page */}
        <div className="bg-slate-50 border-b border-slate-100 py-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AdBanner slot="global-top-banner" size="leaderboard" />
          </div>
        </div>

        <main className="flex-1">{children}</main>

        {/* Global bottom ad banner — above footer on every page */}
        <div className="bg-slate-50 border-t border-slate-100 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AdBanner slot="global-bottom-banner" size="full-width" />
          </div>
        </div>

        <Footer />
      </body>
    </html>
  );
}
