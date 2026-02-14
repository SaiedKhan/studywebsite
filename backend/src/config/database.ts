/**
 * Prisma client singleton.
 * Prevents multiple instances during hot-reload in development.
 */
import { PrismaClient } from "@prisma/client";
import { config } from "./env";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: config.isDev ? ["query", "warn", "error"] : ["error"],
  });

if (config.isDev) {
  globalForPrisma.prisma = prisma;
}
