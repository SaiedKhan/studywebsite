/**
 * Tutor service — business logic layer.
 * Handles all database queries for tutor operations.
 * Controllers call service methods; services never touch req/res.
 */
import { prisma } from "../../config";
import { TutorQueryParams } from "./tutor.validation";
import { NotFoundError } from "../../utils/errors";

// Fields to include when returning tutor data
const tutorInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      avatarUrl: true,
    },
  },
  subjects: {
    include: {
      subject: {
        select: { id: true, name: true, slug: true },
      },
    },
  },
  availability: true,
  reviews: {
    take: 3,
    orderBy: { createdAt: "desc" as const },
  },
} as const;

/**
 * List tutors with filters, search, sorting, and pagination.
 */
export async function listTutors(query: TutorQueryParams) {
  const page = Math.max(1, parseInt(query.page || "1", 10));
  const limit = Math.min(50, Math.max(1, parseInt(query.limit || "12", 10)));
  const skip = (page - 1) * limit;

  // Build dynamic where clause
  const where: Record<string, any> = {
    isActive: true,
  };

  // Subject filter — match by slug
  if (query.subject) {
    where.subjects = {
      some: {
        subject: { slug: query.subject.toLowerCase() },
      },
    };
  }

  // City filter
  if (query.city) {
    where.city = {
      equals: query.city.toLowerCase(),
      mode: "insensitive",
    };
  }

  // Price range
  if (query.minRate || query.maxRate) {
    where.hourlyRate = {};
    if (query.minRate) where.hourlyRate.gte = parseFloat(query.minRate);
    if (query.maxRate) where.hourlyRate.lte = parseFloat(query.maxRate);
  }

  // Teaching mode filter
  if (query.mode) {
    if (query.mode === "ONLINE") {
      where.teachingMode = { in: ["ONLINE", "BOTH"] };
    } else if (query.mode === "OFFLINE") {
      where.teachingMode = { in: ["OFFLINE", "BOTH"] };
    } else {
      where.teachingMode = "BOTH";
    }
  }

  // Free-text search across name and headline
  if (query.search) {
    where.OR = [
      { headline: { contains: query.search, mode: "insensitive" } },
      { user: { name: { contains: query.search, mode: "insensitive" } } },
    ];
  }

  // Sorting
  let orderBy: Record<string, string> = {};
  switch (query.sort) {
    case "price_asc":
      orderBy = { hourlyRate: "asc" };
      break;
    case "price_desc":
      orderBy = { hourlyRate: "desc" };
      break;
    case "experience":
      orderBy = { experience: "desc" };
      break;
    case "rating":
    default:
      orderBy = { avgRating: "desc" };
      break;
  }

  // Execute count + data in parallel for efficiency
  const [total, tutors] = await Promise.all([
    prisma.tutorProfile.count({ where }),
    prisma.tutorProfile.findMany({
      where,
      include: tutorInclude,
      orderBy,
      skip,
      take: limit,
    }),
  ]);

  return {
    tutors,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

/**
 * Get a single tutor by profile ID.
 */
export async function getTutorById(id: string) {
  const tutor = await prisma.tutorProfile.findUnique({
    where: { id },
    include: {
      ...tutorInclude,
      reviews: {
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!tutor) throw new NotFoundError("Tutor");
  return tutor;
}

/**
 * Get a tutor by user ID (for profile owner access).
 */
export async function getTutorByUserId(userId: string) {
  const tutor = await prisma.tutorProfile.findUnique({
    where: { userId },
    include: tutorInclude,
  });

  if (!tutor) throw new NotFoundError("Tutor profile");
  return tutor;
}

/**
 * Get all unique cities that have active tutors — powers location filter UI.
 */
export async function getAvailableCities() {
  const cities = await prisma.tutorProfile.findMany({
    where: { isActive: true },
    select: { city: true },
    distinct: ["city"],
    orderBy: { city: "asc" },
  });
  return cities.map((c: { city: string }) => c.city);
}

/**
 * Get all subjects — powers subject filter UI and SEO routes.
 */
export async function getAllSubjects() {
  return prisma.subject.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { tutors: true } },
    },
  });
}
