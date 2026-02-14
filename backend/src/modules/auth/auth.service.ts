/**
 * Auth service — handles registration and login.
 * Uses simple hash comparison (in production, use bcrypt).
 * JWT tokens carry userId, email, and role in payload.
 */
import { prisma } from "../../config";
import { config } from "../../config";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { RegisterInput, LoginInput } from "./auth.validation";
import { BadRequestError, UnauthorizedError } from "../../utils/errors";

/**
 * Simple password hashing using SHA-256.
 * In production, replace with bcrypt or argon2.
 */
function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function generateToken(user: { id: string; email: string; role: string }): string {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn as any }
  );
}

/**
 * Register a new user account.
 */
export async function register(input: RegisterInput) {
  // Check if email is already taken
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existing) {
    throw new BadRequestError("Email already registered");
  }

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      password: hashPassword(input.password),
      role: input.role as any,
      // Auto-create credit wallet for students
      ...(input.role === "STUDENT"
        ? { credits: { create: { balance: 5 } } }
        : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  const token = generateToken(user);
  return { user, token };
}

/**
 * Login with email/password.
 */
export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user || user.password !== hashPassword(input.password)) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const token = generateToken(user);
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
}
