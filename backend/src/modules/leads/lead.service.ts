/**
 * Lead service — handles lead creation with credit deduction.
 * Simulates the "Contact Tutor" flow where students spend credits.
 */
import { prisma } from "../../config";
import { CreateLeadInput } from "./lead.validation";
import {
  NotFoundError,
  BadRequestError,
  InsufficientCreditsError,
} from "../../utils/errors";

const CREDITS_PER_LEAD = 1;

/**
 * Create a new lead (student contacts tutor).
 * Deducts credits atomically using a transaction.
 */
export async function createLead(studentId: string, input: CreateLeadInput) {
  // Verify tutor exists and is active
  const tutor = await prisma.tutorProfile.findUnique({
    where: { id: input.tutorId },
    select: { id: true, isActive: true, userId: true },
  });

  if (!tutor || !tutor.isActive) {
    throw new NotFoundError("Tutor");
  }

  // Prevent self-contact
  if (tutor.userId === studentId) {
    throw new BadRequestError("Cannot contact your own profile");
  }

  // Check for existing lead (prevent duplicates)
  const existing = await prisma.lead.findFirst({
    where: {
      studentId,
      tutorId: input.tutorId,
      status: { in: ["PENDING", "UNLOCKED", "CONTACTED"] },
    },
  });

  if (existing) {
    throw new BadRequestError("You have already contacted this tutor");
  }

  // Atomic transaction: check credits → create lead → deduct credits
  const lead = await prisma.$transaction(async (tx: any) => {
    // Get or create credit wallet
    let wallet = await tx.creditWallet.findUnique({
      where: { userId: studentId },
    });

    if (!wallet) {
      wallet = await tx.creditWallet.create({
        data: { userId: studentId, balance: 5 },
      });
    }

    if (wallet.balance < CREDITS_PER_LEAD) {
      throw new InsufficientCreditsError();
    }

    // Create the lead record
    const newLead = await tx.lead.create({
      data: {
        studentId,
        tutorId: input.tutorId,
        message: input.message,
        status: "UNLOCKED",
        creditsUsed: CREDITS_PER_LEAD,
      },
    });

    // Deduct credits
    await tx.creditWallet.update({
      where: { userId: studentId },
      data: { balance: { decrement: CREDITS_PER_LEAD } },
    });

    return newLead;
  });

  return lead;
}

/**
 * Get leads for a student (their contact history).
 */
export async function getStudentLeads(studentId: string) {
  return prisma.lead.findMany({
    where: { studentId },
    include: {
      tutor: {
        include: {
          user: { select: { name: true, avatarUrl: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Get remaining credit balance for a user.
 */
export async function getCreditBalance(userId: string) {
  const wallet = await prisma.creditWallet.findUnique({
    where: { userId },
  });
  return wallet?.balance ?? 0;
}
