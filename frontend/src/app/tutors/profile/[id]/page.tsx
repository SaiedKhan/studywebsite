/**
 * /tutors/profile/[id] — Individual tutor profile page.
 * SSR with full profile details, reviews, availability, and contact CTA.
 */
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchTutorById } from "@/lib/api";
import { TutorProfileView } from "@/components/tutors/TutorProfileView";
import { buildPageTitle } from "@/lib/utils";

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const res = await fetchTutorById(params.id);
    const tutor = res.data;
    if (!tutor) return { title: "Tutor Not Found" };

    const subjects = tutor.subjects.map((s) => s.subject.name).join(", ");
    return {
      title: buildPageTitle([tutor.user.name, `${subjects} Tutor`]),
      description: `${tutor.user.name} — ${tutor.headline}. ${tutor.experience} years experience. ${tutor.city}. Book online or in-person sessions.`,
      openGraph: {
        title: `${tutor.user.name} — ${tutor.headline}`,
        description: `Rated ${tutor.avgRating}/5 by ${tutor.totalReviews} students. ${tutor.experience} years experience teaching ${subjects}.`,
      },
    };
  } catch {
    return { title: "Tutor Not Found" };
  }
}

export default async function TutorProfilePage({ params }: PageProps) {
  try {
    const res = await fetchTutorById(params.id);
    if (!res.data) notFound();

    return <TutorProfileView tutor={res.data} />;
  } catch {
    notFound();
  }
}
